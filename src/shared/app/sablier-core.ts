// From the Flaset monorepo (the Flaset app, lib/sablier-core), as the app and Flash Agent use it.
import { formatEther, type Address, type Hash } from 'viem';
const LOCKUP: Record<number, Address> = {
    4663: '0x548129a58bC230549DF7F9e33f27E77F6779ff0f',
    8453: '0xc19a09A66887017F603E5dF420ed3Cb9a5c07C0A',
    56: '0x6cd06Aaf06506bC3fF382d83023354E2B80EeD22',
    1: '0x93b37Bd5B6b278373217333Ac30D7E74c85fBDCB',
};
export const lockupOf = (chainId: number): Address | null => LOCKUP[chainId] ?? null;
export const SABLIER_ALIAS = 'LK3';
export function streamUrl(chainId: number, id: bigint, rpcOverride: string | undefined): string | null {
    if (!LOCKUP[chainId] || rpcOverride || id <= 0n)
        return null;
    return `https://app.sablier.com/vesting/stream/${SABLIER_ALIAS}-${chainId}-${id.toString()}`;
}
export const VIEW_STREAM = 'View the stream';
export function feeEthUp(wei: bigint, sig = 4): string {
    if (wei <= 0n)
        return '0';
    const unit = 10n ** BigInt(Math.max(0, wei.toString().length - sig));
    return formatEther(((wei + unit - 1n) / unit) * unit);
}
export type StreamKind = 'linear' | 'cliff' | 'steps' | 'monthly' | 'after';
export interface Tranche {
    amount: bigint;
    timestamp: number;
}
export interface Stream {
    id: bigint;
    lockup: Address;
    token: Address;
    symbol: string;
    decimals: number;
    deposited: bigint;
    start: number;
    end: number;
    kind: StreamKind;
    cliff: number;
    startUnlock: bigint;
    cliffUnlock: bigint;
    granularity: number;
    tranches: Tranche[];
    sender: Address;
    cancelable: boolean;
    transferable: boolean;
    seller: Address | null;
    buyer: Address | null;
    tx: Hash | null;
}
export interface StreamNow extends Stream {
    recipient: Address | null;
    withdrawn: bigint;
    withdrawable: bigint;
    streamed: bigint;
    status: number;
    feeWei: bigint;
}
export const SHAPE_ID: Record<string, StreamKind> = { linear: 'linear', cliff: 'cliff', linearStepper: 'steps', tranchedMonthly: 'monthly', tranchedTimelock: 'after' };
export function streamedAt(s: Stream, t: number): bigint {
    if (t < s.start)
        return 0n;
    if (t >= s.end)
        return s.deposited;
    if (s.tranches.length > 0)
        return s.tranches.filter((x) => x.timestamp <= t).reduce((sum, x) => sum + x.amount, 0n);
    if (s.cliff > 0 && t < s.cliff)
        return s.startUnlock;
    const unlocked = s.startUnlock + s.cliffUnlock;
    if (unlocked >= s.deposited)
        return s.deposited;
    const from = s.cliff > 0 ? s.cliff : s.start;
    const span = BigInt(s.end - from);
    const elapsed = BigInt(Math.floor((t - from) / s.granularity) * s.granularity);
    return unlocked + ((s.deposited - unlocked) * elapsed) / span;
}
export function nextUnlockOf(s: Stream, now: number): number | null {
    if (now >= s.end)
        return null;
    if (s.tranches.length > 0)
        return s.tranches.find((x) => x.timestamp > now)?.timestamp ?? null;
    if (now < s.start)
        return s.kind === 'steps' ? s.start + s.granularity : s.start;
    if (s.cliff > 0 && now < s.cliff)
        return s.cliff;
    if (s.kind === 'steps')
        return Math.min(s.end, s.start + (Math.floor((now - s.start) / s.granularity) + 1) * s.granularity);
    return now;
}
export function corners(s: Stream, t0: number, t1: number): [
    number,
    bigint
][] {
    const pts: [
        number,
        bigint
    ][] = [[t0, streamedAt(s, t0)]];
    const stair = (t: number) => { pts.push([t, streamedAt(s, t - 1)], [t, streamedAt(s, t)]); };
    if (s.tranches.length > 0)
        for (const x of s.tranches)
            stair(x.timestamp);
    else if (s.kind === 'steps')
        for (let t = s.start + s.granularity; t <= s.end; t += s.granularity)
            stair(t);
    else {
        if (s.cliff > 0)
            stair(s.cliff);
        pts.push([s.end, s.deposited]);
    }
    pts.push([t1, s.deposited]);
    return pts.filter(([t, a], i, all) => i === 0 || t !== all[i - 1][0] || a !== all[i - 1][1]);
}
export type StreamState = 'locked' | 'unlocking' | 'unlocked' | 'claimed';
export function streamStateOf(s: StreamNow, now: number): StreamState {
    if (s.withdrawn >= s.deposited)
        return 'claimed';
    if (now >= s.end)
        return 'unlocked';
    if (s.streamed === 0n)
        return 'locked';
    return 'unlocking';
}
