// From the Flaset monorepo (@flaset/agent, agent/link), as the app and Flash Agent use it.
import { getAddress, isAddress, type Address, type Hex } from 'viem';
import { DealV2Terms } from '../core/index.ts';
import { BUYER_MODE, whitelistTree } from '../sdk/index.ts';
export const MAX_LIST = 100;
export type ParsedLink = {
    ok: true;
    v: 2 | 3;
    chainId: number;
    terms: DealV2Terms;
    sellerSig: Hex;
    list: Address[] | null;
    d: string;
    l?: string;
} | {
    ok: false;
    reason: string;
};
function fromBase64url(s: string): string {
    if (!/^[A-Za-z0-9_-]+$/.test(s))
        throw new Error('not base64url');
    const b = s.replace(/-/g, '+').replace(/_/g, '/');
    return atob(b + '='.repeat((4 - (b.length % 4)) % 4));
}
export function packList(list: readonly Address[]): string {
    let bin = '';
    for (const a of list) {
        const h = getAddress(a).slice(2);
        for (let j = 0; j < 40; j += 2)
            bin += String.fromCharCode(parseInt(h.slice(j, j + 2), 16));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function unpackList(s: string | null | undefined): Address[] | null {
    if (!s)
        return null;
    let bin: string;
    try {
        bin = fromBase64url(s);
    }
    catch {
        return null;
    }
    if (bin.length === 0 || bin.length % 20 !== 0 || bin.length / 20 > MAX_LIST)
        return null;
    const out: Address[] = [];
    for (let i = 0; i < bin.length; i += 20) {
        let h = '0x';
        for (let j = 0; j < 20; j++)
            h += bin.charCodeAt(i + j).toString(16).padStart(2, '0');
        out.push(getAddress(h));
    }
    return out;
}
function monthlyStartOk(t: DealV2Terms, now: number): boolean {
    const s = Number(t.vestingStart);
    return t.vestingShape === 3 && t.vestingBps > 0 && s % 86400 === 12 * 3600 && s >= now - 7 * 86400 && s <= now + 91 * 86400;
}
export function parseDealLink(raw: string, o: {
    chainId: number;
    now: number;
    versions: readonly (2 | 3)[];
    anyone?: boolean;
}): ParsedLink {
    const text = raw.trim();
    if (text.length > 8000)
        return { ok: false, reason: 'This link is too long to be a Flash Deal link.' };
    const hash = text.includes('#') ? text.slice(text.indexOf('#') + 1) : text;
    const frag = new URLSearchParams(hash);
    const d = frag.get('d');
    if (!d)
        return { ok: false, reason: 'This link has no deal in it.' };
    let p: {
        v?: unknown;
        chainId?: unknown;
        terms?: unknown;
        sellerSig?: unknown;
    };
    try {
        p = JSON.parse(fromBase64url(d));
    }
    catch {
        return { ok: false, reason: 'The deal in this link is broken.' };
    }
    if (!p || typeof p !== 'object')
        return { ok: false, reason: 'The deal in this link is broken.' };
    if (p.v === 1)
        return { ok: false, reason: 'This link is for the first Flash Deals contract, which never opened here. Ask the seller for a new link.' };
    if (p.v !== 2 && p.v !== 3)
        return { ok: false, reason: 'This link is from another app version.' };
    if (!o.versions.includes(p.v))
        return { ok: false, reason: 'This link is for a Flash Deals version this app does not open yet.' };
    if (p.chainId !== o.chainId)
        return { ok: false, reason: `This deal is for another network (chain ${String(p.chainId).slice(0, 12)}).` };
    const parsed = DealV2Terms.safeParse(p.terms);
    if (!parsed.success)
        return { ok: false, reason: 'The deal terms in this link are broken.' };
    if (!/^0x[0-9a-fA-F]{130}$/.test(String(p.sellerSig)))
        return { ok: false, reason: 'The seller’s signature in this link is broken.' };
    const terms = parsed.data;
    if (BigInt(terms.vestingStart) !== 0n && !monthlyStartOk(terms, o.now)) {
        return { ok: false, reason: 'This link sets a vesting start of its own. This app counts vesting from the settlement only, so it does not open this link.' };
    }
    if (terms.buyerMode !== BUYER_MODE.oneWallet && !/^0x0{40}$/i.test(terms.buyer))
        return { ok: false, reason: 'This link names a buyer for an open deal. Ask the seller for a new link.' };
    if (terms.buyerMode === BUYER_MODE.anyone && o.anyone === false)
        return { ok: false, reason: 'This deal is open to anyone, which this app does not offer. Ask the seller for a link to your wallet.' };
    let list: Address[] | null = null;
    const l = frag.get('l') ?? undefined;
    if (terms.buyerMode === BUYER_MODE.whitelist) {
        list = unpackList(l);
        if (!list)
            return { ok: false, reason: 'The whitelist in this link is broken.' };
        if (whitelistTree(list).root.toLowerCase() !== terms.buyersRoot.toLowerCase())
            return { ok: false, reason: 'The whitelist in this link is not the one the seller signed.' };
    }
    return { ok: true, v: p.v, chainId: o.chainId, terms, sellerSig: p.sellerSig as Hex, list, d, ...(list && l ? { l } : {}) };
}
export const walletOf = (a: string | undefined): Address | null => (a && isAddress(a, { strict: false }) ? getAddress(a) : null);
