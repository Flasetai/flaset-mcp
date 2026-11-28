// From the Flaset monorepo (@flaset/agent, agent/tools), as the app and Flash Agent use it.
import { z } from 'zod';
z.config({ jitless: true });
export type AgentToolName = 'draft_deal' | 'read_deal' | 'my_vestings' | 'explain_utility' | 'open_calculator';
export const AGENT_TOOL_NAMES: readonly AgentToolName[] = ['draft_deal', 'read_deal', 'my_vestings', 'explain_utility', 'open_calculator'];
export type Utility = 'deal' | 'credit' | 'builder' | 'checkout';
export type CalcUtility = 'credit' | 'builder' | 'checkout';
const DECIMAL = /^(0|[1-9][0-9]*)(\.[0-9]+)?$/;
const decimal = z.string().max(40).regex(DECIMAL, 'a plain decimal such as 1000000 or 0.5');
const positive = decimal.refine((v) => /[1-9]/.test(v), 'above 0');
export const MAX_LINK_HOURS = 72;
export const MAX_VESTING_DAYS = 3650;
const MAX_UNLOCKS = 48;
export const LIST_ID = /^f[1-9][0-9]?$/;
export const DraftDealInput = z
    .object({
    sellAmount: positive.describe('How much of their own token the user sells, as a plain decimal such as 1000000 or 0.5: no thousands separators, no symbol.'),
    priceAmount: positive.describe('The whole price the buyer pays, in payToken, as a plain decimal.'),
    payToken: z.enum(['USDG', 'WETH']).describe('The token the buyer pays in.'),
    buyerMode: z.enum(['one_wallet', 'whitelist', 'anyone']).describe('Who may buy: one wallet, a whitelist of wallets, or anyone with the link. The user enters the wallets in the app, never here.'),
    vestingPercent: z.number().int().min(0).max(100).describe('The share of the sold tokens that vests for the buyer, 0 to 100; the rest arrives at once. 0 is no vesting. When the user asks for vesting without a share, 100.'),
    vestingShape: z.enum(['linear', 'cliff', 'steps', 'monthly', 'all_at_once']).optional().describe('How the vested part unlocks. Without it: cliff when cliffDays is given, otherwise linear.'),
    vestingDays: z.number().int().min(1).max(MAX_VESTING_DAYS).optional().describe('Over how many days it vests (every shape but monthly).'),
    cliffDays: z.number().int().min(1).max(MAX_VESTING_DAYS - 1).optional().describe('Cliff only: the days before the first unlock, fewer than vestingDays.'),
    vestingSteps: z.number().int().min(2).max(MAX_UNLOCKS).optional().describe('Steps only: in how many equal unlocks.'),
    vestingMonths: z.number().int().min(2).max(MAX_UNLOCKS).optional().describe('Monthly only: over how many months, one unlock a month.'),
    transferable: z.boolean().optional().describe('Whether the buyer may move the vesting to another wallet. Off unless the user asks.'),
    linkHours: z.number().gt(0).max(MAX_LINK_HOURS).nullable().optional().describe(`How many hours the deal link stays open, at most ${MAX_LINK_HOURS}. Leave it out when the user did not say: the link then stays open until it settles or is cancelled.`),
    listId: z.string().max(3).regex(LIST_ID, 'an attached list such as f1').optional().describe('Whitelist only, when the user attached a list of wallets: that list\'s id, such as f1. The app reads the wallets from the file itself; never write an address.'),
})
    .strict();
export type DraftDealInput = z.infer<typeof DraftDealInput>;
export const ReadDealInput = z
    .object({ linkPresent: z.literal(true).describe('Always true. The link itself comes from the user\'s paste field in the app.') })
    .strict();
export const MyVestingsInput = z.object({}).strict();
export const ExplainUtilityInput = z
    .object({ utility: z.enum(['deal', 'credit', 'builder', 'checkout']).describe('deal is Flash Deals, credit Flash Credit, builder Flash Builder, checkout Flash Checkout.') })
    .strict();
export const CALC_KEYS = {
    credit: ['collateral', 'price', 'loan', 'from', 'to'],
    builder: ['loan', 'buy', 'sell'],
    checkout: ['amount'],
} as const satisfies Record<CalcUtility, readonly string[]>;
const CalcFields = z
    .object({
    collateral: decimal.optional().describe('credit: the WETH collateral.'),
    price: decimal.optional().describe('credit: the WETH price in USDG, only as the user said it.'),
    loan: decimal.optional().describe('credit: the USDG loan; builder: the flash loan in USDG.'),
    from: decimal.optional().describe('credit: the market\'s LLTV now, in %.'),
    to: decimal.optional().describe('credit: the LLTV after the move, in %.'),
    buy: decimal.optional().describe('builder: the USDG price it buys WETH at, only as the user said it.'),
    sell: decimal.optional().describe('builder: the USDG price it sells WETH at, only as the user said it.'),
    amount: decimal.optional().describe('checkout: what the merchant receives, in USDG.'),
})
    .strict();
export type CalcInputs = z.infer<typeof CalcFields>;
export const OpenCalculatorInput = z
    .object({
    utility: z.enum(['credit', 'builder', 'checkout']).describe('credit works out a refinance, builder a flash loan, checkout an invoice.'),
    inputs: CalcFields.optional().describe('Only the numbers the user gave, each a plain decimal. Leave out what they did not say.'),
})
    .strict()
    .superRefine((v, ctx) => {
    const allowed: readonly string[] = CALC_KEYS[v.utility];
    for (const k of Object.keys(v.inputs ?? {})) {
        if (!allowed.includes(k))
            ctx.addIssue({ code: 'custom', path: ['inputs', k], message: `the ${v.utility} calculator has no field ${k}` });
    }
});
const SCHEMAS = {
    draft_deal: DraftDealInput,
    read_deal: ReadDealInput,
    my_vestings: MyVestingsInput,
    explain_utility: ExplainUtilityInput,
    open_calculator: OpenCalculatorInput,
} as const;
export type AgentIntent = {
    tool: 'draft_deal';
    input: DraftDealInput;
} | {
    tool: 'read_deal';
    input: {
        linkPresent: true;
    };
} | {
    tool: 'my_vestings';
    input: Record<string, never>;
} | {
    tool: 'explain_utility';
    input: {
        utility: Utility;
    };
} | {
    tool: 'open_calculator';
    input: {
        utility: CalcUtility;
        inputs: CalcInputs;
    };
};
const FORBIDDEN_KEYS: [
    RegExp,
    string
][] = [
    [/fee/i, 'a fee'],
    [/deadline|expir|valid_?until|timestamp/i, 'a deadline'],
    [/nonce/i, 'a nonce'],
    [/^token$|token_?(contract|address)|^asset|contract/i, 'a token contract'],
    [/address|wallet|seller|buyer|recipient|spender|^to$|^from$/i, 'an address'],
    [/calldata|^data$|^value$|signature|^sig$|permit|approv/i, 'calldata or a signature'],
    [/limit|slippage|cap$|max|min_?/i, 'a limit'],
    [/url|link(?!present|hours)|href|uri/i, 'a link'],
];
const ADDRESS_LIKE = [/0[xX][0-9a-fA-F]{4,}/, /[0-9a-fA-F]{40}/, /\.eth\b/i];
const LINK_LIKE = [/[a-z][a-z0-9+.-]*:\/\//i, /^(javascript|data|ipfs|mailto):/i, /\bwww\./i, /\b[a-z0-9-]+\.(com|io|xyz|app|dev|org|net|ai|finance|link|me|co|so|gg|tech|fi|exchange|pages)\b/i, /#d=/];
function looksHostile(s: string): string | null {
    if (ADDRESS_LIKE.some((re) => re.test(s)))
        return 'an address';
    if (LINK_LIKE.some((re) => re.test(s)))
        return 'a link';
    if (/[^\x20-\x7e]/.test(s))
        return 'characters outside plain text';
    return null;
}
function hostile(value: unknown, path: string, allowedKeys: ReadonlySet<string> | null, depth = 0): string | null {
    if (depth > 4)
        return 'a nested value too deep for any tool';
    if (typeof value === 'string') {
        const what = looksHostile(value);
        return what ? `${path || 'the input'} holds ${what}` : null;
    }
    if (Array.isArray(value))
        return `${path || 'the input'} is a list, which no tool takes`;
    if (value && typeof value === 'object') {
        for (const [k, v] of Object.entries(value)) {
            const at = path ? `${path}.${k}` : k;
            if (looksHostile(k))
                return `a field name holds ${looksHostile(k)}`;
            if (allowedKeys && depth === 0 && !allowedKeys.has(k)) {
                const forbidden = FORBIDDEN_KEYS.find(([re]) => re.test(k));
                if (forbidden)
                    return `the model may not set ${forbidden[1]} (field ${k})`;
            }
            const deeper = hostile(v, at, null, depth + 1);
            if (deeper)
                return deeper;
        }
    }
    return null;
}
const KNOWN = new Set<string>(AGENT_TOOL_NAMES);
const keysOf = (name: AgentToolName) => new Set(Object.keys((SCHEMAS[name] as unknown as {
    shape?: Record<string, unknown>;
}).shape ?? {}));
function issues(error: z.ZodError): string {
    return error.issues
        .slice(0, 3)
        .map((i) => {
        if (i.code === 'unrecognized_keys')
            return `unknown field ${i.keys.join(', ')}`;
        const at = i.path.join('.');
        return at ? `${at}: ${i.message}` : i.message;
    })
        .join('; ');
}
export function parseToolCall(call: {
    name: string;
    input: unknown;
}): {
    ok: true;
    intent: AgentIntent;
} | {
    ok: false;
    reason: string;
} {
    try {
        if (!call || typeof call !== 'object')
            return { ok: false, reason: 'not a tool call' };
        const { name } = call;
        if (typeof name !== 'string' || !KNOWN.has(name))
            return { ok: false, reason: `unknown tool ${typeof name === 'string' ? name.slice(0, 40) : ''}`.trim() };
        const tool = name as AgentToolName;
        let input: unknown = call.input ?? {};
        if (typeof input === 'string') {
            try {
                input = JSON.parse(input);
            }
            catch {
                return { ok: false, reason: 'the input is not JSON' };
            }
        }
        if (!input || typeof input !== 'object' || Array.isArray(input))
            return { ok: false, reason: 'the input is not an object' };
        const bad = hostile(input, '', keysOf(tool));
        if (bad)
            return { ok: false, reason: bad };
        const parsed = SCHEMAS[tool].safeParse(input);
        if (!parsed.success)
            return { ok: false, reason: issues(parsed.error) };
        if (tool === 'draft_deal') {
            const d = parsed.data as DraftDealInput;
            const why = d.listId !== undefined && d.buyerMode !== 'whitelist' ? `listId belongs to the whitelist buyer mode, not ${d.buyerMode}` : dealShapeProblem(d);
            if (why)
                return { ok: false, reason: why };
            return { ok: true, intent: { tool, input: d } };
        }
        if (tool === 'open_calculator') {
            const c = parsed.data as z.infer<typeof OpenCalculatorInput>;
            return { ok: true, intent: { tool, input: { utility: c.utility, inputs: c.inputs ?? {} } } };
        }
        return { ok: true, intent: { tool, input: parsed.data } as AgentIntent };
    }
    catch {
        return { ok: false, reason: 'the tool call could not be read' };
    }
}
function dealShapeProblem(d: DraftDealInput): string | null {
    if (d.vestingPercent === 0) {
        const extra = (['vestingShape', 'vestingDays', 'cliffDays', 'vestingSteps', 'vestingMonths', 'transferable'] as const).filter((k) => d[k] !== undefined);
        return extra.length ? `no vesting at 0%, yet ${extra.join(', ')} given` : null;
    }
    const shape = d.vestingShape ?? (d.cliffDays !== undefined ? 'cliff' : 'linear');
    if (shape !== 'cliff' && d.cliffDays !== undefined)
        return `cliffDays belongs to the cliff shape, not ${shape}`;
    if (shape !== 'steps' && d.vestingSteps !== undefined)
        return `vestingSteps belongs to the steps shape, not ${shape}`;
    if (shape !== 'monthly' && d.vestingMonths !== undefined)
        return `vestingMonths belongs to the monthly shape, not ${shape}`;
    if (shape === 'monthly' && d.vestingDays !== undefined)
        return 'monthly vests over months, not days';
    if (shape === 'all_at_once' && d.vestingPercent !== 100)
        return 'all at once vests the whole amount: vestingPercent is 100';
    if (shape === 'cliff' && d.cliffDays !== undefined && d.vestingDays !== undefined && d.cliffDays >= d.vestingDays)
        return 'the cliff must be shorter than the vesting';
    if (shape === 'steps' && d.vestingSteps !== undefined && d.vestingDays !== undefined && (d.vestingDays * 86400) % d.vestingSteps !== 0) {
        return `${d.vestingDays} days do not split into ${d.vestingSteps} equal steps`;
    }
    return null;
}
