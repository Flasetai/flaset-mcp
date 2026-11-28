import { erc20Abi, getAddress, type Address, type PublicClient } from 'viem';
import { BUYER_MODE } from './shared/sdk/index.ts';
import { checkPlan, dealForm, draft, parseToolCall, PREFILL_KEYS, type AgentChainId, type ChainReader, type DealPlan, type DraftContext, type PlanCheck, type ReadDealPlan, } from './shared/agent/index.ts';
import { appUrl, type ChainConfig } from './config.ts';
const deployment = (c: ChainConfig): DraftContext['deployment'] => ({ dealsV2: c.dealsV2, dealsV3: c.dealsV3, settlement: c.settlement, anyone: c.anyone });
const reader = (c: PublicClient) => c as unknown as ChainReader;
const nowSec = () => Math.floor(Date.now() / 1000);
function checkOut(c: PlanCheck) {
    return {
        ok: c.ok,
        checkedAtBlockTime: c.at,
        terms: c.receipt.map((r) => ({ label: r.k, value: r.v })),
        checks: c.checks.map((x) => ({ ok: x.ok, text: x.text })),
        limits: c.limits.map((l) => ({ label: l.k, value: l.v })),
        ...(c.list ? { whitelist: { wallets: c.list.wallets, root: c.list.root } } : {}),
    };
}
const shapeName: Record<string, string> = { none: 'No vesting', linear: 'Linear', cliff: 'Cliff', steps: 'Steps', monthly: 'Monthly', after: 'All at once' };
export type ToolAnswer = {
    ok: true;
    summary: string;
    data: Record<string, unknown>;
} | {
    ok: false;
    summary: string;
    data?: Record<string, unknown>;
};
export async function checkDealLink(chain: ChainConfig, client: PublicClient, input: {
    link: string;
    taker?: Address;
}): Promise<ToolAnswer> {
    const ctx: DraftContext = { chainId: chain.id as AgentChainId, now: nowSec(), self: input.taker, dealLink: input.link, deployment: deployment(chain) };
    const r = draft({ tool: 'read_deal', input: { linkPresent: true } }, ctx);
    if (!r.ok)
        return { ok: false, summary: 'reason' in r ? r.reason : 'This link has no deal in it.' };
    const plan = r.plan as ReadDealPlan;
    const check = await checkPlan(plan, reader(client));
    const open = `${appUrl('/deal/open')}#${new URLSearchParams(plan.link)}`;
    const lines = [
        check.ok ? 'This Flash Deal reads and checks out on chain.' : 'This Flash Deal does not pass every check right now.',
        ...check.receipt.map((x) => `${x.k}: ${x.v}`),
        ...check.checks.filter((x) => !x.ok).map((x) => `Not OK: ${x.text}`),
        `Open it in the app to take it (your wallet signs there, nothing is signed here): ${open}`,
    ];
    return {
        ok: true,
        summary: lines.join('\n'),
        data: {
            network: chain.name,
            chainId: chain.id,
            flashDealsVersion: plan.dealsVersion,
            contract: plan.contract,
            seller: plan.terms.seller,
            buyerMode: plan.terms.buyerMode === BUYER_MODE.oneWallet ? 'one_wallet' : plan.terms.buyerMode === BUYER_MODE.whitelist ? 'whitelist' : 'anyone',
            ...(plan.terms.buyerMode === BUYER_MODE.oneWallet ? { buyer: plan.terms.buyer } : {}),
            ...checkOut(check),
            openInApp: open,
        },
    };
}
async function readToken(client: PublicClient, address: Address): Promise<{
    address: Address;
    symbol: string;
    decimals: number;
} | string> {
    const code = await client.getCode({ address }).catch(() => null);
    if (code === null)
        return 'The network did not answer. Try again in a moment.';
    if (!code || code === '0x')
        return 'There is no token contract at that address on this network.';
    const [decimals, symbol] = await Promise.all([
        client.readContract({ address, abi: erc20Abi, functionName: 'decimals' }).catch(() => null),
        client.readContract({ address, abi: erc20Abi, functionName: 'symbol' }).catch(() => null),
    ]);
    if (decimals === null || symbol === null)
        return 'The contract at that address does not answer as a token.';
    return { address, symbol: String(symbol).slice(0, 16), decimals: Number(decimals) };
}
export interface DraftInput {
    token: Address;
    seller?: Address;
    sellAmount: string;
    priceAmount: string;
    payToken: 'USDG' | 'WETH';
    buyerMode: 'one_wallet' | 'whitelist' | 'anyone';
    buyer?: Address;
    whitelist?: Address[];
    vestingPercent: number;
    vestingShape?: 'linear' | 'cliff' | 'steps' | 'monthly' | 'all_at_once';
    vestingDays?: number;
    cliffDays?: number;
    vestingSteps?: number;
    vestingMonths?: number;
    transferable?: boolean;
    linkHours?: number | null;
}
const NO_SELLER: Address = '0x000000000000000000000000000000000000dEaD';
export function draftLink(fields: Record<string, string>): string {
    const allowed: readonly string[] = PREFILL_KEYS['/deal/new'];
    const f: Record<string, string> = {};
    for (const [k, v] of Object.entries(fields))
        if (allowed.includes(k) && typeof v === 'string')
            f[k] = v;
    const json = JSON.stringify({ v: 1, f });
    const b64 = btoa(String.fromCharCode(...new TextEncoder().encode(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `${appUrl('/deal')}#draft=${b64}`;
}
export async function draftDeal(chain: ChainConfig, client: PublicClient, input: DraftInput): Promise<ToolAnswer> {
    const { token, seller, buyer, whitelist, ...rest } = input;
    const call = parseToolCall({ name: 'draft_deal', input: Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined)) });
    if (!call.ok)
        return { ok: false, summary: `This draft was refused: ${call.reason}.` };
    const t = await readToken(client, getAddress(token));
    if (typeof t === 'string')
        return { ok: false, summary: t };
    const self = seller ?? NO_SELLER;
    const ctx: DraftContext = {
        chainId: chain.id as AgentChainId,
        now: nowSec(),
        self,
        asset: { ...t, source: 'pasted' },
        buyer,
        whitelist,
        deployment: deployment(chain),
    };
    const r = draft(call.intent, ctx);
    if (!r.ok) {
        if ('missing' in r) {
            const words: Record<string, string> = { buyer: 'the buyer’s wallet address (buyer)', whitelist: 'the whitelist’s wallet addresses (whitelist)', asset: 'the token contract (token)', wallet: 'the seller’s wallet (seller)', dealLink: 'a deal link' };
            return { ok: false, summary: `Still needed: ${r.missing.map((m) => words[m] ?? m).join(', ')}.` };
        }
        return { ok: false, summary: r.reason };
    }
    const plan = r.plan as DealPlan;
    const fields = dealForm(plan);
    const listed = chain.listed.some((x) => x.roles.includes('dealAsset') && x.address.toLowerCase() === plan.asset.address.toLowerCase());
    // the token always goes in the link, by its contract: a listed one as the list has it, any other as read here. The app sets
    // it first (a pasted one through its own token read) and only then the amounts; a link without it fills nothing
    fields.asset = plan.asset.address;
    const link = draftLink(fields);
    const check = seller ? await checkPlan(plan, reader(client)) : null;
    const vest = plan.terms.vestingBps > 0 ? `${plan.terms.vestingBps / 100}% vests (${shapeName[plan.shape]})` : 'No vesting';
    const who = plan.terms.buyerMode === BUYER_MODE.oneWallet ? `one wallet, ${plan.terms.buyer}` : plan.terms.buyerMode === BUYER_MODE.whitelist ? `a whitelist of ${plan.whitelist?.length ?? 0} wallets` : 'anyone with the link';
    const lines = [
        'Draft ready. Nothing is signed: open the link, connect your wallet, check every field and sign in the app.',
        `Sell: ${input.sellAmount} ${plan.asset.symbol} (${plan.asset.address})`,
        `Price: ${input.priceAmount} ${plan.pay.symbol}`,
        `Who can buy: ${who}`,
        `Vesting: ${vest}`,
        `Link open: ${plan.linkHours === null ? 'until it settles or is cancelled' : `${plan.linkHours} hours`}`,
        ...(listed ? [] : [`In the form, check that Token is ${plan.asset.symbol} at ${plan.asset.address}: the app reads the contract and shows its warnings itself. If Token is empty, paste that contract there.`]),
        ...(check ? check.checks.filter((x) => !x.ok).map((x) => `Not OK yet: ${x.text}`) : ['No seller wallet given, so the balance and approval checks were skipped. The app does them before you sign.']),
        `Open the filled-in form: ${link}`,
        'Compare every address in the form with the one you meant before you sign.',
    ];
    return {
        ok: true,
        summary: lines.join('\n'),
        data: {
            network: chain.name,
            chainId: chain.id,
            flashDealsVersion: plan.dealsVersion,
            contract: plan.contract,
            token: plan.asset,
            payToken: plan.pay,
            formFields: fields,
            tokenInLink: true,
            tokenListed: listed,
            ...(check ? { check: checkOut(check) } : { check: null }),
            openInApp: link,
            signed: false,
        },
    };
}
