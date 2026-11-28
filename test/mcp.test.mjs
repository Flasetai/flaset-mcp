// The MCP server's offline tests: the protocol (tools/list through a real MCP client, in memory), input validation, the
// SSRF guard, the logo hand-on rule, the draft link, the Worker's guards (CORS, sizes, methods, rate limits) and the docs.
// Nothing here reaches a network: the server gets a fetch that fails the test if it is called. LIVE=1 runs live.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import * as m from '../dist/test-entry.mjs';

const noNet = async (u) => { throw new Error(`network call in an offline test: ${String(u).slice(0, 60)}`); };
/** a reader that fails every chain read, so a test that reaches the chain shows as a network failure */
const deadClient = new Proxy({}, { get: () => async () => { throw new Error('no chain in offline tests'); } });

async function connect(deps = { fetch: noNet, client: deadClient }) {
  const server = m.createServer(deps);
  const [a, b] = m.InMemoryTransport.createLinkedPair();
  const client = new m.Client({ name: 'test', version: '0' });
  await Promise.all([server.connect(a), client.connect(b)]);
  return client;
}

test('tools/list: the six tools, each read-only, each with an input schema', async () => {
  const c = await connect();
  const { tools } = await c.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), [...m.TOOL_NAMES].sort());
  for (const t of tools) {
    assert.equal(t.annotations?.readOnlyHint, true, t.name);
    assert.equal(t.annotations?.destructiveHint, false, t.name);
    assert.equal(t.inputSchema.type, 'object', t.name);
  }
  const draft = tools.find((t) => t.name === 'draft_deal');
  assert.ok(!('listId' in draft.inputSchema.properties), 'no file ids over MCP');
  for (const k of ['token', 'sellAmount', 'priceAmount', 'payToken', 'buyerMode', 'vestingPercent']) assert.ok(draft.inputSchema.required.includes(k), k);
  // nothing in any schema asks for a key
  assert.doesNotMatch(JSON.stringify(tools), /private ?key"|mnemonic"|seed"|"secret/i);
  const info = c.getServerVersion();
  assert.equal(info.name, 'flaset-flash-agent');
  assert.match(c.getInstructions(), /Never ask for or pass along a private key or seed phrase/);
  for (const t of tools) assert.ok(t.description && !/—|–/.test(t.description), t.name);
  for (const t of tools) for (const [k, p] of Object.entries(t.inputSchema.properties)) assert.ok(p.description, `${t.name}.${k} has a description`);
});

test('input validation: addresses, checksums, hashes, sizes', async () => {
  const c = await connect();
  const bad = [
    ['token_info', { address: '0x123' }],
    ['token_info', { address: '0x5fC5360D0400a0Fd4f2af552ADD042D716F1d168' }], // a wrong checksum
    ['token_info', { address: '0x0000000000000000000000000000000000000000' }],
    ['token_info', { address: '0x5fc5360d0400a0fd4f2af552add042d716f1d168', network: 'base' }],
    ['read_receipt', { tx: '0xabc' }],
    ['list_vestings', { address: 'vitalik.eth' }],
    ['check_deal_link', { link: 'x'.repeat(8001) }],
    ['search_docs', { query: 'x'.repeat(201) }],
    ['draft_deal', { token: '0x5fc5360d0400a0fd4f2af552add042d716f1d168', sellAmount: '1e6', priceAmount: '10', payToken: 'USDG', buyerMode: 'anyone', vestingPercent: 0 }],
    ['draft_deal', { token: '0x5fc5360d0400a0fd4f2af552add042d716f1d168', sellAmount: '10', priceAmount: '10', payToken: 'DAI', buyerMode: 'anyone', vestingPercent: 0 }],
    ['draft_deal', { token: '0x5fc5360d0400a0fd4f2af552add042d716f1d168', sellAmount: '10', priceAmount: '10', payToken: 'USDG', buyerMode: 'anyone', vestingPercent: 30 , linkHours: 500 }],
  ];
  for (const [name, args] of bad) {
    const r = await c.callTool({ name, arguments: args });
    assert.equal(r.isError, true, `${name} ${JSON.stringify(args).slice(0, 80)}`);
  }
});

test('amounts sent as JSON numbers are read as written; e-notation is refused', async () => {
  const c = await connect();
  const base = { token: '0x5fc5360d0400a0fd4f2af552add042d716f1d168', payToken: 'USDG', buyerMode: 'anyone', vestingPercent: 0 };
  const num = await c.callTool({ name: 'draft_deal', arguments: { ...base, sellAmount: 0.5, priceAmount: 1500 } });
  assert.doesNotMatch(num.content[0].text, /Input validation/, 'a number passes validation (then the dead chain answers)');
  const e = await c.callTool({ name: 'draft_deal', arguments: { ...base, sellAmount: 1e21, priceAmount: 1 } });
  assert.match(e.content[0].text, /refused|Input validation|plain decimal/);
  const bad = await c.callTool({ name: 'token_info', arguments: { address: '0x123' } });
  assert.match(bad.content[0].text, /0x and 40 hex/);
  assert.doesNotMatch(bad.content[0].text, /checksum/);
});

test('a lower-case address passes and is checksummed; a chain failure says so without the error', async () => {
  const c = await connect();
  const r = await c.callTool({ name: 'token_info', arguments: { address: '0x5fc5360d0400a0fd4f2af552add042d716f1d168' } });
  assert.equal(r.isError, true);
  assert.match(r.content[0].text, /network did not answer/);
  assert.doesNotMatch(JSON.stringify(r), /no chain in offline tests|stack|at \w+ \(/);
});

test('check_deal_link: a link with no deal, a broken one, another network: refused in the app\'s words', async () => {
  const c = await connect();
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const cases = [
    ['https://flaset.ai/app/deal/open#x=1', /no deal in it/],
    ['https://flaset.ai/app/deal/open#d=%%%', /broken/],
    [`https://evil.example/app/deal/open#d=${enc({ v: 3, chainId: 8453, terms: {}, sellerSig: '0x' })}`, /another network/],
    [`https://flaset.ai/app/deal/open#d=${enc({ v: 1, chainId: 4663 })}`, /first Flash Deals contract/],
  ];
  for (const [link, re] of cases) {
    const r = await c.callTool({ name: 'check_deal_link', arguments: { link } });
    assert.equal(r.isError, true, link);
    assert.match(r.content[0].text, re, link);
  }
});

test('SSRF guard: only https, only listed hosts, no userinfo, no port, no redirect', async () => {
  for (const u of ['http://api.dexscreener.com/x', 'https://evil.example/', 'https://api.dexscreener.com.evil.example/', 'https://user:pw@api.dexscreener.com/', 'https://api.dexscreener.com:8443/', 'https://169.254.169.254/latest', 'file:///etc/passwd', 'https://localhost/']) {
    assert.equal(m.allowedUrl(u), null, u);
  }
  assert.ok(m.allowedUrl('https://api.dexscreener.com/tokens/v1/robinhood/0xabc'));
  const f = m.guardedFetch(async () => new Response('', { status: 302, headers: { location: 'https://evil.example/' } }));
  await assert.rejects(f('https://api.dexscreener.com/x'), (e) => e instanceof m.BlockedHost);
  await assert.rejects(m.guardedFetch(noNet)('https://evil.example/'), (e) => e instanceof m.BlockedHost);
  const big = m.guardedFetch(async () => new Response(new Uint8Array(5 * 1024 * 1024)));
  await assert.rejects(big('https://api.dexscreener.com/x'), /too large/);
});

test('logos: only image hosts are handed on; ipfs goes through the one gateway', () => {
  assert.equal(m.passableLogo('https://evil.example/a.png'), null);
  assert.equal(m.passableLogo('javascript:alert(1)'), null);
  assert.equal(m.passableLogo('data:image/svg+xml,<svg onload=alert(1)>'), null);
  assert.equal(m.passableLogo('https://cdn.dexscreener.com/a.png'), 'https://cdn.dexscreener.com/a.png');
  assert.equal(m.ipfsToGateway('ipfs://QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG/logo.png'), 'https://ipfs.io/ipfs/QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG/logo.png');
  assert.equal(m.ipfsToGateway('ipfs://../../etc'), null);
  assert.equal(m.ipfsToGateway('ipfs://Qm@evil.example/x'), null);
});

test('draft link: the Deal form\'s own fields only, on the app\'s own origin, never signed', () => {
  const link = m.draftLink({ assetAmount: '1000', payAmount: '50', payToken: '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168', mode: 'anyone', seller: '0xdead', nonce: '1', signature: '0x00' });
  assert.match(link, /^https:\/\/flaset\.ai\/app\/deal#draft=[A-Za-z0-9_-]+$/);
  const back = JSON.parse(Buffer.from(link.split('#draft=')[1], 'base64url').toString());
  assert.equal(back.v, 1);
  assert.deepEqual(Object.keys(back.f).sort(), ['assetAmount', 'mode', 'payAmount', 'payToken']);
  for (const k of Object.keys(back.f)) assert.ok(m.PREFILL_KEYS['/deal/new'].includes(k));
});

test('draft_deal: the token is always in the link, by its contract, listed or pasted', async () => {
  const PONS = '0x39dBED3a2bd333467115dE45665cC57F813C4571';
  const WETH = '0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73';
  const tokens = { [PONS.toLowerCase()]: { symbol: 'PONS', decimals: 18 }, [WETH.toLowerCase()]: { symbol: 'WETH', decimals: 18 } };
  const client = {
    getCode: async ({ address }) => (tokens[address.toLowerCase()] ? '0x6080' : '0x'),
    readContract: async ({ address, functionName }) => { const t = tokens[address.toLowerCase()]; if (!t || !(functionName in t)) throw new Error('reverted'); return t[functionName]; },
  };
  const input = { sellAmount: '250000', priceAmount: '1200', payToken: 'USDG', buyerMode: 'anyone', vestingPercent: 0 };
  const pons = await m.draftDeal(m.ROBINHOOD, client, { token: PONS, ...input });
  assert.equal(pons.ok, true, pons.summary);
  assert.equal(pons.data.tokenInLink, true);
  assert.equal(pons.data.tokenListed, false);
  assert.equal(pons.data.formFields.asset, PONS);
  const f = JSON.parse(Buffer.from(pons.data.openInApp.split('#draft=')[1], 'base64url').toString()).f;
  assert.equal(f.asset, PONS);
  assert.equal(f.assetAmount, '250000');
  assert.match(pons.summary, new RegExp(`check that Token is PONS at ${PONS}`));
  const weth = await m.draftDeal(m.ROBINHOOD, client, { token: WETH, ...input, sellAmount: '2', priceAmount: '6000' });
  assert.equal(weth.ok, true, weth.summary);
  assert.equal(JSON.parse(Buffer.from(weth.data.openInApp.split('#draft=')[1], 'base64url').toString()).f.asset, WETH);
  assert.equal(weth.data.tokenListed, true);
  assert.doesNotMatch(weth.summary, /check that Token/);
});

test('Worker: landing, CORS preflight, methods, content type, size, batch, switch', async () => {
  const env = {};
  const at = (path, init) => m.handle(new Request(`https://flaset-mcp.example${path}`, init), env);
  let r = await at('/');
  assert.equal(r.status, 200);
  assert.deepEqual((await r.json()).tools, [...m.TOOL_NAMES]);
  r = await at('/mcp', { method: 'OPTIONS', headers: { origin: 'https://claude.ai', 'access-control-request-method': 'POST' } });
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('access-control-allow-origin'), '*');
  assert.equal(r.headers.get('access-control-allow-credentials'), null);
  assert.equal((await at('/mcp', { method: 'GET', headers: { accept: 'text/event-stream' } })).status, 405);
  const page = await at('/mcp', { headers: { accept: 'text/html,application/xhtml+xml' } });
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type'), /text\/html/);
  assert.match(page.headers.get('content-security-policy'), /default-src 'none'; style-src 'self'/);
  const html = await page.text();
  assert.match(html, /claude mcp add --transport http flaset https:\/\/flaset-mcp\.example\/mcp/);
  assert.doesNotMatch(html, /seed phrase|private key|never signs/i);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((x) => x[1]);
  assert.equal(scripts.length, 1);
  assert.equal(html.match(/<script/gi).length, 1);
  assert.ok(page.headers.get('content-security-policy').includes(`script-src 'sha256-${createHash('sha256').update(scripts[0]).digest('base64')}'`));
  for (const tool of m.TOOL_NAMES) assert.ok(html.includes(`<code>${tool}</code>`), tool);
  for (const part of ['class="site-header"', 'class="site-footer"', 'class="btn btn-primary btn-sm" type="button" data-copy="c-url"']) assert.ok(html.includes(part), part);
  assert.doesNotMatch(html, /href="\/(?!mcp\/style\.css)/);
  for (const meta of html.match(/<(title|meta)[^>]*>[^<]*/g)) assert.doesNotMatch(meta, /robinhood|base|bnb|ethereum|chain/i, meta);
  assert.equal((await at('/mcp/style.css')).status, 200);
  assert.equal((await at('/mcp/healthz')).status, 200);
  assert.equal((await at('/mcp/')).status, 200);
  assert.equal((await at('/mcp/other')).status, 404);
  assert.equal((await at('/mcp', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: '{}' })).status, 415);
  assert.equal((await at('/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: 'x'.repeat(m.MAX_BODY + 1) })).status, 413);
  assert.equal((await at('/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{nope' })).status, 400);
  assert.equal((await at('/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Array(11).fill({ jsonrpc: '2.0', method: 'ping', id: 1 })) })).status, 400);
  assert.equal((await at('/nope')).status, 404);
  const off = await m.handle(new Request('https://x/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }), { MCP_ENABLED: '0' });
  assert.equal(off.status, 503);
});

test('Worker: a full initialize and tools/list over Streamable HTTP', async () => {
  const post = (body, ip = '198.51.100.7') => m.handle(new Request('https://x/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'cf-connecting-ip': ip }, body: JSON.stringify(body) }), {});
  const init = await post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '0' } } });
  assert.equal(init.status, 200);
  const j = await init.json();
  assert.equal(j.result.serverInfo.name, 'flaset-flash-agent');
  assert.equal(init.headers.get('mcp-session-id'), null, 'stateless');
  assert.equal(init.headers.get('access-control-allow-origin'), '*');
  const list = await (await post({ jsonrpc: '2.0', id: 2, method: 'tools/list' })).json();
  assert.equal(list.result.tools.length, 6);
  const docs = await (await post({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'search_docs', arguments: { query: 'vesting cancel stream' } } })).json();
  assert.match(docs.result.content[0].text, /flaset\.ai\/docs\/deals/);
});

test('rate limits: 60 a minute per IP, 10 a minute for chain reads', async () => {
  for (let i = 0; i < 60; i++) assert.equal(m.localLimit('t:a', 60, 1_000), true);
  assert.equal(m.localLimit('t:a', 60, 1_000), false);
  assert.equal(m.localLimit('t:a', 60, 61_001), true, 'a new minute');
  const call = (name, ip) => m.handle(new Request('https://x/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'cf-connecting-ip': ip }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: { link: 'nope-nope-nope' } } }) }), {});
  const codes = [];
  for (let i = 0; i < 12; i++) codes.push((await call('check_deal_link', '203.0.113.9')).status);
  assert.deepEqual(codes.slice(0, 10), Array(10).fill(200));
  assert.equal(codes[10], 429);
  assert.equal(m.clientKey('2a02:a46f:1:2:aaaa:bbbb:cccc:dddd'), '2a02:a46f:1:2::/64');
  assert.equal(m.clientKey('2a02:a46f:1:2:ffff::1'), '2a02:a46f:1:2::/64');
  assert.equal(m.clientKey('2a02::1'), '2a02:0:0:0::/64');
  assert.equal(m.clientKey('198.51.100.7'), '198.51.100.7');
  assert.deepEqual(m.calledTools([{ method: 'tools/call', params: { name: 'a' } }, { method: 'ping' }]), ['a']);
});

test('the Limiter object: exact windows per kind, 429 through the Worker once a client is over', async () => {
  const lim = new m.Limiter();
  const hit = async (k, l) => (await lim.fetch(new Request(`https://limiter/hit?k=${k}&l=${l}`))).text();
  for (let i = 0; i < 10; i++) assert.equal(await hit('heavy', 10), 'ok');
  assert.equal(await hit('heavy', 10), 'no');
  assert.equal(await hit('all', 60), 'ok', 'kinds count apart');
  assert.equal((await lim.fetch(new Request('https://limiter/hit?k=../x&l=10'))).status, 400);
  // a namespace of one object per name, as Cloudflare gives it
  const objs = new Map();
  const LIMITER = { idFromName: (n) => n, get: (id) => { if (!objs.has(id)) objs.set(id, new m.Limiter()); const o = objs.get(id); return { fetch: (u) => o.fetch(new Request(u)) }; } };
  const call = () => m.handle(new Request('https://x/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'cf-connecting-ip': '2001:db8:1:2::77' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'check_deal_link', arguments: { link: 'nope-nope-nope' } } }) }), { LIMITER });
  const codes = [];
  for (let i = 0; i < 11; i++) codes.push((await call()).status);
  assert.equal(codes.filter((c) => c === 200).length, 10);
  assert.equal(codes[10], 429);
  assert.deepEqual([...objs.keys()], ['2001:db8:1:2::/64']);
});

test('search_docs: finds Flash Deals sections, links to flaset.ai/docs only', () => {
  const r = m.searchDocs('who can buy whitelist');
  assert.equal(r.ok, true);
  assert.ok(r.data.results.length > 0);
  for (const x of r.data.results) assert.match(x.url, /^https:\/\/flaset\.ai\/docs\//);
  assert.equal(m.searchDocs('  ').ok, false);
});
