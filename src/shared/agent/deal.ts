// From the Flaset monorepo (@flaset/agent, agent/deal), as the app and Flash Agent use it.
import { hashTypedData, keccak256, toHex, type Address, type Hex } from 'viem';
import { DEALS_V2_FEE_BPS, type DealV2Terms } from '../core/index.ts';
import { BUYER_MODE, DEAL_V2_TYPES, NO_BUYER, dealV2Message } from '../sdk/index.ts';
export const NO_DEADLINE = Number.MAX_SAFE_INTEGER;
export const deadlineOf = (hours: number | null, now: number) => (hours === null ? NO_DEADLINE : now + Math.round(hours * 3600));
export const DEAL_FEE_BPS = DEALS_V2_FEE_BPS;
export const feeOf = (amount: bigint, bps: number = DEAL_FEE_BPS) => (amount * BigInt(bps)) / 10000n;
export function dealsDomain(version: 2 | 3, chainId: number, verifyingContract: Address) {
    return { name: 'FLASET Deals', version: String(version) as '2' | '3', chainId, verifyingContract } as const;
}
export function dealTypedData(version: 2 | 3, chainId: number, contract: Address, terms: DealV2Terms) {
    return { domain: dealsDomain(version, chainId, contract), types: DEAL_V2_TYPES, primaryType: 'Deal', message: dealV2Message(terms) } as const;
}
export function sellerDigest(version: 2 | 3, chainId: number, contract: Address, terms: DealV2Terms): Hex {
    const offer = terms.buyerMode === BUYER_MODE.oneWallet ? terms : { ...terms, buyer: NO_BUYER };
    return hashTypedData(dealTypedData(version, chainId, contract, offer));
}
export function draftNonce(seed: unknown): string {
    return BigInt(keccak256(toHex(JSON.stringify(seed)))).toString();
}
export function planIdOf(seed: unknown): string {
    return `plan-${keccak256(toHex(JSON.stringify(seed))).slice(2, 18)}`;
}
