// From the Flaset monorepo (the Flaset app, lib/vestings), as the app and Flash Agent use it.
import type { Address, Hash, PublicClient } from 'viem';
import { flasetDealsAbi, flasetVestingAbi } from '../sdk/index.ts';
import { tokenLabel } from './chain';
export interface Vesting {
    id: bigint;
    token: Address;
    symbol: string;
    decimals: number;
    total: bigint;
    start: number;
    cliff: number;
    duration: number;
    recipient: Address;
    seller: Address | null;
    funder: Address | null;
    tx: Hash | null;
}
export interface VestingNow extends Vesting {
    claimed: bigint;
    claimable: bigint;
}
export interface Holdings {
    list: VestingNow[];
    now: number;
}
export interface Source {
    client: PublicClient;
    chainId: number;
    vault: Address;
    deals: Address;
    known: {
        address: Address;
        symbol: string;
        decimals: number;
    }[];
}
export const WINDOW = 10000000n;
const WINDOWS: Record<number, bigint> = { 8453: 50000n, 56: 50000n, 1: 10000n };
export const windowOf = (chainId: number): bigint => WINDOWS[chainId] ?? WINDOW;
const AT_ONCE = 4;
const same = (a: string | null | undefined, b: string | null | undefined) => !!a && !!b && a.toLowerCase() === b.toLowerCase();
const tooWide = (e: unknown) => /query spans|block range|maximum block range|blocks? (are|is) allowed|range (is )?too (large|wide|big)|too many blocks/i.test(`${(e as {
    details?: string;
})?.details ?? ''} ${(e as Error)?.message ?? ''}`);
export async function inWindow<T>(get: (from: bigint, to: bigint) => Promise<T[]>, from: bigint, to: bigint): Promise<T[]> {
    try {
        return await get(from, to);
    }
    catch (e) {
        if (!tooWide(e) || to - from < 1000n)
            throw e;
        const mid = from + (to - from) / 2n;
        return [...(await inWindow(get, from, mid)), ...(await inWindow(get, mid + 1n, to))];
    }
}
export function* backwards(latest: bigint, window: bigint = WINDOW): Generator<[
    bigint,
    bigint
][]> {
    let to = latest;
    while (to >= 0n) {
        const spans: [
            bigint,
            bigint
        ][] = [];
        for (let i = 0; i < (to === latest ? 1 : AT_ONCE) && to >= 0n; i++) {
            const from = to >= window ? to - window + 1n : 0n;
            spans.push([from, to]);
            to = from - 1n;
        }
        yield spans;
    }
}
interface Settled {
    id: bigint;
    seller: Address;
    buyer: Address;
    tx: Hash;
    block: bigint;
}
interface Created {
    id: bigint;
    funder: Address;
    tx: Hash;
    block: bigint;
}
const settled = (src: Source, who: Address) => async (from: bigint, to: bigint): Promise<Settled[]> => {
    const get = (args: {
        seller: Address;
    } | {
        buyer: Address;
    }) => inWindow(async (f, t) => {
        const logs = await src.client.getContractEvents({ address: src.deals, abi: flasetDealsAbi, eventName: 'DealSettled', args, fromBlock: f, toBlock: t, strict: true });
        return logs.filter((l) => l.args.vestedAmount > 0n).map((l) => ({ id: l.args.vestingId, seller: l.args.seller, buyer: l.args.buyer, tx: l.transactionHash, block: l.blockNumber }));
    }, from, to);
    const [sold, bought] = await Promise.all([get({ seller: who }), get({ buyer: who })]);
    return [...sold, ...bought.filter((b) => !sold.some((s) => s.id === b.id))];
};
const createdIn = (src: Source, id: bigint) => (from: bigint, to: bigint): Promise<Created[]> => inWindow(async (f, t) => {
    const logs = await src.client.getContractEvents({ address: src.vault, abi: flasetVestingAbi, eventName: 'VestingCreated', args: { id }, fromBlock: f, toBlock: t, strict: true });
    return logs.map((l) => ({ id: l.args.id, funder: l.args.funder, tx: l.transactionHash, block: l.blockNumber }));
}, from, to);
const pack = (v: unknown) => JSON.stringify(v, (_, x) => (typeof x === 'bigint' ? { $big: x.toString() } : x));
const unpack = <T,>(text: string) => JSON.parse(text, (_, x) => (x && typeof x === 'object' && typeof x.$big === 'string' ? BigInt(x.$big) : x)) as T;
export function kept<T>(key: string): T | null {
    try {
        const raw = sessionStorage.getItem(key);
        return raw ? unpack<T>(raw) : null;
    }
    catch {
        return null;
    }
}
export function keep(key: string, value: unknown) {
    try {
        sessionStorage.setItem(key, pack(value));
    }
    catch {
    }
}
const keyOf = (src: Source, what: string) => `flaset:vestings:${src.chainId}:${src.vault}:${what}`.toLowerCase();
async function describe(src: Source, items: {
    id: bigint;
    seller: Address | null;
    funder: Address | null;
    tx: Hash | null;
}[]): Promise<Vesting[]> {
    if (items.length === 0)
        return [];
    const { client, vault } = src;
    const schedules = await Promise.all(items.map((x) => client.readContract({ address: vault, abi: flasetVestingAbi, functionName: 'schedule', args: [x.id] })));
    const known = new Map(src.known.map((t) => [t.address.toLowerCase(), t]));
    const tokens = [...new Set(schedules.map((s) => s.token.toLowerCase()))];
    const labels = new Map(await Promise.all(tokens.map(async (t) => [t, known.get(t) ?? (await tokenLabel(client, t as Address))] as const)));
    return items.map((x, i) => {
        const s = schedules[i];
        const label = labels.get(s.token.toLowerCase())!;
        return { ...x, token: s.token, symbol: label.symbol, decimals: label.decimals, total: s.total, start: Number(s.start), cliff: Number(s.cliff), duration: Number(s.duration), recipient: s.beneficiary };
    });
}
export async function holdings(src: Source, list: Vesting[]): Promise<Holdings> {
    const { client, vault } = src;
    const calls = list.flatMap((v) => [
        { address: vault, abi: flasetVestingAbi, functionName: 'schedule', args: [v.id] },
        { address: vault, abi: flasetVestingAbi, functionName: 'claimable', args: [v.id] },
    ] as const);
    const read = list.length === 0
        ? Promise.resolve([])
        : client.chain?.contracts?.multicall3
            ? client.multicall({ contracts: calls, allowFailure: false, batchSize: 24576 })
            : Promise.all(calls.map((c) => client.readContract(c as never)));
    const [block, out] = await Promise.all([client.getBlock(), read]);
    const values = out as unknown[];
    return {
        now: Number(block.timestamp),
        list: list.map((v, i) => ({ ...v, claimed: (values[2 * i] as {
                claimed: bigint;
            }).claimed, claimable: values[2 * i + 1] as bigint })),
    };
}
interface KeptList {
    to: bigint;
    list: Vesting[];
}
export async function readVestings(src: Source, who: Address): Promise<Holdings> {
    const key = keyOf(src, `wallet:${who}`);
    const had = kept<KeptList>(key);
    const { client, vault } = src;
    const latest = await client.getBlockNumber();
    const found: Settled[] = [];
    const mine = settled(src, who);
    if (had) {
        for (let from = had.to + 1n; from <= latest; from += WINDOW)
            found.push(...(await mine(from, from + WINDOW - 1n < latest ? from + WINDOW - 1n : latest)));
    }
    else if ((await client.readContract({ address: vault, abi: flasetVestingAbi, functionName: 'nextId' })) > 1n) {
        const first = createdIn(src, 1n);
        for (const spans of backwards(latest)) {
            const got = await Promise.all(spans.map(([f, t]) => Promise.all([mine(f, t), first(f, t)])));
            for (const [deals] of got)
                found.push(...deals);
            const one = got.flatMap(([, c]) => c)[0];
            if (one)
                break;
        }
    }
    const fresh = found.filter((d, i) => !had?.list.some((v) => v.id === d.id) && found.findIndex((x) => x.id === d.id) === i);
    const list = [...(had?.list ?? []), ...(await describe(src, fresh.map((d) => ({ id: d.id, seller: d.seller, funder: src.deals, tx: d.tx }))))];
    keep(key, { to: latest, list });
    return holdings(src, list);
}
export async function readOne(src: Source, id: bigint): Promise<{
    v: VestingNow;
    now: number;
} | null> {
    const { client, vault } = src;
    const s = await client.readContract({ address: vault, abi: flasetVestingAbi, functionName: 'schedule', args: [id] });
    if (/^0x0{40}$/i.test(s.beneficiary))
        return null;
    const key = keyOf(src, `id:${id}`);
    let origin = kept<{
        seller: Address | null;
        funder: Address | null;
        tx: Hash | null;
    }>(key);
    if (!origin) {
        origin = { seller: null, funder: null, tx: null };
        const find = createdIn(src, id);
        let made: Created | undefined;
        for (const spans of backwards(await client.getBlockNumber())) {
            made = (await Promise.all(spans.map(([f, t]) => find(f, t)))).flat()[0];
            if (made)
                break;
        }
        if (made) {
            origin = { seller: null, funder: made.funder, tx: made.tx };
            if (same(made.funder, src.deals)) {
                const logs = await client.getContractEvents({ address: src.deals, abi: flasetDealsAbi, eventName: 'DealSettled', fromBlock: made.block, toBlock: made.block, strict: true });
                origin.seller = logs.find((l) => l.args.vestingId === id && l.transactionHash === made!.tx)?.args.seller ?? null;
            }
            keep(key, origin);
        }
    }
    const [v] = await describe(src, [{ id, ...origin }]);
    const h = await holdings(src, [v]);
    return { v: h.list[0], now: h.now };
}
export function vestedAt(v: Vesting, t: number): bigint {
    if (v.total === 0n || t < v.start + v.cliff)
        return 0n;
    const elapsed = t - v.start;
    if (elapsed >= v.duration)
        return v.total;
    return (v.total * BigInt(elapsed)) / BigInt(v.duration);
}
export type State = 'locked' | 'unlocking' | 'unlocked' | 'claimed';
export const STATE_WORDS: Record<State, string> = { locked: 'Locked', unlocking: 'Unlocking', unlocked: 'Fully unlocked', claimed: 'Claimed' };
export function stateOf(v: VestingNow, now: number): State {
    if (v.claimed >= v.total)
        return 'claimed';
    if (now >= v.start + v.duration)
        return 'unlocked';
    if (v.claimed + v.claimable === 0n)
        return 'locked';
    return 'unlocking';
}
export function nextUnlock(v: Vesting, now: number): number {
    const first = v.start + v.cliff;
    const end = v.start + v.duration;
    return now < first ? first : now < end ? now : end;
}
export function arrange(list: VestingNow[], now: number): {
    open: VestingNow[];
    done: VestingNow[];
} {
    const rank = (v: VestingNow) => (v.claimable > 0n ? 0 : 1);
    const when = (v: VestingNow) => (v.claimable > 0n ? v.start + v.duration : nextUnlock(v, now));
    const byId = (a: VestingNow, b: VestingNow) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const done = (v: VestingNow) => v.claimed >= v.total;
    return {
        open: list.filter((v) => !done(v)).sort((a, b) => rank(a) - rank(b) || when(a) - when(b) || byId(a, b)),
        done: list.filter(done).sort((a, b) => byId(b, a)),
    };
}
export function summary(list: VestingNow[]): {
    token: Address;
    symbol: string;
    decimals: number;
    locked: bigint;
    unlocked: bigint;
    claimable: bigint;
}[] {
    const out = new Map<string, {
        token: Address;
        symbol: string;
        decimals: number;
        locked: bigint;
        unlocked: bigint;
        claimable: bigint;
    }>();
    for (const v of list) {
        const k = v.token.toLowerCase();
        const row = out.get(k) ?? { token: v.token, symbol: v.symbol, decimals: v.decimals, locked: 0n, unlocked: 0n, claimable: 0n };
        row.locked += v.total - v.claimed - v.claimable;
        row.unlocked += v.claimed + v.claimable;
        row.claimable += v.claimable;
        out.set(k, row);
    }
    return [...out.values()];
}
