// From the Flaset monorepo (@flaset/shared, schemas), as the app and Flash Agent use it.
import { z } from 'zod';
export { address, bytes32, uintString, positiveUint, uint64, chainId, bps } from './primitives.ts';
import { address, bytes32, uintString, positiveUint, uint64, chainId, bps } from './primitives.ts';
import { CreditAction } from './credit.ts';
import { BuilderAction } from './builder.ts';
export const DealTerms = z
    .object({
    seller: address,
    buyer: address,
    asset: address,
    assetAmount: positiveUint,
    payToken: address,
    payAmount: positiveUint,
    vestingBps: bps,
    vestingStart: uint64,
    vestingCliff: uint64,
    vestingDuration: uint64,
    maxFee: uintString,
    deadline: uint64,
    nonce: uintString,
})
    .strict()
    .refine((d) => d.seller.toLowerCase() !== d.buyer.toLowerCase(), 'seller and buyer must differ')
    .refine((d) => d.asset.toLowerCase() !== d.payToken.toLowerCase(), 'asset and pay token must differ')
    .refine((d) => d.vestingBps === 0 || (d.vestingDuration > 0 && d.vestingCliff <= d.vestingDuration), 'vesting needs a duration and a cliff no longer than it');
export type DealTerms = z.infer<typeof DealTerms>;
export const InvoiceTerms = z
    .object({
    merchant: address,
    payToken: address,
    amount: positiveUint,
    invoiceId: bytes32,
    deadline: uint64,
})
    .strict();
export type InvoiceTerms = z.infer<typeof InvoiceTerms>;
export const CheckoutLeg = z
    .object({
    tokenIn: address,
    amountOut: positiveUint,
    maxAmountIn: positiveUint,
    adapter: address,
    poolFee: z.union([z.literal(0), z.literal(100), z.literal(500), z.literal(3000), z.literal(10000)]),
})
    .strict();
export type CheckoutLeg = z.infer<typeof CheckoutLeg>;
export const DealAction = z.object({ module: z.literal('deals'), terms: DealTerms }).strict();
export const CheckoutAction = z
    .object({
    module: z.literal('checkout'),
    invoice: InvoiceTerms,
    legs: z.array(CheckoutLeg).min(1).max(2),
    maxFee: uintString,
    deadline: uint64,
})
    .strict()
    .refine((a) => a.legs.length < 2 || a.legs[0].tokenIn.toLowerCase() !== a.legs[1].tokenIn.toLowerCase(), 'legs must use different source tokens');
export const Action = z.discriminatedUnion('module', [DealAction, CheckoutAction, CreditAction, BuilderAction]);
export type Action = z.infer<typeof Action>;
export const Plan = z
    .object({
    version: z.literal(1),
    planId: z.string().min(8).max(80),
    chainId,
    createdAt: z.iso.datetime(),
    intent: z.string().max(2000),
    actions: z.array(Action).length(1),
    limits: z
        .object({
        maxSlippageBps: z.number().int().min(0).max(500),
        quoteExpiresAt: uint64,
    })
        .strict(),
    signers: z.array(address).min(1).max(2),
})
    .strict();
export type Plan = z.infer<typeof Plan>;
export const QuoteLeg = z
    .object({
    tokenIn: address,
    tokenOut: address,
    amountOut: positiveUint,
    amountIn: positiveUint,
    maxAmountIn: positiveUint,
    source: z.enum(['direct', 'uniswap-v3', 'mock-fixed-rate']),
    pool: address.optional(),
    poolFee: z.number().int().optional(),
})
    .strict()
    .refine((l) => BigInt(l.maxAmountIn) >= BigInt(l.amountIn), 'maxAmountIn below the quoted input');
export type QuoteLeg = z.infer<typeof QuoteLeg>;
export const Quote = z
    .object({
    version: z.literal(1),
    quoteId: z.string().min(8),
    chainId,
    module: z.enum(['deals', 'checkout']),
    legs: z.array(QuoteLeg).max(2),
    protocolFee: z.object({ token: address, amount: uintString, bps }).strict(),
    blockNumber: uintString,
    expiresAt: uint64,
    simulated: z.boolean(),
})
    .strict();
export type Quote = z.infer<typeof Quote>;
export const Receipt = z
    .object({
    chainId: z.number().int(),
    environment: z.enum(['mainnet', 'testnet', 'local']),
    txHash: bytes32,
    blockNumber: uintString,
    status: z.enum(['success', 'reverted']),
    module: z.enum(['deals', 'checkout', 'credit', 'builder', 'none']),
    digest: bytes32.optional(),
    transfers: z.array(z.object({ role: z.string(), token: address, amount: uintString, to: address.optional() }).strict()),
    protocolFee: z.object({ token: address, amount: uintString }).strict().optional(),
})
    .strict();
export type Receipt = z.infer<typeof Receipt>;
