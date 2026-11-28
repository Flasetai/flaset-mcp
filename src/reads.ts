import { formatUnits, type Address, type Hash, type PublicClient } from 'viem';
import { decodeReceipt } from './shared/sdk/index.ts';
import { nextUnlockOf, readStreams, streamOfReceipt, streamStateOf, streamUrl, type StreamNow } from './shared/app/sablier.ts';
import { appUrl, type ChainConfig } from './config.ts';
import type { ToolAnswer } from './deals.ts';
const amt = (raw: bigint, decimals: number) => formatUnits(raw, decimals);
const day = (ts: number | null) => (ts === null ? null : new Date(ts * 1000).toISOString().replace('.000Z', 'Z'));
function streamOut(chain: ChainConfig, s: StreamNow, now: number) {
    return {
        id: s.id.toString(),
        token: { address: s.token, symbol: s.symbol, decimals: s.decimals },
        shape: s.kind,
        state: streamStateOf(s, now),
        deposited: amt(s.deposited, s.decimals),
        unlocked: amt(s.streamed, s.decimals),
        claimed: amt(s.withdrawn, s.decimals),
        claimableNow: amt(s.withdrawable, s.decimals),
        start: day(s.start),
        end: day(s.end),
        nextUnlock: day(nextUnlockOf(s, now)),
        transferable: s.transferable,
        seller: s.seller,
        buyer: s.buyer,
        holder: s.recipient,
        settlementTx: s.tx,
        openInApp: appUrl(`/vestings?id=${s.id.toString()}`),
        viewStream: streamUrl(chain.id, s.id, undefined),
    };
}
export const VESTINGS_BUDGET_MS = 20000;
const withinBudget = <T,>(p: Promise<T>, ms: number): Promise<T> => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error('over budget')), ms))]);
export async function listVestings(chain: ChainConfig, client: PublicClient, who: Address): Promise<ToolAnswer> {
    let h: Awaited<ReturnType<typeof readStreams>>;
    try {
        h = await withinBudget(readStreams({ client, chainId: chain.id, dealsV2: chain.dealsV2, dealsV3: chain.dealsV3, lockup: chain.lockup, known: chain.listed.map(({ address, symbol, decimals }) => ({ address, symbol, decimals })) }, who), VESTINGS_BUDGET_MS);
    }
    catch {
        return {
            ok: false,
            summary: `The vestings of ${who} could not be read from here right now: the network refused the log reads they need. See them in the app with that wallet (${appUrl('/vestings')}), or run this server locally.`,
            data: { wallet: who, openInApp: appUrl('/vestings') },
        };
    }
    const byId = new Map(h.list.map((s) => [s.id.toString(), s]));
    const incoming = h.incoming.map((id) => streamOut(chain, byId.get(id.toString())!, h.now));
    const outgoing = h.outgoing.map((id) => streamOut(chain, byId.get(id.toString())!, h.now));
    const line = (v: ReturnType<typeof streamOut>) => `#${v.id}: ${v.deposited} ${v.token.symbol}, ${v.state}, ${v.claimableNow} claimable now, ends ${v.end}`;
    const summary = [
        `Vestings of ${who} on ${chain.name}, read at ${day(h.now)}:`,
        incoming.length ? `Incoming (${incoming.length}):` : 'Incoming: none.',
        ...incoming.map(line),
        outgoing.length ? `Outgoing, sold with vesting (${outgoing.length}):` : 'Outgoing: none.',
        ...outgoing.map(line),
        `Claim in the app with your wallet: ${appUrl('/vestings')}`,
    ].join('\n');
    return { ok: true, summary, data: { network: chain.name, chainId: chain.id, wallet: who, readAt: day(h.now), incoming, outgoing, openInApp: appUrl('/vestings') } };
}
export async function readReceipt(chain: ChainConfig, client: PublicClient, tx: Hash): Promise<ToolAnswer> {
    const receipt = await client.getTransactionReceipt({ hash: tx }).catch((e: unknown) => {
        if ((e as Error)?.name === 'TransactionReceiptNotFoundError')
            return null;
        throw e;
    });
    if (!receipt)
        return { ok: false, summary: `No transaction ${tx} was found on ${chain.name}.` };
    const r = decodeReceipt(chain.id, receipt, { dealsV2: chain.dealsV2, dealsV3: chain.dealsV3 });
    const stream = r.module === 'deals' ? streamOfReceipt(receipt, [chain.dealsV2, chain.dealsV3], chain.lockup) : null;
    const known = new Map(chain.listed.map((t) => [t.address.toLowerCase(), t]));
    const label = (token: string, raw: string) => {
        const t = known.get(token.toLowerCase());
        return t ? `${formatUnits(BigInt(raw), t.decimals)} ${t.symbol}` : `${raw} raw units of ${token}`;
    };
    const open = appUrl(`/receipt/${chain.id}/${tx}`);
    const summary = [
        r.module === 'deals' ? 'A Flash Deal settlement.' : r.module === 'none' ? 'This transaction is not a Flaset settlement.' : `A Flaset ${r.module} transaction.`,
        `Status: ${r.status}, block ${r.blockNumber}`,
        ...r.transfers.map((x) => `${x.role}: ${label(x.token, x.amount)}${x.to ? ` to ${x.to}` : ''}`),
        ...(r.protocolFee ? [`Protocol fee: ${label(r.protocolFee.token, r.protocolFee.amount)}`] : []),
        ...(stream ? [`Vesting stream #${stream.id} (${stream.shape}) for ${stream.settled.buyer}`] : []),
        `Receipt in the app: ${open}`,
        `On the explorer: ${chain.explorer}/tx/${tx}`,
    ].join('\n');
    return {
        ok: true,
        summary,
        data: {
            ...r,
            ...(stream ? { stream: { id: stream.id.toString(), shape: stream.shape, seller: stream.settled.seller, buyer: stream.settled.buyer, vested: stream.settled.vestedAmount.toString(), viewStream: streamUrl(chain.id, stream.id, undefined) } } : {}),
            openInApp: open,
            explorer: `${chain.explorer}/tx/${tx}`,
        },
    };
}
