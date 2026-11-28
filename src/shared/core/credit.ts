// From the Flaset monorepo (@flaset/shared, credit), as the app and Flash Agent use it.
import { z } from 'zod';
import { address, uintString, uint64 } from './primitives.ts';
export const MarketParams = z
    .object({ loanToken: address, collateralToken: address, oracle: address, irm: address, lltv: uintString })
    .strict();
export type MarketParams = z.infer<typeof MarketParams>;
const poolFee = z.union([z.literal(100), z.literal(500), z.literal(3000), z.literal(10000)]);
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
const sameMarket = (a: MarketParams, b: MarketParams) => same(a.loanToken, b.loanToken) && same(a.collateralToken, b.collateralToken) && same(a.oracle, b.oracle) &&
    same(a.irm, b.irm) && a.lltv === b.lltv;
export const CreditLimits = z.object({ maxFee: uintString, minHealth: uintString, deadline: uint64 }).strict();
export type CreditLimits = z.infer<typeof CreditLimits>;
const amount = z.union([uintString, z.literal('all')]);
export const CreditStep = z.discriminatedUnion('op', [
    z.object({ op: z.literal('flashLoan'), token: address, assets: amount }).strict(),
    z.object({ op: z.literal('supply'), market: MarketParams, assets: amount }).strict(),
    z.object({ op: z.literal('withdraw'), market: MarketParams, assets: amount }).strict(),
    z.object({ op: z.literal('supplyCollateral'), market: MarketParams, assets: amount }).strict(),
    z.object({ op: z.literal('withdrawCollateral'), market: MarketParams, assets: amount }).strict(),
    z.object({ op: z.literal('borrow'), market: MarketParams, assets: amount }).strict(),
    z.object({ op: z.literal('repay'), market: MarketParams, assets: amount }).strict(),
    z
        .object({
        op: z.literal('swap'),
        kind: z.enum(['exactIn', 'exactOut']),
        tokenIn: address,
        tokenOut: address,
        amount,
        limit: uintString,
        poolFee,
    })
        .strict(),
    z.object({ op: z.literal('fee'), token: address, assets: amount }).strict(),
]);
export type CreditStep = z.infer<typeof CreditStep>;
export const CreditTemplate = z.discriminatedUnion('template', [
    z
        .object({ template: z.literal('refinance'), from: MarketParams, to: MarketParams, maxBorrow: uintString })
        .strict()
        .refine((t) => same(t.from.loanToken, t.to.loanToken) && same(t.from.collateralToken, t.to.collateralToken), 'refinance keeps the loan and collateral token')
        .refine((t) => !sameMarket(t.from, t.to), 'refinance needs another market'),
    z
        .object({
        template: z.literal('collateralSwap'),
        from: MarketParams,
        to: MarketParams,
        minCollateralOut: uintString,
        poolFee,
        maxBorrow: uintString,
    })
        .strict()
        .refine((t) => same(t.from.loanToken, t.to.loanToken) && !same(t.from.collateralToken, t.to.collateralToken), 'a collateral swap keeps the loan token and changes the collateral'),
    z
        .object({
        template: z.literal('leverage'),
        market: MarketParams,
        ownCollateral: uintString,
        flashAssets: uintString.refine((v) => BigInt(v) > 0n, 'flash amount must be positive'),
        minCollateralOut: uintString,
        poolFee,
    })
        .strict(),
    z
        .object({
        template: z.literal('deleverage'),
        market: MarketParams,
        repayAssets: uintString,
        maxCollateralIn: uintString,
        poolFee,
        close: z.boolean(),
    })
        .strict()
        .refine((t) => t.close || BigInt(t.repayAssets) > 0n, 'a partial deleverage repays something'),
    z
        .object({ template: z.literal('moveSupply'), from: MarketParams, to: MarketParams })
        .strict()
        .refine((t) => same(t.from.loanToken, t.to.loanToken) && !sameMarket(t.from, t.to), 'move supply keeps the loan token and needs another market'),
]);
export type CreditTemplate = z.infer<typeof CreditTemplate>;
export const CreditAction = z
    .object({ module: z.literal('credit'), template: CreditTemplate, limits: CreditLimits })
    .strict();
export type CreditAction = z.infer<typeof CreditAction>;
export function creditSteps(t: CreditTemplate): CreditStep[] {
    switch (t.template) {
        case 'refinance':
            return [
                { op: 'flashLoan', token: t.from.loanToken, assets: 'all' },
                { op: 'repay', market: t.from, assets: 'all' },
                { op: 'withdrawCollateral', market: t.from, assets: 'all' },
                { op: 'supplyCollateral', market: t.to, assets: 'all' },
                { op: 'borrow', market: t.to, assets: 'all' },
                { op: 'fee', token: t.from.loanToken, assets: 'all' },
            ];
        case 'collateralSwap':
            return [
                { op: 'flashLoan', token: t.from.loanToken, assets: 'all' },
                { op: 'repay', market: t.from, assets: 'all' },
                { op: 'withdrawCollateral', market: t.from, assets: 'all' },
                { op: 'swap', kind: 'exactIn', tokenIn: t.from.collateralToken, tokenOut: t.to.collateralToken, amount: 'all', limit: t.minCollateralOut, poolFee: t.poolFee },
                { op: 'supplyCollateral', market: t.to, assets: 'all' },
                { op: 'borrow', market: t.to, assets: 'all' },
                { op: 'fee', token: t.from.loanToken, assets: 'all' },
            ];
        case 'leverage':
            return [
                { op: 'flashLoan', token: t.market.loanToken, assets: t.flashAssets },
                { op: 'swap', kind: 'exactIn', tokenIn: t.market.loanToken, tokenOut: t.market.collateralToken, amount: t.flashAssets, limit: t.minCollateralOut, poolFee: t.poolFee },
                { op: 'supplyCollateral', market: t.market, assets: 'all' },
                { op: 'borrow', market: t.market, assets: 'all' },
                { op: 'fee', token: t.market.loanToken, assets: 'all' },
            ];
        case 'deleverage': {
            const amt = t.close ? 'all' : t.repayAssets;
            return [
                { op: 'flashLoan', token: t.market.loanToken, assets: amt },
                { op: 'repay', market: t.market, assets: amt },
                { op: 'withdrawCollateral', market: t.market, assets: t.close ? 'all' : t.maxCollateralIn },
                { op: 'swap', kind: 'exactOut', tokenIn: t.market.collateralToken, tokenOut: t.market.loanToken, amount: 'all', limit: t.maxCollateralIn, poolFee: t.poolFee },
                { op: 'fee', token: t.market.loanToken, assets: 'all' },
                ...(t.close ? [] : [{ op: 'supplyCollateral', market: t.market, assets: 'all' } as CreditStep]),
            ];
        }
        case 'moveSupply':
            return [
                { op: 'withdraw', market: t.from, assets: 'all' },
                { op: 'fee', token: t.from.loanToken, assets: 'all' },
                { op: 'supply', market: t.to, assets: 'all' },
            ];
    }
}
