// From the Flaset monorepo (@flaset/agent, agent/handoff), as the app and Flash Agent use it.
import { formatUnits } from 'viem';
import { BUYER_MODE } from '../sdk/index.ts';
import type { AgentPlan, DealPlan, Handoff } from './types.ts';
import { DAY, ymdUtc } from './vesting.ts';
export const PREFILL_KEYS = {
    '/deal/new': ['asset', 'assetAmount', 'payToken', 'payAmount', 'mode', 'buyer', 'list', 'vestingPct', 'vestingKind', 'vestingDays', 'cliffDays', 'steps', 'months', 'startDate', 'transferable', 'hours'],
    '/deal/open': ['d', 'l'],
    '/credit': ['collateral', 'price', 'loan', 'from', 'to'],
    '/builder': ['loan', 'buy', 'sell'],
    '/checkout/new': ['amount'],
    '/vestings': [],
} as const satisfies Record<Handoff['route'], readonly string[]>;
export function dealForm(plan: DealPlan): Record<string, string> {
    const t = plan.terms;
    const f: Record<string, string> = {
        asset: plan.asset.address,
        assetAmount: formatUnits(BigInt(t.assetAmount), plan.asset.decimals),
        payToken: plan.pay.address,
        payAmount: formatUnits(BigInt(t.payAmount), plan.pay.decimals),
        mode: t.buyerMode === BUYER_MODE.oneWallet ? 'one' : t.buyerMode === BUYER_MODE.whitelist ? 'list' : 'anyone',
    };
    if (t.buyerMode === BUYER_MODE.oneWallet)
        f.buyer = t.buyer;
    if (t.buyerMode === BUYER_MODE.whitelist && plan.whitelist)
        f.list = plan.whitelist.join('\n');
    if (t.vestingBps > 0 && plan.shape !== 'none') {
        f.vestingPct = String(t.vestingBps / 100);
        f.vestingKind = plan.shape;
        if (plan.shape === 'monthly') {
            f.months = String(t.vestingSteps);
            f.startDate = ymdUtc(t.vestingStart);
        }
        else {
            f.vestingDays = String(t.vestingDuration / DAY);
            if (plan.shape === 'cliff')
                f.cliffDays = String(t.vestingCliff / DAY);
            if (plan.shape === 'steps')
                f.steps = String(t.vestingSteps);
        }
        if (t.vestingTransferable)
            f.transferable = 'true';
    }
    if (plan.linkHours !== null)
        f.hours = String(plan.linkHours);
    return f;
}
export function handoff(plan: AgentPlan): Handoff {
    if (plan.kind === 'deal')
        return { route: '/deal/new', prefill: dealForm(plan), planId: plan.planId };
    if (plan.kind === 'read_deal')
        return { route: '/deal/open', prefill: { d: plan.link.d, ...(plan.link.l ? { l: plan.link.l } : {}) }, planId: plan.planId };
    const allowed: readonly string[] = PREFILL_KEYS[plan.route];
    const prefill: Record<string, string> = {};
    for (const [k, v] of Object.entries(plan.prefill))
        if (allowed.includes(k))
            prefill[k] = v;
    return { route: plan.route, prefill, planId: plan.planId };
}
