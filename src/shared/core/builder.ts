// From the Flaset monorepo (@flaset/shared, builder), as the app and Flash Agent use it.
import { z } from 'zod';
import { address, uintString, uint64 } from './primitives.ts';
import { MarketParams } from './credit.ts';
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
const positive = z.string().regex(/^[1-9][0-9]*$/, 'expected a positive integer string');
const amount = z.union([positive, z.literal('all')]);
const poolFee = z.union([z.literal(0), z.literal(100), z.literal(500), z.literal(3000), z.literal(10000)]);
const swap = z
    .object({
    kind: z.literal('swap'),
    venue: address,
    tokenIn: address,
    tokenOut: address,
    amount,
    minOut: positive,
    poolFee,
})
    .strict()
    .refine((s) => !same(s.tokenIn, s.tokenOut), 'a swap needs two different tokens');
export const BuilderBlock = z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('pull'), token: address, amount: positive }).strict(),
    swap,
    z.object({ kind: z.literal('supply'), market: MarketParams, amount }).strict(),
    z.object({ kind: z.literal('withdraw'), market: MarketParams, amount }).strict(),
    z.object({ kind: z.literal('supplyCollateral'), market: MarketParams, amount }).strict(),
    z.object({ kind: z.literal('withdrawCollateral'), market: MarketParams, amount }).strict(),
    z.object({ kind: z.literal('borrow'), market: MarketParams, amount: positive }).strict(),
    z.object({ kind: z.literal('repay'), market: MarketParams, amount }).strict(),
]);
export type BuilderBlock = z.infer<typeof BuilderBlock>;
export const BUILDER_MAX_BLOCKS = 12;
export const BuilderSet = z
    .object({
    flash: z.object({ token: address, assets: positive }).strict(),
    blocks: z.array(BuilderBlock).min(1).max(BUILDER_MAX_BLOCKS),
})
    .strict();
export type BuilderSet = z.infer<typeof BuilderSet>;
export const BuilderLimits = z
    .object({ maxFee: uintString, minReturn: uintString, minHealth: uintString, deadline: uint64 })
    .strict();
export type BuilderLimits = z.infer<typeof BuilderLimits>;
export const BuilderAction = z.object({ module: z.literal('builder'), set: BuilderSet, limits: BuilderLimits }).strict();
export type BuilderAction = z.infer<typeof BuilderAction>;
export const blockNeedsAuthorization = (b: BuilderBlock) => b.kind === 'borrow' || b.kind === 'withdraw' || b.kind === 'withdrawCollateral';
export const blockReadsPosition = (b: BuilderBlock) => b.kind === 'withdraw' || b.kind === 'withdrawCollateral' || (b.kind === 'repay' && b.amount === 'all');
export function arbitrageSet(input: {
    token: string;
    other: string;
    assets: string;
    buyVenue: string;
    sellVenue: string;
    minBought: string;
    minSold: string;
    poolFee?: 0 | 100 | 500 | 3000 | 10000;
}): BuilderSet {
    const poolFee = input.poolFee ?? 0;
    return BuilderSet.parse({
        flash: { token: input.token, assets: input.assets },
        blocks: [
            { kind: 'swap', venue: input.buyVenue, tokenIn: input.token, tokenOut: input.other, amount: 'all', minOut: input.minBought, poolFee },
            { kind: 'swap', venue: input.sellVenue, tokenIn: input.other, tokenOut: input.token, amount: 'all', minOut: input.minSold, poolFee },
        ],
    });
}
