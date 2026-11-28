import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createServer, TOOL_NAMES } from './server.ts';
import { SERVER_VERSION } from './config.ts';
import { LANDING_CSS, landingHtml } from './landing.ts';
interface LimiterNamespace {
    idFromName(name: string): unknown;
    get(id: unknown): {
        fetch(input: string): Promise<Response>;
    };
}
export interface Env {
    LIMITER?: LimiterNamespace;
    MCP_ENABLED?: string;
    MCP_RPC_URL?: string;
    MCP_REPO_URL?: string;
}
export const MAX_BODY = 64 * 1024;
const HEAVY = new Set(['list_vestings', 'check_deal_link', 'draft_deal']);
const CORS: Record<string, string> = {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
    'access-control-allow-headers': 'content-type, accept, mcp-protocol-version, mcp-session-id, last-event-id',
    'access-control-expose-headers': 'mcp-session-id, mcp-protocol-version',
    'access-control-max-age': '86400',
};
const SAFE: Record<string, string> = {
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    'cache-control': 'no-store',
    'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
};
const PAGE_CSP = "default-src 'none'; style-src 'self'; font-src https://flaset.ai; img-src https://flaset.ai; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const json = (status: number, body: unknown, extra: Record<string, string> = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...CORS, ...SAFE, ...extra } });
const rpcError = (status: number, code: number, message: string, extra: Record<string, string> = {}) => json(status, { jsonrpc: '2.0', error: { code, message }, id: null }, extra);
const windows = new Map<string, {
    at: number;
    n: number;
}>();
export function localLimit(key: string, limit: number, now = Date.now(), periodMs = 60000): boolean {
    const w = windows.get(key);
    if (!w || now - w.at >= periodMs) {
        if (windows.size > 10000)
            windows.clear();
        windows.set(key, { at: now, n: 1 });
        return true;
    }
    w.n += 1;
    return w.n <= limit;
}
export class Limiter {
    private w = new Map<string, {
        at: number;
        n: number;
    }>();
    async fetch(request: Request): Promise<Response> {
        const u = new URL(request.url);
        const kind = u.searchParams.get('k') ?? '';
        const limit = Number(u.searchParams.get('l') ?? '0');
        if (!/^[a-z]{1,10}$/.test(kind) || !Number.isInteger(limit) || limit < 1 || limit > 1000)
            return new Response('bad', { status: 400 });
        const now = Date.now();
        const x = this.w.get(kind);
        if (!x || now - x.at >= 60000) {
            this.w.set(kind, { at: now, n: 1 });
            return new Response('ok');
        }
        x.n += 1;
        return new Response(x.n <= limit ? 'ok' : 'no');
    }
}
async function allowed(env: Env, client: string, kind: string, limit: number): Promise<boolean> {
    if (!env.LIMITER)
        return localLimit(`${kind}:${client}`, limit);
    try {
        const stub = env.LIMITER.get(env.LIMITER.idFromName(client));
        return (await (await stub.fetch(`https://limiter/hit?k=${kind}&l=${limit}`)).text()) === 'ok';
    }
    catch {
        return localLimit(`${kind}:${client}`, limit);
    }
}
export function clientKey(ip: string): string {
    if (!ip.includes(':'))
        return ip;
    const [head] = ip.split('::');
    const full = ip.includes('::')
        ? [...head.split(':').filter(Boolean), ...Array(8).fill('0')].slice(0, 4)
        : ip.split(':').slice(0, 4);
    return `${full.map((g) => g.toLowerCase().replace(/^0+(?=.)/, '')).join(':')}::/64`;
}
export function calledTools(body: unknown): string[] {
    const list = Array.isArray(body) ? body : [body];
    return list
        .filter((m) => m && typeof m === 'object' && (m as {
        method?: unknown;
    }).method === 'tools/call')
        .map((m) => String((m as {
        params?: {
            name?: unknown;
        };
    }).params?.name ?? ''));
}
const LANDING = {
    name: 'Flaset Flash Agent MCP server',
    version: SERVER_VERSION,
    mcp: 'https://flaset.ai/mcp',
    transport: 'streamable-http (stateless, JSON responses)',
    tools: TOOL_NAMES,
    readOnly: true,
    note: 'Nothing here signs or sends a transaction. Never give any tool a private key or a seed phrase.',
    docs: 'https://flaset.ai/docs/',
};
export async function handle(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname === '/mcp/' ? '/mcp' : url.pathname;
    if (request.method === 'OPTIONS')
        return new Response(null, { status: 204, headers: { ...CORS, ...SAFE } });
    if (path === '/' && request.method === 'GET')
        return json(200, LANDING);
    if (path === '/healthz' || path === '/mcp/healthz')
        return json(200, { ok: true, version: SERVER_VERSION });
    if (path === '/mcp/style.css' && request.method === 'GET') {
        return new Response(LANDING_CSS, { status: 200, headers: { 'content-type': 'text/css; charset=utf-8', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=3600' } });
    }
    if (path !== '/mcp')
        return json(404, { error: 'not found' });
    if (request.method === 'GET' || request.method === 'HEAD') {
        const accept = (request.headers.get('accept') ?? '').toLowerCase();
        if (accept.includes('text/html')) {
            const mcpUrl = `${url.origin}/mcp`;
            return new Response(request.method === 'HEAD' ? null : landingHtml({ mcpUrl, pageUrl: mcpUrl, repoUrl: env.MCP_REPO_URL || undefined }), { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', ...SAFE, 'cache-control': 'public, max-age=300', 'content-security-policy': PAGE_CSP } });
        }
        if (!accept.includes('text/event-stream'))
            return json(200, LANDING);
    }
    if (env.MCP_ENABLED === '0')
        return rpcError(503, -32000, 'This MCP server is switched off for now.');
    const ip = clientKey(request.headers.get('cf-connecting-ip') ?? 'local');
    if (!(await allowed(env, ip, 'all', 60)))
        return rpcError(429, -32000, 'Too many requests. Wait a minute.', { 'retry-after': '60' });
    if (request.method === 'GET' || request.method === 'DELETE')
        return rpcError(405, -32000, 'Method not allowed: this server is stateless; POST JSON-RPC to /mcp.', { allow: 'POST, OPTIONS' });
    if (request.method !== 'POST')
        return rpcError(405, -32000, 'Method not allowed.', { allow: 'POST, OPTIONS' });
    if (!(request.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json'))
        return rpcError(415, -32700, 'Send application/json.');
    const len = Number(request.headers.get('content-length') ?? '0');
    if (len > MAX_BODY)
        return rpcError(413, -32600, 'Request too large.');
    const raw = await request.text();
    if (raw.length > MAX_BODY)
        return rpcError(413, -32600, 'Request too large.');
    let body: unknown;
    try {
        body = JSON.parse(raw);
    }
    catch {
        return rpcError(400, -32700, 'Parse error.');
    }
    if (Array.isArray(body) && body.length > 10)
        return rpcError(400, -32600, 'At most 10 messages in a batch.');
    const tools = calledTools(body);
    if (tools.some((t) => HEAVY.has(t)) && !(await allowed(env, ip, 'heavy', 10))) {
        return rpcError(429, -32000, 'Too many chain reads. Wait a minute.', { 'retry-after': '60' });
    }
    const server = createServer({ rpcUrl: env.MCP_RPC_URL });
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    try {
        await server.connect(transport);
        const res = await transport.handleRequest(new Request(request.url, { method: 'POST', headers: request.headers, body: raw }), { parsedBody: body });
        const headers = new Headers(res.headers);
        for (const [k, v] of Object.entries({ ...CORS, ...SAFE }))
            headers.set(k, v);
        return new Response(res.body, { status: res.status, headers });
    }
    catch {
        return rpcError(500, -32603, 'Internal error.');
    }
    finally {
        queueMicrotask(() => { void transport.close().catch(() => { }); void server.close().catch(() => { }); });
    }
}
export default { fetch: (request: Request, env: Env) => handle(request, env) };
