// From the Flaset monorepo (the Flaset app, lib/token-pick), as the app and Flash Agent use it.
import { erc20Abi, getAddress, hexToString, type Address, type Hex } from 'viem';
import type { ListToken, NativeCoin, TokenList } from './token-lists';
export type PickRole = 'dealAsset' | 'settlement';
export const ROLE_FLAG: Record<PickRole, number> = { dealAsset: 1, settlement: 2 };
export interface KnownToken {
    address: Address;
    symbol: string;
    decimals: number;
}
export function offered<T extends KnownToken>(role: PickRole, known: readonly T[], flags: ReadonlyMap<string, number>): T[] {
    return known.filter((t) => ((flags.get(t.address.toLowerCase()) ?? 0) & ROLE_FLAG[role]) !== 0);
}
export function search<T extends KnownToken & {
    name?: string | null;
}>(list: readonly T[], words: string): T[] {
    const q = words.trim().toLowerCase();
    if (!q)
        return [...list];
    if (q.startsWith('0x'))
        return list.filter((t) => t.address.toLowerCase().startsWith(q));
    return list.filter((t) => t.symbol.toLowerCase().includes(q) || (t.name ?? '').toLowerCase().includes(q));
}
export type Pasted = {
    kind: 'words';
} | {
    kind: 'address';
    address: Address;
} | {
    kind: 'mistyped';
};
export function pasted(text: string): Pasted {
    const t = text.trim();
    if (!/^0x[0-9a-fA-F]{40}$/.test(t))
        return { kind: 'words' };
    const hex = t.slice(2);
    const sum = getAddress(t);
    if (hex !== hex.toLowerCase() && hex !== hex.toUpperCase() && sum !== t)
        return { kind: 'mistyped' };
    return { kind: 'address', address: sum };
}
const SYMBOL = /^[\x21-\x7E]{1,16}$/;
const NAME = /^[\x21-\x7E](?:[\x21-\x7E]| (?! ))*$/;
export type Found = {
    kind: 'token';
    address: Address;
    symbol: string;
    name: string | null;
    decimals: number;
    known: boolean;
    allowed: boolean;
} | {
    kind: 'unknown';
    address: Address;
    why: 'no-code' | 'not-a-token';
};
export interface Reader {
    getCode(args: {
        address: Address;
    }): Promise<string | undefined>;
    readContract(args: {
        address: Address;
        abi: typeof erc20Abi;
        functionName: 'symbol' | 'name' | 'decimals';
    }): Promise<unknown>;
}
export function listedIn(list: TokenList | null, address: string | null | undefined): ListToken | null {
    if (!list || !address)
        return null;
    return list.tokens.find((t) => t.address.toLowerCase() === address.toLowerCase()) ?? null;
}
const TWINS: Record<string, string> = Object.fromEntries(('АA ВB СC ЕE НH ІI ЈJ КK МM ОO РP ЅS ТT ХX УY ҮY ҺH ӀI ԚQ ԜW аa сc еe іi јj кk оo рp ѕs хx уy үy һh ӏl ԁd ԛq ԝw '
    + 'ΑA ΒB ΕE ΖZ ΗH ΙI ΚK ΜM ΝN ΟO ΡP ΤT ΥY ΧX ϹC ͿJ αa ιi κk νv οo ρp τt υu χx ϲc ϳj').split(' ').map((p) => [p[0], p[1]]));
const twin = (s: string) => s.replace(/[Ͱ-ϿЀ-ԯ]/g, (c) => TWINS[c] ?? TWINS[c.toUpperCase()] ?? c);
const fold = (s: string) => twin(twin(s).normalize('NFKC')).replace(/[­᠎​-‏⁠-⁤﻿]/g, '');
const plain = (s: string) => fold(s).toUpperCase().replace(/[^0-9A-Z]/g, '');
const STOCK_SUFFIX = /\s*(?:[•·∙⋅・●|\/:–—-]\s*)?Robinhood\s+(?:Stock\s+)?Token\s*$/iu;
export function shownName(name: string): string {
    const cut = name.replace(STOCK_SUFFIX, '').trim();
    return cut || name.trim();
}
export function lookalikeIn(list: TokenList | null, address: string, symbol: string | null, name: string | null): ListToken | NativeCoin | null {
    if (!list || listedIn(list, address))
        return null;
    const s = symbol ? plain(symbol) : '', n = name ? plain(shownName(name)) : '';
    const hits = (x: {
        symbol: string;
        name: string;
    }) => (s !== '' && (plain(x.symbol) === s || plain(shownName(x.name)) === s)) || (n !== '' && (plain(shownName(x.name)) === n || plain(x.symbol) === n));
    return list.tokens.find(hits) ?? (list.native && hits(list.native) ? list.native : null);
}
export interface KnownCoin {
    symbol: string;
    name: string;
    at: Address | null;
}
const KNOWN_COINS: Record<number, KnownCoin[]> = {
    1: [
        { symbol: 'USDT', name: 'Tether USD', at: '0xdAC17F958D2ee523a2206206994597C13D831ec7' },
        { symbol: 'DAI', name: 'Dai Stablecoin', at: '0x6B175474E89094C44Da98b954EedeAC495271d0F' },
        { symbol: 'WBTC', name: 'Wrapped BTC', at: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599' },
    ],
    4663: [
        { symbol: 'USDC', name: 'USD Coin', at: null },
        { symbol: 'USDT', name: 'Tether USD', at: null },
        { symbol: 'DAI', name: 'Dai Stablecoin', at: null },
        { symbol: 'WBTC', name: 'Wrapped BTC', at: null },
    ],
};
export function knownCoinIn(chainId: number | null | undefined, address: string, symbol: string | null, name: string | null): KnownCoin | null {
    const s = symbol ? plain(symbol) : '', n = name ? plain(shownName(name)) : '';
    return (KNOWN_COINS[chainId ?? -1] ?? []).find((c) => c.at?.toLowerCase() !== address.toLowerCase()
        && [plain(c.symbol), plain(c.name)].some((x) => x === s || x === n)) ?? null;
}
const LURE = /http|www\.|t\.me\b|\.(?:com|io|xyz|net|org|me|app|site|shop|online|live|vip|top|fun|fund|gift|tech|pro|cc|link|club|info)\b|claim|reward|airdrop|visit/i;
export const lures = (symbol: string | null, name: string | null): boolean => LURE.test(fold(`${symbol ?? ''} ${name ?? ''}`));
export function hiddenHeld(list: TokenList | null, chainId: number, t: {
    address: string;
    symbol: string;
    name: string | null;
    reputation?: string | null;
}): 'lookalike' | 'flagged' | 'lure' | null {
    if (lookalikeIn(list, t.address, t.symbol, t.name) || knownCoinIn(chainId, t.address, t.symbol, t.name))
        return 'lookalike';
    if (typeof t.reputation === 'string' && t.reputation !== 'ok')
        return 'flagged';
    return lures(t.symbol, t.name) ? 'lure' : null;
}
const BYTES32_ABI = [
    { type: 'function', name: 'symbol', stateMutability: 'view', inputs: [], outputs: [{ type: 'bytes32' }] },
    { type: 'function', name: 'name', stateMutability: 'view', inputs: [], outputs: [{ type: 'bytes32' }] },
] as const;
export function bytes32Text(word: Hex): string | null {
    const s = hexToString(word).replace(/\0+$/, '');
    return /^[\x20-\x7E]+$/.test(s) ? s.trim() : null;
}
const PRECOMPILES = new Set([...Array.from({ length: 6 }, (_, i) => 0x64 + i), ...Array.from({ length: 10 }, (_, i) => 0x6b + i), 0xff, 0xa4b05].map(BigInt));
export function codeKind(address: string, code: string | null | undefined): {
    kind: 'none';
} | {
    kind: 'delegated';
    delegate: Address;
} | {
    kind: 'contract';
} {
    if (PRECOMPILES.has(BigInt(address)))
        return { kind: 'none' };
    const c = (code ?? '0x').toLowerCase();
    if (c === '0x' || c.length <= 4)
        return { kind: 'none' };
    if (c.startsWith('0xef0100') && c.length === 2 + 46)
        return { kind: 'delegated', delegate: getAddress(`0x${c.slice(8)}`) };
    return { kind: 'contract' };
}
export type FoundAny = {
    kind: 'grey';
    address: Address;
    why: 'no-code' | 'not-a-token' | 'blocked';
    symbol: string | null;
} | {
    kind: 'delegated';
    address: Address;
    delegate: Address;
} | {
    kind: 'known';
    address: Address;
    token: ListToken;
} | {
    kind: 'lookalike';
    address: Address;
    symbol: string;
    name: string | null;
    decimals: number;
    real: ListToken | NativeCoin | KnownCoin;
} | {
    kind: 'unverified';
    address: Address;
    symbol: string;
    name: string | null;
    decimals: number;
};
export interface AnyReader {
    getCode(args: {
        address: Address;
    }): Promise<string | undefined>;
    readContract(args: {
        address: Address;
        abi: readonly unknown[];
        functionName: string;
        args?: readonly unknown[];
    }): Promise<unknown>;
}
export const GREY_WHY: Record<'no-code' | 'not-a-token' | 'blocked', string> = {
    'no-code': 'No token contract at this address: a wallet, a system address of the chain, or a typo.',
    'not-a-token': 'Not a token: it does not answer as an ERC-20 does.',
    blocked: 'Blocked on Flash Deals: Flaset closed this token.',
};
export async function lookUpAny(reader: AnyReader, list: TokenList | null, address: Address, isBlocked: (token: Address) => Promise<boolean>): Promise<FoundAny> {
    const [code, blocked] = await Promise.all([reader.getCode({ address }), isBlocked(address)]);
    const kind = codeKind(address, code);
    if (kind.kind === 'none')
        return { kind: 'grey', address, why: 'no-code', symbol: null };
    if (kind.kind === 'delegated')
        return { kind: 'delegated', address, delegate: kind.delegate };
    const read = (abi: readonly unknown[], functionName: string) => reader.readContract({ address, abi, functionName }).then((v) => v, () => undefined);
    const [s, n, d] = await Promise.all([read(erc20Abi, 'symbol'), read(erc20Abi, 'name'), read(erc20Abi, 'decimals')]);
    const [s32, n32] = await Promise.all([
        typeof s === 'string' ? s : read(BYTES32_ABI, 'symbol').then((w) => (typeof w === 'string' && /^0x[0-9a-f]{64}$/i.test(w) ? bytes32Text(w as Hex) : undefined)),
        typeof n === 'string' ? n : read(BYTES32_ABI, 'name').then((w) => (typeof w === 'string' && /^0x[0-9a-f]{64}$/i.test(w) ? bytes32Text(w as Hex) : undefined)),
    ]);
    const symbol = typeof s32 === 'string' && SYMBOL.test(s32) ? s32 : null;
    const called = typeof s32 === 'string' && s32.length <= 32 && s32.trim() !== '' ? s32 : null;
    const name = typeof n32 === 'string' && n32.length <= 64 && n32.trim() !== '' ? shownName(n32) : null;
    const decimals = typeof d === 'number' && Number.isInteger(d) && d >= 0 && d <= 36 ? d : null;
    if (blocked)
        return { kind: 'grey', address, why: 'blocked', symbol };
    const known = listedIn(list, address);
    if (known)
        return { kind: 'known', address, token: known };
    if (!called || decimals === null)
        return { kind: 'grey', address, why: 'not-a-token', symbol };
    const real = lookalikeIn(list, address, called, name) ?? knownCoinIn(list?.chainId, address, called, name);
    if (real)
        return { kind: 'lookalike', address, symbol: called, name, decimals, real };
    if (!symbol)
        return { kind: 'grey', address, why: 'not-a-token', symbol };
    return { kind: 'unverified', address, symbol, name, decimals };
}
export async function lookUp(reader: Reader, address: Address, role: PickRole, known: readonly KnownToken[], flagsOf: (token: Address) => Promise<number>): Promise<Found> {
    const code = await reader.getCode({ address });
    if (!code || code === '0x')
        return { kind: 'unknown', address, why: 'no-code' };
    const read = (functionName: 'symbol' | 'name' | 'decimals') => reader.readContract({ address, abi: erc20Abi, functionName }).then((v) => v, () => undefined);
    const [symbol, name, decimals] = await Promise.all([read('symbol'), read('name'), read('decimals')]);
    if (typeof symbol !== 'string' || !SYMBOL.test(symbol))
        return { kind: 'unknown', address, why: 'not-a-token' };
    if (typeof decimals !== 'number' || !Number.isInteger(decimals) || decimals < 0 || decimals > 36)
        return { kind: 'unknown', address, why: 'not-a-token' };
    const shown = typeof name === 'string' ? shownName(name) : null;
    const plainName = shown !== null && shown.length <= 48 && NAME.test(shown) ? shown : null;
    const mine = known.some((t) => t.address.toLowerCase() === address.toLowerCase());
    const allowed = mine && ((await flagsOf(address)) & ROLE_FLAG[role]) !== 0;
    return { kind: 'token', address, symbol, name: plainName, decimals, known: mine, allowed };
}
