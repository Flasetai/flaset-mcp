// From the Flaset monorepo (@flaset/shared, deals-v2), as the app and Flash Agent use it.
import { z } from 'zod';
import { address, bps, bytes32, positiveUint, uint64, uintString } from './primitives.ts';
export const DEAL_SHAPE = { linear: 0, cliff: 1, steps: 2, monthly: 3, allAtOnce: 4 } as const;
export const MAX_STEPS = 48;
export interface ScheduleV2 {
    vestingShape: number;
    vestingCliff: number;
    vestingDuration: number;
    vestingSteps: number;
}
export function validScheduleV2(d: ScheduleV2): boolean {
    const steps = d.vestingSteps >= 2 && d.vestingSteps <= MAX_STEPS;
    if (d.vestingShape === DEAL_SHAPE.monthly)
        return d.vestingDuration === 0 && d.vestingCliff === 0 && steps;
    if (d.vestingDuration === 0)
        return false;
    if (d.vestingShape === DEAL_SHAPE.linear || d.vestingShape === DEAL_SHAPE.allAtOnce)
        return d.vestingCliff === 0 && d.vestingSteps === 0;
    if (d.vestingShape === DEAL_SHAPE.cliff)
        return d.vestingCliff > 0 && d.vestingCliff < d.vestingDuration && d.vestingSteps === 0;
    if (d.vestingShape === DEAL_SHAPE.steps)
        return d.vestingCliff === 0 && steps && d.vestingDuration % d.vestingSteps === 0;
    return false;
}
export const DealV2Terms = z
    .object({
    seller: address,
    buyer: address,
    buyerMode: z.number().int().min(0).max(2),
    buyersRoot: bytes32,
    asset: address,
    assetAmount: positiveUint,
    payToken: address,
    payAmount: positiveUint,
    vestingBps: bps,
    vestingShape: z.number().int().min(0).max(4),
    vestingStart: uint64,
    vestingCliff: uint64,
    vestingDuration: uint64,
    vestingSteps: z.number().int().min(0).max(65535),
    vestingTransferable: z.boolean(),
    maxFee: uintString,
    deadline: uint64,
    nonce: uintString,
})
    .strict()
    .refine((d) => d.seller.toLowerCase() !== d.buyer.toLowerCase(), 'seller and buyer must differ')
    .refine((d) => (d.buyerMode === 1) === !/^0x0{64}$/i.test(d.buyersRoot), 'only a whitelist carries a root')
    .refine((d) => d.buyerMode !== 0 || !/^0x0{40}$/i.test(d.buyer), 'a one-wallet deal names its buyer')
    .refine((d) => d.asset.toLowerCase() !== d.payToken.toLowerCase(), 'asset and pay token must differ')
    .refine((d) => d.vestingBps === 0 || validScheduleV2(d), 'the vesting fields do not fit its shape');
export type DealV2Terms = z.infer<typeof DealV2Terms>;
