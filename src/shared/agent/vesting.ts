// From the Flaset monorepo (@flaset/agent, agent/vesting), as the app and Flash Agent use it.
import { DEAL_SHAPE, MAX_STEPS } from '../core/index.ts';
export const DAY = 86400;
export type FormShape = 'linear' | 'cliff' | 'steps' | 'monthly' | 'after';
export const SHAPE_CODE: Record<FormShape, number> = { linear: DEAL_SHAPE.linear, cliff: DEAL_SHAPE.cliff, steps: DEAL_SHAPE.steps, monthly: DEAL_SHAPE.monthly, after: DEAL_SHAPE.allAtOnce };
const SHAPE_OF_CODE: FormShape[] = ['linear', 'cliff', 'steps', 'monthly', 'after'];
export interface VestingFields {
    vestingShape: number;
    vestingCliff: number;
    vestingDuration: number;
    vestingSteps: number;
    vestingStart: number;
}
const MONTHLY_START_HOUR_UTC = 12;
const MONTHLY_START_MAX_DAYS = 90;
export const ymdUtc = (ts: number) => new Date(ts * 1000).toISOString().slice(0, 10);
export function startOfDate(date: string): number | null {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
    if (!m)
        return null;
    const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), MONTHLY_START_HOUR_UTC) / 1000;
    const back = new Date(t * 1000);
    return back.getUTCFullYear() === Number(m[1]) && back.getUTCMonth() === Number(m[2]) - 1 && back.getUTCDate() === Number(m[3]) ? t : null;
}
export const tomorrowUtc = (now: number) => ymdUtc(now + DAY);
export function shapeFields(shape: FormShape, f: {
    days?: number;
    cliffDays?: number;
    steps?: number;
    months?: number;
    startDate?: string;
}, now: number): VestingFields | {
    error: string;
} {
    if (shape === 'monthly') {
        const n = f.months;
        if (n === undefined)
            return { error: 'Say over how many months the vesting unlocks.' };
        if (!(Number.isInteger(n) && n >= 2 && n <= MAX_STEPS))
            return { error: `Monthly needs a whole number of months, from 2 to ${MAX_STEPS}.` };
        const start = startOfDate(f.startDate ?? tomorrowUtc(now));
        const today = startOfDate(ymdUtc(now));
        if (start === null || today === null)
            return { error: 'Pick the day the monthly vesting starts.' };
        if (start < today || start > today + MONTHLY_START_MAX_DAYS * DAY)
            return { error: `The monthly vesting starts today at the earliest, and at most ${MONTHLY_START_MAX_DAYS} days ahead.` };
        return { vestingShape: SHAPE_CODE.monthly, vestingCliff: 0, vestingDuration: 0, vestingSteps: n, vestingStart: start };
    }
    if (f.days === undefined)
        return { error: 'Say over how many days the vesting unlocks.' };
    const duration = f.days * DAY;
    if (shape === 'linear')
        return { vestingShape: SHAPE_CODE.linear, vestingCliff: 0, vestingDuration: duration, vestingSteps: 0, vestingStart: 0 };
    if (shape === 'after')
        return { vestingShape: SHAPE_CODE.after, vestingCliff: 0, vestingDuration: duration, vestingSteps: 0, vestingStart: 0 };
    if (shape === 'steps') {
        const n = f.steps;
        if (n === undefined)
            return { error: 'Say in how many equal steps the vesting unlocks.' };
        if (!(Number.isInteger(n) && n >= 2 && n <= MAX_STEPS))
            return { error: `Steps needs a whole number of unlocks, from 2 to ${MAX_STEPS}.` };
        if (duration % n !== 0)
            return { error: `${f.days} days do not split into ${n} equal steps.` };
        return { vestingShape: SHAPE_CODE.steps, vestingCliff: 0, vestingDuration: duration, vestingSteps: n, vestingStart: 0 };
    }
    if (f.days < 2)
        return { error: 'A cliff needs at least 2 vesting days.' };
    const c = f.cliffDays;
    if (c === undefined)
        return { error: 'Say after how many days the cliff ends.' };
    if (!(Number.isInteger(c) && c >= 1 && c < f.days))
        return { error: `Cliff days must be a whole number from 1 to ${(f.days - 1).toLocaleString('en-US')}.` };
    return { vestingShape: SHAPE_CODE.cliff, vestingCliff: c * DAY, vestingDuration: duration, vestingSteps: 0, vestingStart: 0 };
}
const count = (n: number, one: string, more = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : more}`;
const lasting = (seconds: number) => {
    const [size, unit] = seconds >= DAY ? [DAY, 'day'] : seconds >= 3600 ? [3600, 'hour'] : [60, 'minute'];
    const n = (seconds / (size as number)).toLocaleString('en-US', { maximumFractionDigits: 2 });
    return `${n} ${n === '1' ? unit : `${unit}s`}`;
};
const at = (seconds: number) => {
    const [size, unit] = seconds >= DAY ? [DAY, 'day'] : seconds >= 3600 ? [3600, 'hour'] : [60, 'minute'];
    return `${unit} ${(seconds / (size as number)).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
};
export function addMonths(timestamp: number, months: number): number {
    const d = new Date(timestamp * 1000);
    const total = d.getUTCFullYear() * 12 + d.getUTCMonth() + months;
    const y = Math.floor(total / 12), m = total % 12;
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const day = Math.min(d.getUTCDate(), last);
    return Date.UTC(y, m, day) / 1000 + (timestamp % DAY);
}
const monthlyDates = (start: number, n: number) => Array.from({ length: n }, (_, i) => addMonths(start, i + 1));
export const dayOf = (ts: number) => new Date(ts * 1000).toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });
export function shapeOf(code: number): FormShape {
    return SHAPE_OF_CODE[code] ?? 'linear';
}
export function vestingWords(t: Omit<VestingFields, 'vestingStart'> & {
    vestingStart?: number;
}): {
    kind: FormShape;
    name: string;
    detail: string;
} {
    const d = Number(t.vestingDuration), c = Number(t.vestingCliff), n = Number(t.vestingSteps);
    const kind = shapeOf(Number(t.vestingShape));
    const start = Number(t.vestingStart ?? 0);
    if (kind === 'monthly' && start > 0) {
        const dates = monthlyDates(start, n);
        return { kind, name: `Monthly for ${count(n, 'month')}`, detail: `Starts ${dayOf(start)}. Unlocks in ${n} equal parts, one a month at ${String(MONTHLY_START_HOUR_UTC).padStart(2, '0')}:00 UTC, the first ${dayOf(dates[0])} and the last ${dayOf(dates[n - 1])}.` };
    }
    if (kind === 'monthly')
        return { kind, name: `Monthly for ${count(n, 'month')}`, detail: `Unlocks in ${n} equal parts, one each month on the settlement’s day and time in UTC, the last ${count(n, 'month')} after the settlement.` };
    if (kind === 'steps')
        return { kind, name: `${n} steps, one every ${lasting(d / n)}`, detail: `Unlocks in ${n} equal parts, one every ${lasting(d / n)} from the settlement, the last on ${at(d)}.` };
    if (kind === 'after')
        return { kind, name: `All at once after ${lasting(d)}`, detail: `Nothing until ${at(d)}, then everything.` };
    if (kind === 'cliff')
        return { kind, name: `Cliff ${lasting(c)}, then linear until ${at(d)}`, detail: `Nothing until ${at(c)}. Then what has vested by then unlocks at once, and the rest evenly until ${at(d)}.` };
    return { kind, name: `Linear until ${at(d)}`, detail: `Unlocks evenly from the settlement until ${at(d)}.` };
}
export const transferWords = (transferable: boolean) => (transferable ? 'The buyer can move the stream to another wallet.' : 'The stream stays in the buyer’s wallet until it unlocks.');
