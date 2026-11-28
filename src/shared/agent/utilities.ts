// From the Flaset monorepo (@flaset/agent, agent/utilities), as the app and Flash Agent use it.
import type { CalcUtility, Utility } from './tools.ts';
import type { Handoff } from './types.ts';
export const UTILITY_ROUTE: Record<Utility, Handoff['route']> = { deal: '/deal/new', credit: '/credit', builder: '/builder', checkout: '/checkout/new' };
export const CALC_ROUTE: Record<CalcUtility, Handoff['route']> = { credit: '/credit', builder: '/builder', checkout: '/checkout/new' };
export const UTILITY_WORDS: Record<Utility, {
    name: string;
    does: string;
}> = {
    deal: { name: 'Flash Deals', does: 'Sell tokens to one buyer: payment, delivery and optional vesting settle in one transaction.' },
    credit: { name: 'Flash Credit', does: 'Refinance, swap collateral, lever up or close a loan, each in one transaction.' },
    builder: { name: 'Flash Builder', does: 'Put a flash loan together from blocks and see what it pays.' },
    checkout: { name: 'Flash Checkout', does: 'Sign an invoice for an exact amount and share the link. The payer pays it in one transaction.' },
};
