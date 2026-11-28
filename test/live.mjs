// Live run of every tool against Robinhood Chain's public RPC, through a real MCP client in memory (the same server the
// Worker runs). Reads only. The deal link is signed by a throwaway key made here and never funded: nothing goes on chain.
// Usage: node test/live.mjs [out.json]   (after node scripts/build.mjs)
import { writeFileSync } from 'node:fs';
import * as m from '../dist/test-entry.mjs';
import { privateKeyToAccount, generatePrivateKey } from 'viem/accounts';

const server = m.createServer();
const [a, b] = m.InMemoryTransport.createLinkedPair();
const client = new m.Client({ name: 'flaset-mcp-live', version: '0' });
await Promise.all([server.connect(a), client.connect(b)]);

const USDG = '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168';
const WETH = '0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73';
const PONS = '0x39dBED3a2bd333467115dE45665cC57F813C4571';
const V3 = m.ROBINHOOD.dealsV3;

// a throwaway seller signs a one-wallet deal: 1000 PONS for 25 USDG, 50% vesting linear over 30 days (never funded)
const seller = privateKeyToAccount(generatePrivateKey());
const buyer = privateKeyToAccount(generatePrivateKey()).address;
const now = Math.floor(Date.now() / 1000);
const terms = {
  seller: seller.address, buyer, buyerMode: 0, buyersRoot: `0x${'0'.repeat(64)}`,
  asset: PONS, assetAmount: (1000n * 10n ** 18n).toString(), payToken: USDG, payAmount: '25000000',
  vestingBps: 5000, vestingShape: 0, vestingStart: 0, vestingCliff: 0, vestingDuration: 30 * 86400, vestingSteps: 0, vestingTransferable: false,
  maxFee: '50000', deadline: now + 24 * 3600, nonce: '1128',
};
const td = m.dealTypedData(3, 4663, V3, terms);
const sellerSig = await seller.signTypedData({ ...td, message: { ...td.message } });
const d = Buffer.from(JSON.stringify({ v: 3, chainId: 4663, terms, sellerSig })).toString('base64url');
const link = `https://flaset.ai/app/deal/open#d=${d}`;

const calls = [
  ['token_info', { address: USDG }],
  ['token_info', { address: PONS.toLowerCase() }],
  ['check_deal_link', { link }],
  ['check_deal_link', { link, taker: buyer }],
  ['draft_deal', { token: PONS, sellAmount: '1000', priceAmount: '25', payToken: 'USDG', buyerMode: 'one_wallet', buyer, vestingPercent: 50, vestingShape: 'linear', vestingDays: 30, linkHours: 24 }],
  ['draft_deal', { token: WETH, seller: seller.address, sellAmount: '0.1', priceAmount: '300', payToken: 'USDG', buyerMode: 'anyone', vestingPercent: 0 }],
  ['read_receipt', { tx: '0x819bf11e912fed235fdf28da8f00b104aa89eb04e898e790ad792b80eda90ad2' }],
  ['list_vestings', { address: buyer }],
  ['search_docs', { query: 'what does the fee cost the seller' }],
];
const out = [];
for (const [name, args] of calls) {
  const t0 = Date.now();
  const r = await client.callTool({ name, arguments: args });
  const ms = Date.now() - t0;
  out.push({ name, args: { ...args, ...(args.link ? { link: `${args.link.slice(0, 60)}…(${args.link.length} chars)` } : {}) }, ms, isError: !!r.isError, text: r.content[0]?.text, data: r.content[1] ? JSON.parse(r.content[1].text) : null });
  console.log(`\n### ${name} ${r.isError ? 'ERROR' : 'ok'} ${ms} ms\n${r.content[0]?.text}`);
}
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify({ at: new Date().toISOString(), throwawaySeller: seller.address, buyer, calls: out }, null, 2));
await client.close();
