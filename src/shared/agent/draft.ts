// From the Flaset monorepo (@flaset/agent, agent/draft), as the app and Flash Agent use it.
import { getAddress, isAddress, type Address } from 'viem';
import { DealV2Terms, V1_ALLOWLIST } from '../core/index.ts';
import { BUYER_MODE, NO_BUYER, NO_ROOT, whitelistTree } from '../sdk/index.ts';
import { parseToolCall, type AgentIntent, type DraftDealInput } from './tools.ts';
import type { AgentChainId, DealPlan, DealShape, DraftContext, DraftResult, ListLine, SettlementToken } from './types.ts';
import { deadlineOf, draftNonce, feeOf, planIdOf } from './deal.ts';
import { shapeFields, type FormShape } from './vesting.ts';
import { MAX_LIST, packList, parseDealLink, walletOf } from './link.ts';
import { CALC_ROUTE, UTILITY_ROUTE } from './utilities.ts';
type Missing = Extract<DraftResult, {
    missing: unknown;
}>['missing'][number];
const CHAINS: readonly AgentChainId[] = [4663, 46630, 31337];
const refuse = (reason: string): DraftResult => ({ ok: false, reason });
export function settlementTokens(ctx: Pick<DraftContext, 'chainId' | 'deployment'>): SettlementToken[] {
    if (ctx.deployment.settlement)
        return [...ctx.deployment.settlement];
    return V1_ALLOWLIST.filter((t) => t.chainId === ctx.chainId && t.roles.includes('settlement')).map(({ address, symbol, decimals }) => ({ address, symbol, decimals }));
}
function units(text: string, t: {
    decimals: number;
    symbol: string;
}): bigint | string {
    const [whole, frac = ''] = text.split('.');
    if (frac.length > t.decimals)
        return `${t.symbol} has ${t.decimals} decimals, and ${text} has more.`;
    return BigInt(whole) * 10n ** BigInt(t.decimals) + BigInt(frac.padEnd(t.decimals, '0') || '0');
}
const LIST_UNREADABLE = 'The attached list could not be read. Attach it again.';
function attachedList(ctx: DraftContext, id: string): {
    wallets: Address[];
    invalid: ListLine[];
    duplicates: number;
} | string {
    const file = Array.isArray(ctx.files) ? ctx.files.find((f) => f && f.id === id) : undefined;
    if (!file)
        return 'That list is not attached any more. Attach it again.';
    if (file.kind !== 'address-list')
        return 'That file is not a list of wallets.';
    const { addresses, invalid, duplicates } = file;
    if (!Array.isArray(addresses) || !Array.isArray(invalid))
        return LIST_UNREADABLE;
    if (addresses.length === 0)
        return 'The attached list holds no wallet address.';
    if (addresses.length > MAX_LIST)
        return `A whitelist holds at most ${MAX_LIST} wallets, and the attached list has ${addresses.length}.`;
    const wallets: Address[] = [];
    const seen = new Set<string>();
    let repeats = Number.isSafeInteger(duplicates) && duplicates > 0 ? duplicates : 0;
    for (const a of addresses) {
        if (typeof a !== 'string' || !isAddress(a, { strict: true }))
            return LIST_UNREADABLE;
        const w = getAddress(a);
        if (seen.has(w)) {
            repeats += 1;
            continue;
        }
        seen.add(w);
        wallets.push(w);
    }
    const lines = invalid
        .filter((l) => l && Number.isSafeInteger(l.line) && l.line > 0 && typeof l.text === 'string')
        .map((l) => ({ line: l.line, text: l.text }));
    return { wallets, invalid: lines, duplicates: repeats };
}
const TERMS_WORDS: Record<string, string> = {
    'seller and buyer must differ': 'The buyer must be another wallet than yours.',
    'asset and pay token must differ': 'You cannot sell the token the price is paid in.',
    'the vesting fields do not fit its shape': 'The vesting does not fit its shape.',
};
export function draft(intent: AgentIntent, ctx: DraftContext): DraftResult {
    const again = parseToolCall({ name: (intent as {
            tool?: string;
        })?.tool as string, input: (intent as {
            input?: unknown;
        })?.input });
    if (!again.ok)
        return refuse(`This request was refused: ${again.reason}.`);
    if (!ctx || !CHAINS.includes(ctx.chainId))
        return refuse('Flash Agent does not work on this network.');
    if (!Number.isSafeInteger(ctx.now) || ctx.now <= 0 || ctx.now > 1e11)
        return refuse('This device’s clock could not be read.');
    const i = again.intent;
    const base = { v: 1 as const, chainId: ctx.chainId, createdAt: ctx.now };
    switch (i.tool) {
        case 'draft_deal':
            return draftDeal(i.input, ctx);
        case 'read_deal':
            return readDeal(ctx);
        case 'my_vestings':
            return { ok: true, plan: { ...base, kind: 'route', tool: 'my_vestings', route: '/vestings', prefill: {}, planId: planIdOf(['my_vestings', ctx.chainId, ctx.now]) } };
        case 'explain_utility': {
            const { utility } = i.input;
            return { ok: true, plan: { ...base, kind: 'route', tool: 'explain_utility', route: UTILITY_ROUTE[utility], prefill: {}, utility, planId: planIdOf(['explain_utility', utility, ctx.chainId, ctx.now]) } };
        }
        case 'open_calculator': {
            const { utility, inputs } = i.input;
            const prefill: Record<string, string> = {};
            for (const [k, v] of Object.entries(inputs))
                if (typeof v === 'string')
                    prefill[k] = v;
            return { ok: true, plan: { ...base, kind: 'route', tool: 'open_calculator', route: CALC_ROUTE[utility], prefill, utility, inputs, planId: planIdOf(['open_calculator', utility, prefill, ctx.chainId, ctx.now]) } };
        }
    }
}
function draftDeal(input: DraftDealInput, ctx: DraftContext): DraftResult {
    const v3 = ctx.deployment.dealsV3 ? walletOf(ctx.deployment.dealsV3) : null;
    const v2 = ctx.deployment.dealsV2 ? walletOf(ctx.deployment.dealsV2) : null;
    const contract = v3 ?? v2;
    if (!contract)
        return refuse('Flash Deals is not open on this network in this app.');
    const pays = settlementTokens(ctx);
    const pay = pays.find((t) => t.symbol === input.payToken);
    if (!pay || !walletOf(pay.address)) {
        return refuse(pays.length ? `The price cannot be paid in ${input.payToken} here. It can be paid in ${pays.map((t) => t.symbol).join(' or ')}.` : 'No price token is set up on this network in this app.');
    }
    if (input.buyerMode === 'anyone' && ctx.deployment.anyone === false)
        return refuse('This app does not offer deals open to anyone. Pick one wallet or a whitelist.');
    const self = walletOf(ctx.self);
    const missing: Missing[] = [];
    if (!self)
        missing.push('wallet');
    if (!ctx.asset)
        missing.push('asset');
    if (input.buyerMode === 'one_wallet' && !ctx.buyer)
        missing.push('buyer');
    if (input.buyerMode === 'whitelist' && input.listId === undefined && !ctx.whitelist?.length)
        missing.push('whitelist');
    if (missing.length || !self || !ctx.asset)
        return { ok: false, missing };
    const asset = ctx.asset;
    const assetAddress = walletOf(asset.address);
    if (!assetAddress || (asset.source !== 'picked' && asset.source !== 'pasted') || !Number.isInteger(asset.decimals) || asset.decimals < 0 || asset.decimals > 36) {
        return refuse('The token is not one this app can read. Pick it again.');
    }
    if (assetAddress.toLowerCase() === pay.address.toLowerCase())
        return refuse('You cannot sell the token the price is paid in.');
    const assetAmount = units(input.sellAmount, asset);
    if (typeof assetAmount === 'string')
        return refuse(assetAmount);
    const payAmount = units(input.priceAmount, pay);
    if (typeof payAmount === 'string')
        return refuse(payAmount);
    if (assetAmount <= 0n || payAmount <= 0n)
        return refuse('A deal needs an amount and a price above 0.');
    if (assetAmount >= 2n ** 128n || payAmount >= 2n ** 128n)
        return refuse('This amount is too large for a Flash Deal.');
    let buyer: Address = NO_BUYER;
    let buyersRoot: `0x${string}` = NO_ROOT;
    let whitelist: Address[] | null = null;
    let fromFile: DealPlan['fromFile'] = null;
    let buyerMode: number = BUYER_MODE.anyone;
    if (input.buyerMode === 'one_wallet') {
        const b = walletOf(ctx.buyer);
        if (!b)
            return refuse('The buyer’s wallet is not a valid address. Check the field.');
        if (b === self)
            return refuse('The buyer must be another wallet than yours.');
        buyer = b;
        buyerMode = BUYER_MODE.oneWallet;
    }
    else if (input.buyerMode === 'whitelist' && input.listId !== undefined) {
        const file = attachedList(ctx, input.listId);
        if (typeof file === 'string')
            return refuse(file);
        if (file.wallets.includes(self))
            return refuse('Your own wallet is on the attached list. Take it out and attach the list again.');
        whitelist = file.wallets;
        fromFile = { id: input.listId, invalid: file.invalid, duplicates: file.duplicates };
        buyersRoot = whitelistTree(whitelist).root;
        buyerMode = BUYER_MODE.whitelist;
    }
    else if (input.buyerMode === 'whitelist') {
        const list: Address[] = [];
        for (const raw of ctx.whitelist ?? []) {
            const a = walletOf(raw);
            if (!a)
                return refuse('A line of the whitelist is not a wallet address. Check the list.');
            if (!list.includes(a))
                list.push(a);
        }
        if (list.length > MAX_LIST)
            return refuse(`A whitelist holds at most ${MAX_LIST} wallets.`);
        if (list.includes(self))
            return refuse('Your own wallet cannot be on the whitelist.');
        whitelist = list;
        buyersRoot = whitelistTree(list).root;
        buyerMode = BUYER_MODE.whitelist;
    }
    const pct = input.vestingPercent;
    let vesting = { vestingShape: 0, vestingCliff: 0, vestingDuration: 0, vestingSteps: 0, vestingStart: 0 };
    let shape: DealShape = 'none';
    if (pct > 0) {
        const form: FormShape = input.vestingShape === 'all_at_once' ? 'after' : (input.vestingShape ?? (input.cliffDays !== undefined ? 'cliff' : 'linear'));
        const r = shapeFields(form, { days: input.vestingDays, cliffDays: input.cliffDays, steps: input.vestingSteps, months: input.vestingMonths }, ctx.now);
        if ('error' in r)
            return refuse(r.error);
        vesting = r;
        shape = form;
    }
    const linkHours = input.linkHours ?? null;
    const seed = { chainId: ctx.chainId, contract, now: ctx.now, self, asset: assetAddress, input, buyer, whitelist };
    const candidate = {
        seller: self,
        buyer,
        buyerMode,
        buyersRoot,
        asset: assetAddress,
        assetAmount: assetAmount.toString(),
        payToken: getAddress(pay.address),
        payAmount: payAmount.toString(),
        vestingBps: pct * 100,
        vestingShape: vesting.vestingShape,
        vestingStart: pct > 0 ? vesting.vestingStart : 0,
        vestingCliff: vesting.vestingCliff,
        vestingDuration: vesting.vestingDuration,
        vestingSteps: vesting.vestingSteps,
        vestingTransferable: pct > 0 ? (input.transferable ?? false) : false,
        maxFee: feeOf(payAmount).toString(),
        deadline: deadlineOf(linkHours, ctx.now),
        nonce: draftNonce(seed),
    };
    const ok = DealV2Terms.safeParse(candidate);
    if (!ok.success) {
        const m = ok.error.issues[0]?.message ?? '';
        return refuse(TERMS_WORDS[m] ?? 'These deal terms are not valid.');
    }
    const terms = ok.data;
    return {
        ok: true,
        plan: {
            v: 1,
            kind: 'deal',
            tool: 'draft_deal',
            planId: planIdOf({ contract, terms, whitelist }),
            chainId: ctx.chainId,
            createdAt: ctx.now,
            dealsVersion: v3 ? 3 : 2,
            contract,
            asset: { address: assetAddress, symbol: asset.symbol, decimals: asset.decimals, source: asset.source },
            pay: { address: getAddress(pay.address), symbol: pay.symbol, decimals: pay.decimals },
            terms,
            whitelist,
            fromFile,
            share: whitelist ? { l: packList(whitelist) } : null,
            shape,
            linkHours,
        },
    };
}
function readDeal(ctx: DraftContext): DraftResult {
    if (!ctx.dealLink)
        return { ok: false, missing: ['dealLink'] };
    const v2 = ctx.deployment.dealsV2 ? walletOf(ctx.deployment.dealsV2) : null;
    const v3 = ctx.deployment.dealsV3 ? walletOf(ctx.deployment.dealsV3) : null;
    const versions = [...(v2 ? [2 as const] : []), ...(v3 ? [3 as const] : [])];
    if (!versions.length)
        return refuse('Flash Deals is not open on this network in this app.');
    const r = parseDealLink(ctx.dealLink, { chainId: ctx.chainId, now: ctx.now, versions, anyone: ctx.deployment.anyone });
    if (!r.ok)
        return refuse(r.reason);
    const contract = (r.v === 3 ? v3 : v2) as Address;
    return {
        ok: true,
        plan: {
            v: 1,
            kind: 'read_deal',
            tool: 'read_deal',
            planId: planIdOf({ contract, d: r.d, l: r.l ?? null }),
            chainId: ctx.chainId,
            createdAt: ctx.now,
            dealsVersion: r.v,
            contract,
            terms: r.terms,
            sellerSig: r.sellerSig,
            whitelist: r.list,
            taker: walletOf(ctx.self),
            link: { d: r.d, ...(r.l ? { l: r.l } : {}) },
        },
    };
}
