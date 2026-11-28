// From the Flaset monorepo (@flaset/sdk, receipts), as the app and Flash Agent use it.
import { parseEventLogs, type Address, type Hex, type TransactionReceipt } from 'viem';
import type { Receipt } from '../core/index.ts';
import { flasetBuilderAbi, flasetCheckoutAbi, flasetCreditAbi, flasetDealsAbi } from './abi.ts';
import { flasetDealsV2Abi } from './abi-v2.ts';
export interface FlasetAddresses {
    deals?: Address;
    dealsV2?: Address;
    dealsV3?: Address;
    checkout?: Address;
    credit?: Address;
    builder?: Address;
    creditLoanToken?: Address;
}
const ENVIRONMENT: Record<number, Receipt['environment']> = { 4663: 'mainnet', 46630: 'testnet', 31337: 'local' };
const BUILDER_OP = ['from wallet', 'swap', 'lend', 'take back lent', 'add collateral', 'take collateral', 'borrow', 'repay'] as const;
const CREDIT_KIND = ['Refinance', 'Collateral swap', 'Leverage', 'Deleverage', 'Move supply'] as const;
export function decodeReceipt(chainId: number, receipt: TransactionReceipt, addrs: FlasetAddresses): Receipt {
    const base = {
        chainId,
        environment: ENVIRONMENT[chainId] ?? 'local',
        txHash: receipt.transactionHash,
        blockNumber: receipt.blockNumber.toString(),
        status: receipt.status === 'success' ? 'success' : 'reverted',
    } as const;
    const same = (a?: string, b?: string) => !!a && !!b && a.toLowerCase() === b.toLowerCase();
    const v2Logs = parseEventLogs({ abi: flasetDealsV2Abi, logs: receipt.logs.filter((l) => same(l.address, addrs.dealsV2) || same(l.address, addrs.dealsV3)), eventName: 'DealSettled' });
    if (v2Logs.length > 0) {
        const e = v2Logs[0].args;
        const immediate = e.assetAmount - e.vestedAmount;
        return {
            ...base,
            module: 'deals',
            digest: e.digest as Hex,
            transfers: [
                { role: 'buyer pays seller (net of fee)', token: e.payToken, amount: (e.payAmount - e.fee).toString(), to: e.seller },
                { role: 'asset delivered to buyer now', token: e.asset, amount: immediate.toString(), to: e.buyer },
                ...(e.vestedAmount > 0n
                    ? [{ role: `asset into vesting, stream #${e.streamId}`, token: e.asset, amount: e.vestedAmount.toString(), to: e.buyer }]
                    : []),
            ],
            protocolFee: { token: e.payToken, amount: e.fee.toString() },
        };
    }
    const dealLogs = parseEventLogs({ abi: flasetDealsAbi, logs: receipt.logs, eventName: 'DealSettled' }).filter((l) => same(l.address, addrs.deals));
    if (dealLogs.length > 0) {
        const e = dealLogs[0].args;
        const immediate = e.assetAmount - e.vestedAmount;
        return {
            ...base,
            module: 'deals',
            digest: e.digest as Hex,
            transfers: [
                { role: 'buyer pays seller (net of fee)', token: e.payToken, amount: (e.payAmount - e.fee).toString(), to: e.seller },
                { role: 'asset delivered to buyer now', token: e.asset, amount: immediate.toString(), to: e.buyer },
                ...(e.vestedAmount > 0n
                    ? [{ role: `asset funded into vesting #${e.vestingId}`, token: e.asset, amount: e.vestedAmount.toString() }]
                    : []),
            ],
            protocolFee: { token: e.payToken, amount: e.fee.toString() },
        };
    }
    const paid = parseEventLogs({ abi: flasetCheckoutAbi, logs: receipt.logs, eventName: 'CheckoutPaid' }).filter((l) => same(l.address, addrs.checkout));
    if (paid.length > 0) {
        const e = paid[0].args;
        const legs = parseEventLogs({ abi: flasetCheckoutAbi, logs: receipt.logs, eventName: 'LegSettled' }).filter((l) => same(l.address, addrs.checkout));
        return {
            ...base,
            module: 'checkout',
            digest: e.digest as Hex,
            transfers: [
                ...legs.map((l) => ({
                    role: l.args.adapter === '0x0000000000000000000000000000000000000000'
                        ? 'payer pays in the pay token'
                        : `payer converts via adapter ${l.args.adapter}`,
                    token: l.args.tokenIn,
                    amount: l.args.amountIn.toString(),
                })),
                { role: 'merchant receives exactly', token: e.payToken, amount: e.amount.toString(), to: e.merchant },
                ...(e.refunded > 0n ? [{ role: 'surplus refunded to payer', token: e.payToken, amount: e.refunded.toString(), to: e.payer }] : []),
            ],
            protocolFee: { token: e.payToken, amount: e.fee.toString() },
        };
    }
    const credit = parseEventLogs({ abi: flasetCreditAbi, logs: receipt.logs, eventName: 'CreditSettled' }).filter((l) => same(l.address, addrs.credit));
    if (credit.length > 0 && addrs.creditLoanToken) {
        const e = credit[0].args;
        const r = e.receipt;
        const loan = addrs.creditLoanToken;
        const kind = CREDIT_KIND[Number(e.kind)] ?? 'Credit';
        const rows: Receipt['transfers'] = [];
        if (r.flashAssets > 0n)
            rows.push({ role: `${kind}: flash loan from Morpho, returned in the same transaction`, token: loan, amount: r.flashAssets.toString() });
        if (r.repaid > 0n)
            rows.push({ role: 'debt repaid', token: loan, amount: r.repaid.toString() });
        if (r.borrowed > 0n)
            rows.push({ role: 'borrowed in the destination market', token: loan, amount: r.borrowed.toString() });
        return {
            ...base,
            module: 'credit',
            transfers: rows,
            protocolFee: { token: loan, amount: r.fee.toString() },
        };
    }
    const settled = parseEventLogs({ abi: flasetBuilderAbi, logs: receipt.logs, eventName: 'SetSettled' }).filter((l) => same(l.address, addrs.builder));
    if (settled.length > 0) {
        const e = settled[0].args;
        const steps = parseEventLogs({ abi: flasetBuilderAbi, logs: receipt.logs, eventName: 'StepDone' })
            .filter((l) => same(l.address, addrs.builder))
            .sort((a, b) => Number(a.args.index - b.args.index));
        const back = parseEventLogs({ abi: flasetBuilderAbi, logs: receipt.logs, eventName: 'Returned' }).filter((l) => same(l.address, addrs.builder));
        const zero = '0x0000000000000000000000000000000000000000';
        const rows: Receipt['transfers'] = [{ role: 'flash loan from Morpho, returned in the same transaction', token: e.flashToken, amount: e.flashAssets.toString() }];
        for (const l of steps) {
            const a = l.args;
            const name = BUILDER_OP[Number(a.op)] ?? 'block';
            if (a.tokenIn !== zero)
                rows.push({ role: `block ${Number(a.index) + 1} ${name}: in`, token: a.tokenIn, amount: a.amountIn.toString() });
            if (a.tokenOut !== zero && a.op !== 0)
                rows.push({ role: `block ${Number(a.index) + 1} ${name}: out`, token: a.tokenOut, amount: a.amountOut.toString() });
        }
        for (const l of back)
            rows.push({ role: 'sent back to the wallet', token: l.args.token, amount: l.args.amount.toString(), to: l.args.user });
        return { ...base, module: 'builder', transfers: rows, protocolFee: { token: e.flashToken, amount: e.fee.toString() } };
    }
    return { ...base, module: 'none', transfers: [] };
}
