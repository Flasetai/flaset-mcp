// From the Flaset monorepo (@flaset/agent, agent/check), as the app and Flash Agent use it.
import { encodeFunctionData, erc20Abi, recoverTypedDataAddress, type Address, type Hex } from 'viem';
import { BUYER_MODE, dealV2Message, flasetDealsV2Abi, flasetRegistryAbi, takerTerms, whitelistTree } from '../sdk/index.ts';
import type { DealV2Terms } from '../core/index.ts';
import type { AgentPlan, ChainReader, DealPlan, ListLine, PlanCheck, PlanList, ReadDealPlan } from './types.ts';
import { NO_DEADLINE, dealTypedData, sellerDigest } from './deal.ts';
import { vestingWords } from './vesting.ts';
import { CHAIN_NAME, amountOf, short, until } from './words.ts';
import { UTILITY_WORDS } from './utilities.ts';
type Row = PlanCheck['receipt'][number];
type Limit = PlanCheck['limits'][number];
type Check = PlanCheck['checks'][number];
const eip1271Abi = [
    { type: 'function', name: 'isValidSignature', stateMutability: 'view', inputs: [{ name: 'hash', type: 'bytes32' }, { name: 'signature', type: 'bytes' }], outputs: [{ name: '', type: 'bytes4' }] },
] as const;
const EIP1271_MAGIC = '0x1626ba7e';
const DEAL_ASSET = 1;
const SETTLEMENT = 2;
const NO_ANSWER = 'The network did not answer, so nothing was checked. Try again in a moment.';
async function maybe<T>(p: Promise<T>): Promise<T | null> {
    try {
        return await p;
    }
    catch {
        return null;
    }
}
interface TokenFacts {
    code: boolean;
    decimals: number | null;
    symbol: string | null;
}
async function tokenFacts(r: ChainReader, token: Address): Promise<TokenFacts> {
    const code = await r.getCode({ address: token });
    if (!code || code === '0x')
        return { code: false, decimals: null, symbol: null };
    const [decimals, symbol] = await Promise.all([
        maybe(r.readContract({ address: token, abi: erc20Abi, functionName: 'decimals' })),
        maybe(r.readContract({ address: token, abi: erc20Abi, functionName: 'symbol' })),
    ]);
    return { code: true, decimals: decimals === null ? null : Number(decimals), symbol };
}
async function callsThrough(r: ChainReader, from: Address, to: Address, data: Hex): Promise<boolean> {
    try {
        await r.call({ account: from, to, data });
        return true;
    }
    catch {
        return false;
    }
}
async function dealFacts(r: ChainReader, version: 2 | 3, contract: Address, t: DealV2Terms) {
    const deals = { address: contract, abi: flasetDealsV2Abi } as const;
    const [paused, fee, feeBps, feeTo, registry] = await Promise.all([
        r.readContract({ ...deals, functionName: 'paused' }),
        r.readContract({ ...deals, functionName: 'quoteFee', args: [BigInt(t.payAmount)] }),
        r.readContract({ ...deals, functionName: 'feeBps' }),
        r.readContract({ ...deals, functionName: 'feeRecipient' }),
        r.readContract({ ...deals, functionName: 'registry' }),
    ]);
    const reg = { address: registry, abi: flasetRegistryAbi } as const;
    const asset = t.asset as Address, pay = t.payToken as Address;
    const [assetOk, payOk, assetCap, payCap, assetBlocked, payBlocked] = await Promise.all([
        version === 2 ? r.readContract({ ...reg, functionName: 'hasFlag', args: [asset, DEAL_ASSET] }) : Promise.resolve(true),
        version === 2 ? r.readContract({ ...reg, functionName: 'hasFlag', args: [pay, SETTLEMENT] }) : Promise.resolve(true),
        version === 2 ? r.readContract({ ...reg, functionName: 'txCap', args: [asset] }) : Promise.resolve(null),
        version === 2 ? r.readContract({ ...reg, functionName: 'txCap', args: [pay] }) : Promise.resolve(null),
        r.readContract({ ...reg, functionName: 'isBlocked', args: [asset] }),
        r.readContract({ ...reg, functionName: 'isBlocked', args: [pay] }),
    ]);
    return { paused, fee, feeBps: Number(feeBps), feeTo: feeTo as Address, assetOk, payOk: payOk && !payBlocked, assetCap, payCap, assetBlocked };
}
function vestingRows(t: DealV2Terms, asset: {
    decimals: number;
    symbol: string;
}, who: 'the buyer' | 'you'): Row[] {
    const vested = (BigInt(t.assetAmount) * BigInt(t.vestingBps)) / 10000n;
    if (vested === 0n)
        return [];
    return [
        { k: `Into vesting for ${who}`, v: amountOf(vested, asset), key: true },
        { k: 'Unlocks', v: vestingWords(t).name },
        { k: 'Transfer', v: t.vestingTransferable ? 'Can be transferred' : 'Cannot be transferred' },
    ];
}
function whoRow(t: DealV2Terms, list: Address[] | null): Row {
    if (t.buyerMode === BUYER_MODE.oneWallet)
        return { k: 'Who can buy', v: `One wallet, ${short(t.buyer)}` };
    if (t.buyerMode === BUYER_MODE.whitelist)
        return { k: 'Who can buy', v: `Whitelist, ${list && list.length === 1 ? '1 wallet' : `${list?.length ?? 0} wallets`}` };
    return { k: 'Who can buy', v: 'Anyone with the link' };
}
const feeLabel = (bps: number) => `Protocol fee (${(bps / 100).toFixed(2)}%)`;
export const LEFT_SHOWN = 50;
const HIDDEN = /[\x00-\x1f\x7f-\x9f\u{ad}\u{61c}\u{180e}\u{200b}-\u{200f}\u{2028}-\u{202e}\u{2060}-\u{206f}\u{feff}\u{fff9}-\u{fffb}\u{e0000}-\u{e007f}]/gu;
export function plainLine(text: string): string {
    const t = String(text).replace(HIDDEN, '�');
    const chars = [...t];
    return chars.length > 80 ? `${chars.slice(0, 79).join('')}…` : t;
}
function planList(wallets: Address[], root: Hex, from: PlanList['from'], file?: {
    id: string;
    invalid: ListLine[];
    duplicates: number;
} | null): PlanList {
    const lines: ListLine[] = [];
    for (const l of file?.invalid ?? []) {
        const last = lines[lines.length - 1];
        if (last && last.line === l.line)
            last.text += ` ${l.text}`;
        else
            lines.push({ line: l.line, text: l.text });
    }
    return {
        from,
        ...(file ? { file: file.id } : {}),
        wallets: [...wallets],
        root,
        left: lines.slice(0, LEFT_SHOWN).map((l) => ({ line: l.line, text: plainLine(l.text) })),
        leftMore: Math.max(0, lines.length - LEFT_SHOWN),
        duplicates: file?.duplicates ?? 0,
    };
}
function listChecks(add: (id: string, ok: boolean, text: string) => void, list: Address[], root: Hex, own: [
    Address,
    string
][], fromFile: boolean) {
    const n = list.length;
    const rootOk = n > 0 && whitelistTree(list).root === root;
    add('list-root', rootOk, rootOk ? `The whitelist’s root is built from its ${n === 1 ? '1 wallet' : `${n} wallets`}.` : 'The whitelist does not match the root of these terms. Draft it again.');
    const named = own.find(([a]) => list.some((w) => w.toLowerCase() === a.toLowerCase()));
    if (named)
        add('list-wallets', false, `The list holds ${named[1]}, which is not a wallet. ${fromFile ? 'Take it out and attach the list again.' : 'Take it out of the list.'}`);
}
export async function checkPlan(plan: AgentPlan, reader: ChainReader): Promise<PlanCheck> {
    if (plan.kind === 'route') {
        const name = plan.route === '/vestings' ? 'My vestings' : plan.utility ? UTILITY_WORDS[plan.utility].name : plan.route;
        return { ok: true, at: plan.createdAt, checks: [{ id: 'nothing-to-sign', ok: true, text: `Nothing is signed here. It opens ${name}.` }], receipt: [], limits: [] };
    }
    try {
        return plan.kind === 'deal' ? await checkDeal(plan, reader) : await checkLink(plan, reader);
    }
    catch {
        return { ok: false, at: 0, checks: [{ id: 'network', ok: false, text: NO_ANSWER }], receipt: [], limits: [] };
    }
}
async function checkDeal(plan: DealPlan, r: ChainReader): Promise<PlanCheck> {
    const t = plan.terms;
    const checks: Check[] = [];
    const add = (id: string, ok: boolean, text: string) => checks.push({ id, ok, text });
    const block = await r.getBlock();
    const at = Number(block.timestamp);
    const seller = t.seller as Address;
    const sym = plan.asset.symbol;
    const code = await r.getCode({ address: plan.contract });
    if (!code || code === '0x') {
        add('contract', false, 'The Flash Deals contract is not on this network.');
        return { ok: false, at, checks, receipt: [], limits: [] };
    }
    add('contract', true, `Flash Deals ${plan.dealsVersion === 3 ? 'v3' : 'v2'} is on ${CHAIN_NAME[plan.chainId]}.`);
    const [asset, pay, f, balance, allowance, digestUsed] = await Promise.all([
        tokenFacts(r, plan.asset.address),
        tokenFacts(r, plan.pay.address),
        dealFacts(r, plan.dealsVersion, plan.contract, t),
        maybe(r.readContract({ address: plan.asset.address, abi: erc20Abi, functionName: 'balanceOf', args: [seller] })),
        maybe(r.readContract({ address: plan.asset.address, abi: erc20Abi, functionName: 'allowance', args: [seller, plan.contract] })),
        r.readContract({ address: plan.contract, abi: flasetDealsV2Abi, functionName: 'consumed', args: [sellerDigest(plan.dealsVersion, plan.chainId, plan.contract, t)] }),
    ]);
    add('paused', !f.paused, f.paused ? 'Flash Deals are paused right now. Nothing can settle until they resume.' : 'Flash Deals are not paused.');
    if (!asset.code)
        add('asset-code', false, `${sym} has no contract at ${short(plan.asset.address)} on this network.`);
    else if (asset.decimals === null)
        add('asset-code', false, `The contract at ${short(plan.asset.address)} does not answer as a token.`);
    else {
        add('asset-code', true, `${sym} is a token contract on this network.`);
        add('asset-decimals', asset.decimals === plan.asset.decimals, asset.decimals === plan.asset.decimals ? `${sym} has ${asset.decimals} decimals, as picked.` : `${sym} has ${asset.decimals} decimals on chain, not ${plan.asset.decimals}. Pick it again.`);
        if (asset.symbol !== null && asset.symbol !== sym)
            add('asset-symbol', false, `The token calls itself ${asset.symbol.slice(0, 16)}, not ${sym}. Pick it again.`);
    }
    if (f.assetBlocked)
        add('asset-allowed', false, `${sym} is blocked for Flash Deals.`);
    else
        add('asset-allowed', f.assetOk, f.assetOk ? `${sym} may be sold in a Flash Deal.` : `${sym} is not allowed in a Flash Deal on this contract.`);
    const payOk = pay.code && pay.decimals === plan.pay.decimals && f.payOk;
    add('pay-allowed', payOk, payOk ? `${plan.pay.symbol} may be the price.` : `${plan.pay.symbol} cannot be the price on this contract.`);
    if (f.assetCap !== null && f.payCap !== null) {
        const within = BigInt(t.assetAmount) <= f.assetCap && BigInt(t.payAmount) <= f.payCap;
        add('caps', within, within ? 'Both amounts are within the limit per deal.' : 'This deal is above the limit per deal for its tokens, so it cannot settle.');
    }
    const enough = balance !== null && balance >= BigInt(t.assetAmount);
    add('balance', enough, enough ? `Your wallet holds the ${sym} you sell.` : balance === null ? `This wallet’s ${sym} balance could not be read.` : `This wallet has ${amountOf(balance, plan.asset)}; this deal needs ${amountOf(t.assetAmount, plan.asset)}.`);
    const approved = allowance !== null && allowance >= BigInt(t.assetAmount);
    add('approval', true, approved ? `Flash Deals may already move the ${sym} you sell.` : `On the next screen you approve exactly ${amountOf(t.assetAmount, plan.asset)} for Flash Deals.`);
    const approveData = encodeFunctionData({ abi: erc20Abi, functionName: 'approve', args: [plan.contract, BigInt(t.assetAmount)] });
    const approveOk = asset.code && (await callsThrough(r, seller, plan.asset.address, approveData));
    add('approve-call', approveOk, approveOk ? 'The approval goes through (checked with eth_call).' : `${sym} refuses that approval, so the deal cannot be shared.`);
    add('fee', f.fee <= BigInt(t.maxFee), f.fee <= BigInt(t.maxFee) ? `The protocol fee is ${(f.feeBps / 100).toFixed(2)}%, as this draft signs it.` : 'The protocol fee is not what this draft signs. Draft it again.');
    const feeTo = f.feeTo.toLowerCase();
    const feeBuyer = (t.buyerMode === BUYER_MODE.oneWallet && t.buyer.toLowerCase() === feeTo) || (plan.whitelist ?? []).some((a) => a.toLowerCase() === feeTo);
    if (feeBuyer && plan.fromFile)
        add('buyer', false, 'Flaset’s fee address is on the list, and it cannot buy in a deal. Take it out and attach the list again.');
    else if (feeBuyer)
        add('buyer', false, 'Flaset’s fee address cannot buy in a deal. Enter another wallet.');
    if (t.buyerMode === BUYER_MODE.whitelist) {
        const own: [
            Address,
            string
        ][] = [[plan.asset.address, `the ${sym} token contract`], [plan.pay.address, `the ${plan.pay.symbol} token contract`], [plan.contract, 'the Flash Deals contract']];
        listChecks(add, plan.whitelist ?? [], t.buyersRoot as Hex, own, !!plan.fromFile);
    }
    const live = t.deadline >= at;
    add('deadline', live, !live ? 'This deal is past its deadline.' : t.deadline >= NO_DEADLINE ? 'No expiry: the link stays open until the deal settles or you cancel it.' : `The link stays open until ${until(t.deadline)}.`);
    if (digestUsed)
        add('open', false, 'This deal was already settled or cancelled.');
    const fee = f.fee <= BigInt(t.maxFee) ? f.fee : BigInt(t.maxFee);
    const vested = (BigInt(t.assetAmount) * BigInt(t.vestingBps)) / 10000n;
    const receipt: Row[] = [
        { k: 'You sell', v: amountOf(t.assetAmount, plan.asset), key: true },
        { k: `${sym} contract`, v: `${short(plan.asset.address)} (${plan.asset.source === 'pasted' ? 'pasted' : 'picked'} by you)`, key: true },
        { k: 'Price', v: amountOf(t.payAmount, plan.pay), key: true },
        whoRow(t, plan.whitelist),
        { k: 'You receive', v: amountOf(BigInt(t.payAmount) - fee, plan.pay), key: true },
        { k: feeLabel(f.feeBps), v: amountOf(fee, plan.pay) },
        { k: 'Buyer receives now', v: amountOf(BigInt(t.assetAmount) - vested, plan.asset) },
        ...vestingRows(t, plan.asset, 'the buyer'),
        { k: 'Valid until', v: until(t.deadline) },
        { k: 'Flash Deals contract', v: short(plan.contract) },
        { k: 'Network', v: CHAIN_NAME[plan.chainId] },
    ];
    const limits: Limit[] = [
        { k: 'Price, exactly', v: amountOf(t.payAmount, plan.pay) },
        { k: 'Fee', v: amountOf(t.maxFee, plan.pay) },
        { k: 'Approval, exactly', v: amountOf(t.assetAmount, plan.asset) },
        { k: 'Valid until', v: until(t.deadline) },
    ];
    const list = t.buyerMode === BUYER_MODE.whitelist && plan.whitelist ? planList(plan.whitelist, t.buyersRoot as Hex, plan.fromFile ? 'file' : 'field', plan.fromFile) : null;
    return { ok: checks.every((c) => c.ok), at, checks, receipt, limits, ...(list ? { list } : {}) };
}
async function checkLink(plan: ReadDealPlan, r: ChainReader): Promise<PlanCheck> {
    const t = plan.terms;
    const checks: Check[] = [];
    const add = (id: string, ok: boolean, text: string) => checks.push({ id, ok, text });
    const block = await r.getBlock();
    const at = Number(block.timestamp);
    const seller = t.seller as Address, assetAddr = t.asset as Address, payAddr = t.payToken as Address;
    const taker = plan.taker;
    const code = await r.getCode({ address: plan.contract });
    if (!code || code === '0x') {
        add('contract', false, 'The Flash Deals contract is not on this network.');
        return { ok: false, at, checks, receipt: [], limits: [] };
    }
    add('contract', true, `Flash Deals ${plan.dealsVersion === 3 ? 'v3' : 'v2'} is on ${CHAIN_NAME[plan.chainId]}.`);
    const digest = sellerDigest(plan.dealsVersion, plan.chainId, plan.contract, t);
    const [asset, pay, f, consumed, sellerBal, sellerAllow, takerBal, takerAllow] = await Promise.all([
        tokenFacts(r, assetAddr),
        tokenFacts(r, payAddr),
        dealFacts(r, plan.dealsVersion, plan.contract, t),
        r.readContract({ address: plan.contract, abi: flasetDealsV2Abi, functionName: 'consumed', args: [digest] }),
        maybe(r.readContract({ address: assetAddr, abi: erc20Abi, functionName: 'balanceOf', args: [seller] })),
        maybe(r.readContract({ address: assetAddr, abi: erc20Abi, functionName: 'allowance', args: [seller, plan.contract] })),
        taker ? maybe(r.readContract({ address: payAddr, abi: erc20Abi, functionName: 'balanceOf', args: [taker] })) : Promise.resolve(null),
        taker ? maybe(r.readContract({ address: payAddr, abi: erc20Abi, functionName: 'allowance', args: [taker, plan.contract] })) : Promise.resolve(null),
    ]);
    const A = { decimals: asset.decimals ?? 18, symbol: asset.symbol ?? 'tokens' };
    const P = { decimals: pay.decimals ?? 6, symbol: pay.symbol ?? '' };
    const offer = t.buyerMode === BUYER_MODE.oneWallet ? t : { ...t, buyer: '0x0000000000000000000000000000000000000000' };
    let sigOk = false;
    try {
        sigOk = (await recoverTypedDataAddress({ ...dealTypedData(plan.dealsVersion, plan.chainId, plan.contract, offer), signature: plan.sellerSig })).toLowerCase() === seller.toLowerCase();
    }
    catch {
        sigOk = false;
    }
    if (!sigOk) {
        const sellerCode = await maybe(r.getCode({ address: seller }));
        if (sellerCode && sellerCode !== '0x') {
            const magic = await maybe(r.readContract({ address: seller, abi: eip1271Abi, functionName: 'isValidSignature', args: [digest, plan.sellerSig] }));
            sigOk = magic === EIP1271_MAGIC;
        }
    }
    add('signature', sigOk, sigOk ? 'The seller signed exactly these terms.' : 'The seller’s signature does not match these terms. Ask the seller for a new link.');
    add('open', !consumed, consumed ? 'This deal was already settled or cancelled.' : 'This deal is still open.');
    add('paused', !f.paused, f.paused ? 'Flash Deals are paused right now. Nothing can settle until they resume.' : 'Flash Deals are not paused.');
    const live = t.deadline >= at;
    add('deadline', live, live ? (t.deadline >= NO_DEADLINE ? 'No expiry: it stays open until it settles or the seller cancels it.' : `Open until ${until(t.deadline)}.`) : 'This deal is past its deadline.');
    if (!asset.code || asset.decimals === null)
        add('asset-code', false, `The token in this deal has no token contract at ${short(assetAddr)} on this network.`);
    else
        add('asset-code', true, `${A.symbol} is a token contract on this network.`);
    if (f.assetBlocked)
        add('asset-allowed', false, `${A.symbol} is blocked for Flash Deals.`);
    else
        add('asset-allowed', f.assetOk, f.assetOk ? `${A.symbol} may be sold in a Flash Deal.` : `${A.symbol} is not allowed in a Flash Deal on this contract.`);
    add('pay-allowed', pay.code && f.payOk, pay.code && f.payOk ? `${P.symbol} may be the price.` : 'The price token is not allowed in a Flash Deal.');
    if (f.assetCap !== null && f.payCap !== null) {
        const within = BigInt(t.assetAmount) <= f.assetCap && BigInt(t.payAmount) <= f.payCap;
        add('caps', within, within ? 'Both amounts are within the limit per deal.' : 'This deal is above the limit per deal for its tokens, so it cannot settle.');
    }
    add('fee', f.fee <= BigInt(t.maxFee), f.fee <= BigInt(t.maxFee) ? 'The protocol fee is within what the seller signed.' : 'The protocol fee changed after the seller signed. Ask for a new link.');
    const canDeliver = sellerBal !== null && sellerAllow !== null && sellerBal >= BigInt(t.assetAmount) && sellerAllow >= BigInt(t.assetAmount);
    add('seller-ready', canDeliver, canDeliver ? 'The seller holds and has approved what they sell.' : 'The seller has not approved or does not hold what they sell, so it cannot settle yet.');
    if (taker) {
        const isSeller = taker.toLowerCase() === seller.toLowerCase();
        const isFee = taker.toLowerCase() === f.feeTo.toLowerCase();
        const listed = t.buyerMode === BUYER_MODE.anyone || (t.buyerMode === BUYER_MODE.oneWallet ? t.buyer.toLowerCase() === taker.toLowerCase() : (plan.whitelist ?? []).some((a) => a.toLowerCase() === taker.toLowerCase()));
        const may = listed && !isSeller && !isFee;
        add('taker', may, may ? 'Your wallet may take this deal.' : isSeller ? 'This is the seller’s own wallet.' : isFee ? 'Flaset’s fee address cannot buy in a deal.' : t.buyerMode === BUYER_MODE.oneWallet ? 'This deal is for another wallet.' : 'Your wallet is not on this deal’s whitelist.');
        const canPay = takerBal !== null && takerBal >= BigInt(t.payAmount);
        add('taker-balance', canPay, canPay ? `Your wallet holds the ${P.symbol} it pays.` : `This wallet has ${takerBal === null ? 'no readable balance' : amountOf(takerBal, P)}; this deal needs ${amountOf(t.payAmount, P)}.`);
        const approved = takerAllow !== null && takerAllow >= BigInt(t.payAmount);
        add('approval', true, approved ? `Flash Deals may already move the ${P.symbol} you pay.` : `On the deal’s page you approve exactly ${amountOf(t.payAmount, P)} for Flash Deals.`);
        if (plan.takerSig) {
            const mine = takerTerms(t, taker);
            const proof = t.buyerMode === BUYER_MODE.whitelist && plan.whitelist ? (whitelistTree(plan.whitelist).proof(taker) ?? []) : [];
            const data = encodeFunctionData({ abi: flasetDealsV2Abi, functionName: 'settle', args: [dealV2Message(mine), plan.sellerSig, plan.takerSig, proof] });
            const through = await callsThrough(r, taker, plan.contract, data);
            add('settle-call', through, through ? 'The settlement goes through (checked with eth_call).' : 'The settlement would fail now, so nothing will be sent.');
        }
        else if (pay.code) {
            const data = encodeFunctionData({ abi: erc20Abi, functionName: 'approve', args: [plan.contract, BigInt(t.payAmount)] });
            const through = await callsThrough(r, taker, payAddr, data);
            add('approve-call', through, through ? 'The approval goes through (checked with eth_call).' : `${P.symbol} refuses that approval.`);
        }
    }
    const vested = (BigInt(t.assetAmount) * BigInt(t.vestingBps)) / 10000n;
    const receipt: Row[] = [
        { k: 'You pay', v: amountOf(t.payAmount, P), key: true },
        { k: 'You receive now', v: amountOf(BigInt(t.assetAmount) - vested, A), key: true },
        { k: `${A.symbol} contract`, v: `${short(assetAddr)} (in the seller’s link)`, key: true },
        ...vestingRows(t, A, 'you'),
        { k: 'Seller', v: short(seller) },
        whoRow(t, plan.whitelist),
        { k: feeLabel(f.feeBps), v: 'paid from the seller’s side' },
        { k: 'Valid until', v: until(t.deadline) },
        { k: 'Flash Deals contract', v: short(plan.contract) },
        { k: 'Network', v: CHAIN_NAME[plan.chainId] },
    ];
    const limits: Limit[] = [
        { k: 'You pay, exactly', v: amountOf(t.payAmount, P) },
        { k: 'Approval, exactly', v: amountOf(t.payAmount, P) },
        { k: 'Valid until', v: until(t.deadline) },
    ];
    const list = t.buyerMode === BUYER_MODE.whitelist && plan.whitelist ? planList(plan.whitelist, t.buyersRoot as Hex, 'link') : null;
    return { ok: checks.every((c) => c.ok), at, checks, receipt, limits, ...(list ? { list } : {}) };
}
