// From the Flaset monorepo (@flaset/sdk, deals-v2), as the app and Flash Agent use it.
import { hashTypedData, type Address, type Hex } from 'viem';
import type { DealV2Terms } from '../core/index.ts';
import { flasetDealsV2Abi } from './abi-v2.ts';
export const flasetDealsV3Abi = flasetDealsV2Abi;
export const DEAL_V2_TYPES = {
    Deal: [
        { name: 'seller', type: 'address' },
        { name: 'buyer', type: 'address' },
        { name: 'buyerMode', type: 'uint8' },
        { name: 'buyersRoot', type: 'bytes32' },
        { name: 'asset', type: 'address' },
        { name: 'assetAmount', type: 'uint256' },
        { name: 'payToken', type: 'address' },
        { name: 'payAmount', type: 'uint256' },
        { name: 'vestingBps', type: 'uint16' },
        { name: 'vestingShape', type: 'uint8' },
        { name: 'vestingStart', type: 'uint64' },
        { name: 'vestingCliff', type: 'uint64' },
        { name: 'vestingDuration', type: 'uint64' },
        { name: 'vestingSteps', type: 'uint16' },
        { name: 'vestingTransferable', type: 'bool' },
        { name: 'maxFee', type: 'uint256' },
        { name: 'deadline', type: 'uint64' },
        { name: 'nonce', type: 'uint256' },
    ],
} as const;
export type DealsVersion = '2' | '3';
export function dealsV2Domain(chainId: number, verifyingContract: Address, version: DealsVersion = '2') {
    return { name: 'FLASET Deals', version, chainId, verifyingContract } as const;
}
export function dealV2Message(d: DealV2Terms) {
    return {
        seller: d.seller as Address,
        buyer: d.buyer as Address,
        buyerMode: d.buyerMode,
        buyersRoot: d.buyersRoot as Hex,
        asset: d.asset as Address,
        assetAmount: BigInt(d.assetAmount),
        payToken: d.payToken as Address,
        payAmount: BigInt(d.payAmount),
        vestingBps: d.vestingBps,
        vestingShape: d.vestingShape,
        vestingStart: BigInt(d.vestingStart),
        vestingCliff: BigInt(d.vestingCliff),
        vestingDuration: BigInt(d.vestingDuration),
        vestingSteps: d.vestingSteps,
        vestingTransferable: d.vestingTransferable,
        maxFee: BigInt(d.maxFee),
        deadline: BigInt(d.deadline),
        nonce: BigInt(d.nonce),
    };
}
export function dealV2TypedData(chainId: number, dealsV2: Address, d: DealV2Terms, version: DealsVersion = '2') {
    return { domain: dealsV2Domain(chainId, dealsV2, version), types: DEAL_V2_TYPES, primaryType: 'Deal', message: dealV2Message(d) } as const;
}
export const hashDealV2 = (chainId: number, dealsV2: Address, d: DealV2Terms, version: DealsVersion = '2'): Hex => hashTypedData(dealV2TypedData(chainId, dealsV2, d, version));
export const BUYER_MODE = { oneWallet: 0, whitelist: 1, anyone: 2 } as const;
export const NO_BUYER = '0x0000000000000000000000000000000000000000' as const;
export const NO_ROOT = '0x0000000000000000000000000000000000000000000000000000000000000000' as const;
export const takerTerms = (offer: DealV2Terms, taker: Address): DealV2Terms => (offer.buyerMode === BUYER_MODE.oneWallet ? offer : { ...offer, buyer: taker });
export const sellerDigestV2 = (chainId: number, dealsV2: Address, d: DealV2Terms, version: DealsVersion = '2'): Hex => hashDealV2(chainId, dealsV2, d.buyerMode === BUYER_MODE.oneWallet ? d : { ...d, buyer: NO_BUYER }, version);
