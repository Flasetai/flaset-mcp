import { erc20Abi, getAddress, hexToString, type Address, type PublicClient } from 'viem';
import { listed, lookalikeOf } from './shared/app/token-lists/index.ts';
import { lures } from './shared/app/token-pick.ts';
import { IPFS_GATEWAY, LOGO_HOSTS, type ChainConfig } from './config.ts';
import { allowedUrl, getJson, type Fetch } from './net.ts';
import type { ToolAnswer } from './deals.ts';
const contractUriAbi = [{ type: 'function', name: 'contractURI', stateMutability: 'view', inputs: [], outputs: [{ name: '', type: 'string' }] }] as const;
const nameBytesAbi = [{ type: 'function', name: 'name', stateMutability: 'view', inputs: [], outputs: [{ name: '', type: 'bytes32' }] }] as const;
const CID = /^(Qm[1-9A-HJ-NP-Za-km-z]{44}|b[a-z2-7]{20,100})(\/[A-Za-z0-9._\-/]{0,200})?$/;
export function ipfsToGateway(uri: string): string | null {
    const m = /^ipfs:\/\/(?:ipfs\/)?(.+)$/.exec(uri.trim());
    if (!m || !CID.test(m[1]))
        return null;
    return `${IPFS_GATEWAY}${m[1]}`;
}
export function passableLogo(raw: unknown): string | null {
    if (typeof raw !== 'string' || raw.length > 2048)
        return null;
    const viaIpfs = ipfsToGateway(raw);
    if (viaIpfs)
        return viaIpfs;
    return allowedUrl(raw, LOGO_HOSTS)?.href ?? null;
}
async function contractMeta(f: Fetch, uri: string): Promise<Record<string, unknown> | null> {
    const t = uri.trim();
    if (t.startsWith('data:application/json')) {
        const comma = t.indexOf(',');
        if (comma < 0 || t.length > 64 * 1024)
            return null;
        const head = t.slice(0, comma), body = t.slice(comma + 1);
        try {
            const text = head.endsWith(';base64') ? atob(body) : decodeURIComponent(body);
            const j = JSON.parse(text);
            return j && typeof j === 'object' ? j : null;
        }
        catch {
            return null;
        }
    }
    const g = ipfsToGateway(t);
    if (!g)
        return null;
    const j = await getJson(f, g);
    return j && typeof j === 'object' ? (j as Record<string, unknown>) : null;
}
function dexImage(pairs: unknown, address: string): string | null {
    if (!Array.isArray(pairs))
        return null;
    const a = address.toLowerCase();
    const p = pairs.find((x) => x?.baseToken?.address?.toLowerCase() === a && typeof x?.info?.imageUrl === 'string');
    return p ? passableLogo(p.info.imageUrl) : null;
}
export interface LogoFound {
    url: string | null;
    source: 'token' | 'dexscreener' | 'geckoterminal' | null;
    tried: string[];
}
export async function findLogo(chain: ChainConfig, client: PublicClient, f: Fetch, address: Address): Promise<LogoFound> {
    const tried: string[] = [];
    const uri = await client.readContract({ address, abi: contractUriAbi, functionName: 'contractURI' }).catch(() => null);
    if (typeof uri === 'string' && uri) {
        const meta = await contractMeta(f, uri);
        const url = passableLogo(meta?.image ?? meta?.logo ?? meta?.image_url);
        tried.push(url ? 'token=found' : meta ? 'token=no-usable-image' : 'token=unreadable-uri');
        if (url)
            return { url, source: 'token', tried };
    }
    else
        tried.push('token=no-contractURI');
    const l = listed(chain.id, address);
    tried.push(l?.logo ? 'app-list=bundled-in-app' : l ? 'app-list=listed-without-logo' : 'app-list=not-listed');
    const a = address.toLowerCase();
    const dex = dexImage(await getJson(f, `https://api.dexscreener.com/tokens/v1/${chain.logo.dex}/${a}`), a);
    tried.push(dex ? 'dexscreener=found' : 'dexscreener=none');
    if (dex)
        return { url: dex, source: 'dexscreener', tried };
    const gt = await getJson(f, `https://api.geckoterminal.com/api/v2/networks/${chain.logo.gt}/tokens/${a}`) as {
        data?: {
            attributes?: {
                image_url?: unknown;
            };
        };
    } | null;
    const gtUrl = passableLogo(gt?.data?.attributes?.image_url);
    const gtOk = gtUrl && !/missing/.test(gtUrl) ? gtUrl : null;
    tried.push(gtOk ? 'geckoterminal=found' : 'geckoterminal=none');
    if (gtOk)
        return { url: gtOk, source: 'geckoterminal', tried };
    return { url: null, source: null, tried };
}
async function nameOf(client: PublicClient, address: Address): Promise<string | null> {
    const s = await client.readContract({ address, abi: erc20Abi, functionName: 'name' }).catch(() => null);
    if (typeof s === 'string')
        return s;
    const b = await client.readContract({ address, abi: nameBytesAbi, functionName: 'name' }).catch(() => null);
    if (!b)
        return null;
    try {
        return hexToString(b, { size: 32 }).replace(/\0+$/, '');
    }
    catch {
        return null;
    }
}
const shown = (s: string | null) => (s === null ? null : [...s.replace(/[\x00-\x1f\x7f-\x9f​-‏‪-‮⁠-⁯﻿]/g, '�')].slice(0, 40).join(''));
export async function tokenInfo(chain: ChainConfig, client: PublicClient, f: Fetch, raw: Address): Promise<ToolAnswer> {
    const address = getAddress(raw);
    const code = await client.getCode({ address }).catch(() => undefined);
    if (code === undefined)
        return { ok: false, summary: 'The network did not answer. Try again in a moment.' };
    if (!code || code === '0x')
        return { ok: false, summary: `There is no contract at ${address} on ${chain.name}.` };
    const [symbol, decimals, name, supply] = await Promise.all([
        client.readContract({ address, abi: erc20Abi, functionName: 'symbol' }).catch(() => null),
        client.readContract({ address, abi: erc20Abi, functionName: 'decimals' }).catch(() => null),
        nameOf(client, address),
        client.readContract({ address, abi: erc20Abi, functionName: 'totalSupply' }).catch(() => null),
    ]);
    if (decimals === null)
        return { ok: false, summary: `The contract at ${address} does not answer as a token.` };
    const sym = shown(typeof symbol === 'string' ? symbol : null), nm = shown(name);
    const onList = listed(chain.id, address);
    const like = lookalikeOf(chain.id, address, sym, nm);
    const lure = lures(sym, nm);
    const logo = await findLogo(chain, client, f, address);
    const warnings = [
        ...(like ? [`It takes the ${'symbol' in like ? like.symbol : ''} name or symbol of another token, at another address. Treat it as a lookalike.`] : []),
        ...(lure ? ['Its name or symbol carries a link or a lure. Do not visit it.'] : []),
    ];
    const summary = [
        `${sym ?? '(no symbol)'}${nm ? ` (${nm})` : ''} on ${chain.name}, ${Number(decimals)} decimals, contract ${address}`,
        onList ? 'Listed in the app.' : 'Not in the app’s list: the app shows it as a pasted token, with its warnings.',
        ...warnings,
        logo.url ? `Logo (${logo.source}): ${logo.url}` : 'No logo found: the app shows its letter.',
        `Explorer: ${chain.explorer}/token/${address}`,
    ].join('\n');
    return {
        ok: true,
        summary,
        data: {
            network: chain.name, chainId: chain.id, address, symbol: sym, name: nm, decimals: Number(decimals),
            totalSupply: supply === null ? null : supply.toString(),
            listedInApp: !!onList, lookalike: !!like, lure, warnings,
            logo: logo.url, logoSource: logo.source, logoTried: logo.tried,
            explorer: `${chain.explorer}/token/${address}`,
        },
    };
}
