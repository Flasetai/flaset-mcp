// From the Flaset monorepo (the Flaset app, lib/sablier), as the app and Flash Agent use it.
import { parseEventLogs, type Address, type Hash, type PublicClient, type TransactionReceipt } from 'viem';
import { flasetDealsV2Abi, sablierLockupAbi } from '../sdk/index.ts';
import { tokenLabel } from './chain';
import { backwards, inWindow, keep, kept, windowOf } from './vestings';
import { SHAPE_ID, type Stream, type StreamKind, type StreamNow, type Tranche } from './sablier-core';
export * from './sablier-core';
export interface StreamHoldings {
    list: StreamNow[];
    now: number;
}
export interface StreamSource {
    client: PublicClient;
    chainId: number;
    dealsV2?: Address | null;
    dealsV3?: Address | null;
    lockup: Address;
    known: {
        address: Address;
        symbol: string;
        decimals: number;
    }[];
}
const same = (a: string | null | undefined, b: string | null | undefined) => !!a && !!b && a.toLowerCase() === b.toLowerCase();
const ZERO = '0x0000000000000000000000000000000000000000';
interface Settled {
    id: bigint;
    seller: Address;
    buyer: Address;
    tx: Hash;
    block: bigint;
}
export const dealsOf = (src: Pick<StreamSource, 'dealsV2' | 'dealsV3'>): Address[] => [src.dealsV2, src.dealsV3].filter((d): d is Address => !!d);
const ours = (src: StreamSource, a: string) => dealsOf(src).some((d) => same(a, d));
const perContract = async <T>(src: StreamSource, read: (address: Address) => Promise<T[]>): Promise<T[]> => (await Promise.all(dealsOf(src).map(read))).flat();
const settledIn = (src: StreamSource) => (from: bigint, to: bigint): Promise<Settled[]> => perContract(src, (address) => inWindow(async (f, t) => {
    const logs = await src.client.getContractEvents({ address, abi: flasetDealsV2Abi, eventName: 'DealSettled', fromBlock: f, toBlock: t, strict: true });
    return logs.filter((l) => same(l.address, address) && l.args.vestedAmount > 0n && l.args.streamId > 0n)
        .map((l) => ({ id: l.args.streamId, seller: l.args.seller, buyer: l.args.buyer, tx: l.transactionHash, block: l.blockNumber }));
}, from, to));
const movedTo = (src: StreamSource, who: Address) => (from: bigint, to: bigint): Promise<bigint[]> => inWindow(async (f, t) => {
    const logs = await src.client.getContractEvents({ address: src.lockup, abi: sablierLockupAbi, eventName: 'Transfer', args: { to: who }, fromBlock: f, toBlock: t, strict: true });
    return logs.filter((l) => same(l.address, src.lockup)).map((l) => l.args.tokenId);
}, from, to);
const bornIn = (src: StreamSource) => (from: bigint, to: bigint) => perContract(src, (address) => inWindow(async (f, t) => {
    const logs = await src.client.getContractEvents({ address, abi: flasetDealsV2Abi, eventName: 'OwnershipTransferred', args: { previousOwner: ZERO }, fromBlock: f, toBlock: t, strict: true });
    return logs.filter((l) => same(l.address, address));
}, from, to));
const allBorn = (src: StreamSource, seen: Set<string>) => dealsOf(src).every((d) => seen.has(d.toLowerCase()));
const keyOf = (src: StreamSource, what: string) => `flaset:streams:${src.chainId}:${dealsOf(src).join('+')}:${what}`.toLowerCase();
const call = (src: StreamSource, functionName: string, id: bigint) => ({ address: src.lockup, abi: sablierLockupAbi, functionName, args: [id] } as const);
async function many(client: PublicClient, calls: readonly {
    address: Address;
    abi: unknown;
    functionName: string;
    args: readonly unknown[];
}[]): Promise<unknown[]> {
    if (calls.length === 0)
        return [];
    return client.chain?.contracts?.multicall3
        ? client.multicall({ contracts: calls as never, allowFailure: false, batchSize: 24576 })
        : Promise.all(calls.map((c) => client.readContract(c as never)));
}
async function describe(src: StreamSource, items: {
    id: bigint;
    seller: Address | null;
    buyer: Address | null;
    tx: Hash | null;
}[]): Promise<Stream[]> {
    if (items.length === 0)
        return [];
    const FIXED = ['getUnderlyingToken', 'getDepositedAmount', 'getStartTime', 'getEndTime', 'getLockupModel', 'getSender', 'isCancelable', 'isTransferable'] as const;
    const base = await many(src.client, items.flatMap((x) => FIXED.map((f) => call(src, f, x.id))));
    const row = (i: number) => base.slice(i * FIXED.length, (i + 1) * FIXED.length);
    const models = items.map((_, i) => Number(row(i)[4]));
    const shapeCalls = items.flatMap((x, i) => models[i] === 0
        ? [call(src, 'getCliffTime', x.id), call(src, 'getUnlockAmounts', x.id), call(src, 'getGranularity', x.id)]
        : models[i] === 2 ? [call(src, 'getTranches', x.id)] : []);
    const shapes = await many(src.client, shapeCalls);
    const known = new Map(src.known.map((t) => [t.address.toLowerCase(), t]));
    const tokens = [...new Set(items.map((_, i) => String(row(i)[0]).toLowerCase()))];
    const labels = new Map(await Promise.all(tokens.map(async (t) => [t, known.get(t) ?? (await tokenLabel(src.client, t as Address))] as const)));
    const signed = await Promise.all(items.map(async (x) => {
        if (!x.tx)
            return null;
        const r = await src.client.getTransactionReceipt({ hash: x.tx }).catch(() => null);
        const made = r && parseEventLogs({ abi: sablierLockupAbi, logs: r.logs.filter((l) => same(l.address, src.lockup)), eventName: ['CreateLockupLinearStream', 'CreateLockupTranchedStream'] }).find((l) => l.args.streamId === x.id);
        return made ? SHAPE_ID[made.args.commonParams.shape] ?? null : null;
    }));
    let at = 0;
    return items.map((x, i) => {
        const [token, deposited, start, end, model, sender, cancelable, transferable] = row(i) as [
            Address,
            bigint,
            number,
            number,
            number,
            Address,
            boolean,
            boolean
        ];
        const label = labels.get(token.toLowerCase())!;
        let cliff = 0, startUnlock = 0n, cliffUnlock = 0n, granularity = 1;
        let tranches: Tranche[] = [];
        if (Number(model) === 0) {
            const [c, u, g] = shapes.slice(at, (at += 3)) as [
                number,
                {
                    start: bigint;
                    cliff: bigint;
                },
                number
            ];
            cliff = Number(c);
            startUnlock = u.start;
            cliffUnlock = u.cliff;
            granularity = Math.max(1, Number(g));
        }
        else if (Number(model) === 2) {
            tranches = (shapes[at++] as {
                amount: bigint;
                timestamp: number;
            }[]).map((t) => ({ amount: t.amount, timestamp: Number(t.timestamp) }));
        }
        const kind: StreamKind = signed[i] ?? (Number(model) === 2
            ? (tranches.length === 1 ? 'after' : 'monthly')
            : cliff > 0 ? 'cliff' : granularity > 1 ? 'steps' : 'linear');
        return {
            ...x, lockup: src.lockup, token, symbol: label.symbol, decimals: label.decimals, deposited, start: Number(start), end: Number(end), kind,
            cliff, startUnlock, cliffUnlock, granularity, tranches, sender, cancelable, transferable,
        };
    });
}
export async function streamHoldings(src: StreamSource, list: Stream[]): Promise<StreamHoldings> {
    const NOW = ['getRecipient', 'getWithdrawnAmount', 'withdrawableAmountOf', 'streamedAmountOf', 'statusOf', 'calculateMinFeeWei'] as const;
    const calls = list.flatMap((s) => NOW.map((f) => call(src, f, s.id)));
    const [block, out] = await Promise.all([
        src.client.getBlock(),
        calls.length === 0 ? Promise.resolve([])
            : src.client.chain?.contracts?.multicall3
                ? (src.client.multicall({ contracts: calls as never, allowFailure: true, batchSize: 24576 }) as Promise<{
                    status: string;
                    result?: unknown;
                }[]>).then((r) => r.map((x) => (x.status === 'success' ? x.result : undefined)))
                : Promise.all(calls.map((c) => src.client.readContract(c as never).catch(() => undefined))),
    ]);
    return {
        now: Number(block.timestamp),
        list: list.map((s, i) => {
            const [recipient, withdrawn, withdrawable, streamed, status, feeWei] = (out as unknown[]).slice(i * NOW.length, (i + 1) * NOW.length) as [
                Address | undefined,
                bigint | undefined,
                bigint | undefined,
                bigint | undefined,
                number | undefined,
                bigint | undefined
            ];
            if (recipient === undefined)
                return { ...s, recipient: null, withdrawn: withdrawn ?? s.deposited, withdrawable: 0n, streamed: s.deposited, status: Number(status ?? 4), feeWei: 0n };
            return { ...s, recipient, withdrawn: withdrawn ?? 0n, withdrawable: withdrawable ?? 0n, streamed: streamed ?? 0n, status: Number(status ?? 0), feeWei: feeWei ?? 0n };
        }),
    };
}
interface KeptList {
    to: bigint;
    deals: Settled[];
    moved: string[];
    list: Stream[];
}
export async function readStreams(src: StreamSource, who: Address): Promise<StreamHoldings & {
    incoming: bigint[];
    outgoing: bigint[];
}> {
    const key = keyOf(src, `wallet:${who}`);
    const had = kept<KeptList>(key);
    const latest = await src.client.getBlockNumber();
    const deals: Settled[] = [...(had?.deals ?? [])];
    const moved = new Set<string>(had?.moved ?? []);
    const deal = settledIn(src), mine = movedTo(src, who);
    const take = (got: [
        Settled[],
        bigint[]
    ][]) => { for (const [d, m] of got) {
        deals.push(...d.filter((x) => !deals.some((y) => y.id === x.id)));
        m.forEach((id) => moved.add(id.toString()));
    } };
    if (had) {
        const win = windowOf(src.chainId);
        for (let from = had.to + 1n; from <= latest; from += win) {
            const to = from + win - 1n < latest ? from + win - 1n : latest;
            take([await Promise.all([deal(from, to), mine(from, to)])]);
        }
    }
    else {
        const born = bornIn(src);
        const seen = new Set<string>();
        for (const spans of backwards(latest, windowOf(src.chainId))) {
            const got = await Promise.all(spans.map(([f, t]) => Promise.all([deal(f, t), mine(f, t), born(f, t)])));
            take(got.map(([d, m]) => [d, m]));
            got.forEach(([, , b]) => b.forEach((l) => seen.add(l.address.toLowerCase())));
            if (allBorn(src, seen))
                break;
        }
    }
    const byId = new Map(deals.map((d) => [d.id.toString(), d]));
    const ids = [...new Set([...moved].filter((id) => byId.has(id)).concat(deals.filter((d) => same(d.buyer, who) || same(d.seller, who)).map((d) => d.id.toString())))];
    const fresh = ids.filter((id) => !had?.list.some((s) => s.id.toString() === id));
    const list = [...(had?.list ?? []), ...(await describe(src, fresh.map((id) => ({ id: BigInt(id), seller: byId.get(id)!.seller, buyer: byId.get(id)!.buyer, tx: byId.get(id)!.tx }))))]
        .filter((s) => byId.has(s.id.toString()));
    keep(key, { to: latest, deals, moved: [...moved], list });
    const h = await streamHoldings(src, list);
    const incoming = h.list.filter((s) => (s.recipient ? same(s.recipient, who) : same(s.buyer, who))).map((s) => s.id);
    const outgoing = h.list.filter((s) => same(s.seller, who)).map((s) => s.id);
    return { ...h, incoming, outgoing };
}
export async function readStream(src: StreamSource, id: bigint): Promise<{
    s: StreamNow;
    now: number;
} | null> {
    const next = await src.client.readContract({ address: src.lockup, abi: sablierLockupAbi, functionName: 'nextStreamId' });
    if (id <= 0n || id >= next)
        return null;
    const sender = await src.client.readContract({ address: src.lockup, abi: sablierLockupAbi, functionName: 'getSender', args: [id] });
    if (!ours(src, sender))
        return null;
    const key = keyOf(src, `id:${id}`);
    let origin = kept<{
        seller: Address | null;
        buyer: Address | null;
        tx: Hash | null;
    }>(key);
    if (!origin) {
        origin = { seller: null, buyer: null, tx: null };
        const born = bornIn(src);
        const seen = new Set<string>();
        for (const spans of backwards(await src.client.getBlockNumber(), windowOf(src.chainId))) {
            const got = await Promise.all(spans.map(([f, t]) => Promise.all([
                inWindow(async (a, b) => (await src.client.getContractEvents({ address: sender, abi: flasetDealsV2Abi, eventName: 'DealSettled', fromBlock: a, toBlock: b, strict: true }))
                    .filter((l) => ours(src, l.address) && same(l.address, sender) && l.args.streamId === id), f, t),
                born(f, t),
            ])));
            const hit = got.flatMap(([d]) => d)[0];
            if (hit) {
                origin = { seller: hit.args.seller, buyer: hit.args.buyer, tx: hit.transactionHash };
                break;
            }
            got.forEach(([, b]) => b.forEach((l) => seen.add(l.address.toLowerCase())));
            if (allBorn(src, seen))
                break;
        }
        if (!origin.tx)
            return null;
        keep(key, origin);
    }
    const [s] = await describe(src, [{ id, ...origin }]);
    const h = await streamHoldings(src, [s]);
    return { s: h.list[0], now: h.now };
}
export async function streamOf(src: StreamSource, id: bigint, origin: {
    seller: Address;
    buyer: Address;
    tx: Hash;
}): Promise<{
    s: StreamNow;
    now: number;
}> {
    const [s] = await describe(src, [{ id, ...origin }]);
    const h = await streamHoldings(src, [s]);
    return { s: h.list[0], now: h.now };
}
export function streamOfReceipt(receipt: TransactionReceipt, deals: Address | null | readonly (Address | null | undefined)[], lockup: Address | null): {
    id: bigint;
    shape: string;
    settled: {
        seller: Address;
        buyer: Address;
        vestedAmount: bigint;
    };
} | null {
    const mine = (Array.isArray(deals) ? deals : [deals]).filter((d): d is Address => !!d);
    if (mine.length === 0 || !lockup)
        return null;
    const deal = parseEventLogs({ abi: flasetDealsV2Abi, logs: receipt.logs.filter((l) => mine.some((d) => same(l.address, d))), eventName: 'DealSettled' })[0];
    if (!deal || deal.args.vestedAmount === 0n || deal.args.streamId === 0n)
        return null;
    const made = parseEventLogs({ abi: sablierLockupAbi, logs: receipt.logs.filter((l) => same(l.address, lockup)), eventName: ['CreateLockupLinearStream', 'CreateLockupTranchedStream'] })
        .find((l) => l.args.streamId === deal.args.streamId && same(l.args.commonParams.sender, deal.address) && same(l.args.commonParams.recipient, deal.args.buyer));
    if (!made)
        return null;
    return { id: deal.args.streamId, shape: made.args.commonParams.shape, settled: { seller: deal.args.seller, buyer: deal.args.buyer, vestedAmount: deal.args.vestedAmount } };
}
