import { createPublicClient, fallback, http, type PublicClient, type Transport } from 'viem';
import { FETCH_HOSTS, type ChainConfig } from './config.ts';
export const FETCH_TIMEOUT_MS = 6000;
export const MAX_ANSWER_BYTES = 4 * 1024 * 1024;
export class BlockedHost extends Error {
    constructor(host: string) {
        super(`blocked host: ${host}`);
        this.name = 'BlockedHost';
    }
}
export function allowedUrl(raw: string, hosts: ReadonlySet<string> = FETCH_HOSTS): URL | null {
    let u: URL;
    try {
        u = new URL(raw);
    }
    catch {
        return null;
    }
    if (u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443'))
        return null;
    return hosts.has(u.hostname.toLowerCase()) ? u : null;
}
export type Fetch = typeof fetch;
export function guardedFetch(base: Fetch = fetch, hosts: ReadonlySet<string> = FETCH_HOSTS): Fetch {
    return (async (input: RequestInfo | URL, init?: RequestInit) => {
        const raw = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        const u = allowedUrl(raw, hosts);
        if (!u)
            throw new BlockedHost(safeHost(raw));
        const signal = init?.signal ?? AbortSignal.timeout(FETCH_TIMEOUT_MS);
        let res: Response;
        try {
            res = await base(u.href, { ...init, redirect: 'manual', signal } as RequestInit);
        }
        catch (e) {
            console.warn(JSON.stringify({ out: u.hostname, failed: (e as Error)?.name ?? 'Error', why: String((e as Error)?.message ?? '').slice(0, 120) }));
            throw e;
        }
        if (res.status >= 400)
            console.warn(JSON.stringify({ out: u.hostname, status: res.status }));
        if (res.status >= 300 && res.status < 400)
            throw new BlockedHost(`redirect from ${u.hostname}`);
        const len = Number(res.headers.get('content-length') ?? '0');
        if (len > MAX_ANSWER_BYTES)
            throw new Error('answer too large');
        if (!res.body)
            return res;
        const reader = res.body.getReader();
        const parts: Uint8Array[] = [];
        let size = 0;
        for (;;) {
            const { done, value } = await reader.read();
            if (done)
                break;
            size += value.byteLength;
            if (size > MAX_ANSWER_BYTES) {
                await reader.cancel().catch(() => { });
                throw new Error('answer too large');
            }
            parts.push(value);
        }
        const body = new Uint8Array(size);
        let at = 0;
        for (const p of parts) {
            body.set(p, at);
            at += p.byteLength;
        }
        const headers = new Headers(res.headers);
        headers.delete('content-encoding');
        headers.delete('content-length');
        return new Response(body, { status: res.status, statusText: res.statusText, headers });
    }) as Fetch;
}
function safeHost(raw: string): string {
    try {
        return new URL(raw).hostname.slice(0, 80);
    }
    catch {
        return 'not a URL';
    }
}
export async function getJson(f: Fetch, url: string): Promise<unknown> {
    try {
        const r = await f(url, { headers: { accept: 'application/json', 'user-agent': 'flaset-mcp/0.1 (+https://flaset.ai)' } });
        if (!r.ok)
            return null;
        return await r.json();
    }
    catch {
        return null;
    }
}
export function chainClient(chain: ChainConfig, f: Fetch, dedicated?: string): PublicClient {
    const own = dedicated ? allowedUrl(dedicated, new Set([safeHostOf(dedicated)])) : null;
    const fetchFn = own ? guardedFetchWith(f, own.hostname) : f;
    const t = (url: string, retries = 0) => http(url, { fetchFn, timeout: FETCH_TIMEOUT_MS, retryCount: retries, retryDelay: 700 });
    const many = (urls: string[], retries = 0) => (urls.length > 1 ? fallback(urls.map((u) => t(u, retries)), { retryCount: 1 }) : t(urls[0], retries));
    const reads = many([...(own ? [own.href] : []), ...chain.reads]);
    const logs = many([...(own ? [own.href] : []), ...chain.rpc], 2);
    const routed: Transport = (opts) => {
        const r = reads(opts), l = logs(opts);
        return { ...r, request: ((args: {
                method: string;
            }) => (args.method === 'eth_getLogs' ? l.request(args as never) : r.request(args as never))) as typeof r.request };
    };
    return createPublicClient({
        chain: {
            id: chain.id,
            name: chain.name,
            nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
            rpcUrls: { default: { http: [...chain.reads] } },
            contracts: { multicall3: { address: chain.multicall3 } },
        },
        transport: routed,
        batch: { multicall: { wait: 0 } },
    }) as PublicClient;
}
const safeHostOf = (u: string) => { try {
    return new URL(u).hostname.toLowerCase();
}
catch {
    return '';
} };
function guardedFetchWith(f: Fetch, host: string): Fetch {
    return ((input: RequestInfo | URL, init?: RequestInit) => {
        const raw = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        return safeHostOf(raw) === host ? guardedFetch(fetch, new Set([host]))(input, init) : f(input, init);
    }) as Fetch;
}
