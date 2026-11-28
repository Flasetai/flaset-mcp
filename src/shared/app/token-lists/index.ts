// From the Flaset monorepo (the Flaset app, lib/token-lists/index), as the app and Flash Agent use it.
import type { Address } from 'viem';
import { knownCoinIn, listedIn, lookalikeIn, shownName, type KnownCoin } from '../token-pick';
import robinhood from './4663.json';
import base from './8453.json';
import bnb from './56.json';
import ethereum from './1.json';
export type ListKind = 'wrapped' | 'stable' | 'stock';
export interface ListToken {
    address: Address;
    symbol: string;
    name: string;
    decimals: number;
    kind: ListKind;
    logo?: string;
    source: string;
}
export interface NativeCoin {
    symbol: string;
    name: string;
    decimals: number;
    wrapped: Address;
    logo: string;
}
export interface TokenList {
    chainId: number;
    native: NativeCoin | null;
    tokens: ListToken[];
}
const LISTS: Record<number, TokenList> = Object.fromEntries(([robinhood, base, bnb, ethereum] as unknown as TokenList[]).map((l) => [l.chainId, { chainId: l.chainId, native: l.native ?? null, tokens: l.tokens.map((t) => ({ ...t, name: shownName(t.name) })) }]));
export function standardList(chainId: number | null | undefined): TokenList | null {
    return chainId == null ? null : LISTS[chainId] ?? null;
}
export const listed = (chainId: number | null | undefined, address: string | null | undefined): ListToken | null => listedIn(standardList(chainId), address);
export const lookalikeOf = (chainId: number | null | undefined, address: string, symbol: string | null, name: string | null): ListToken | NativeCoin | KnownCoin | null => lookalikeIn(standardList(chainId), address, symbol, name) ?? knownCoinIn(chainId, address, symbol, name);
