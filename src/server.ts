import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { getAddress, isAddress, type Address, type Hash, type PublicClient } from 'viem';
import { z } from 'zod';
import { DraftDealInput } from './shared/agent/index.ts';
import { ROBINHOOD, SERVER_NAME, SERVER_VERSION, type ChainConfig } from './config.ts';
import { chainClient, guardedFetch, type Fetch } from './net.ts';
import { checkDealLink, draftDeal, type ToolAnswer } from './deals.ts';
import { listVestings, readReceipt } from './reads.ts';
import { tokenInfo } from './token.ts';
import { searchDocs } from './docs.ts';
import { TEXTS } from './texts.ts';
const P = (tool: keyof typeof TEXTS.tools, param: string): string => (TEXTS.tools[tool].params as Record<string, string>)[param];
const address = z.string().trim().superRefine((a, ctx) => {
    if (!/^0x[0-9a-fA-F]{40}$/.test(a))
        ctx.addIssue({ code: 'custom', message: 'an address: 0x and 40 hex characters' });
    else if (!isAddress(a, { strict: true }))
        ctx.addIssue({ code: 'custom', message: 'the address has a wrong checksum: check it, or write it in lower case' });
    else if (/^0x0{40}$/i.test(a))
        ctx.addIssue({ code: 'custom', message: 'not the zero address' });
}).transform((a) => getAddress(a));
const asDecimal = (schema: z.ZodType) => z.preprocess((v) => (typeof v === 'number' && Number.isFinite(v) && !/e/i.test(String(v)) ? String(v) : v), schema);
const txHash = z.string().trim().regex(/^0x[0-9a-fA-F]{64}$/, 'a transaction hash: 0x and 64 hex characters').transform((h) => h.toLowerCase() as Hash);
const network = z.literal('robinhood').default('robinhood');
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true } as const;
export const INSTRUCTIONS: string = TEXTS.instructions;
export interface ServerDeps {
    fetch?: Fetch;
    client?: PublicClient;
    chain?: ChainConfig;
    rpcUrl?: string;
}
const toResult = (a: ToolAnswer): CallToolResult => ({
    content: [
        { type: 'text', text: a.summary },
        ...(a.data ? [{ type: 'text' as const, text: JSON.stringify(a.data, (_, v) => (typeof v === 'bigint' ? v.toString() : v), 2) }] : []),
    ],
    ...(a.ok ? {} : { isError: true }),
});
const NETWORK_FAILED: CallToolResult = { content: [{ type: 'text', text: 'The network did not answer, so nothing was read. Try again in a moment.' }], isError: true };
async function run(tool: string, f: () => Promise<ToolAnswer> | ToolAnswer): Promise<CallToolResult> {
    try {
        return toResult(await f());
    }
    catch (e) {
        console.error(JSON.stringify({ tool, failed: (e as Error)?.name ?? 'Error', why: String((e as Error)?.message ?? '').split('\n')[0].slice(0, 160) }));
        return NETWORK_FAILED;
    }
}
export function createServer(deps: ServerDeps = {}): McpServer {
    const chain = deps.chain ?? ROBINHOOD;
    const f = guardedFetch(deps.fetch ?? fetch);
    let reader: PublicClient | null = deps.client ?? null;
    const client = () => (reader ??= chainClient(chain, f, deps.rpcUrl));
    const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION, title: 'Flaset Flash Agent' }, { instructions: INSTRUCTIONS, capabilities: { tools: {} } });
    server.registerTool('check_deal_link', {
        title: TEXTS.tools.check_deal_link.title,
        description: TEXTS.tools.check_deal_link.description,
        inputSchema: {
            link: z.string().min(10).max(8000).describe(P('check_deal_link', 'link')),
            taker: address.optional().describe(P('check_deal_link', 'taker')),
            network: network.describe(P('check_deal_link', 'network')),
        },
        annotations: { ...READ_ONLY, title: TEXTS.tools.check_deal_link.title },
    }, ({ link, taker }) => run('check_deal_link', () => checkDealLink(chain, client(), { link, taker: taker as Address | undefined })));
    const base = DraftDealInput.omit({ listId: true }).shape;
    const described = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, (v as z.ZodType).describe(P('draft_deal', k))])) as typeof base;
    const draftShape = { ...described, sellAmount: asDecimal(described.sellAmount), priceAmount: asDecimal(described.priceAmount) };
    server.registerTool('draft_deal', {
        title: TEXTS.tools.draft_deal.title,
        description: TEXTS.tools.draft_deal.description,
        inputSchema: {
            ...draftShape,
            token: address.describe(P('draft_deal', 'token')),
            seller: address.optional().describe(P('draft_deal', 'seller')),
            buyer: address.optional().describe(P('draft_deal', 'buyer')),
            whitelist: z.array(address).min(1).max(100).optional().describe(P('draft_deal', 'whitelist')),
            network: network.describe(P('draft_deal', 'network')),
        },
        annotations: { ...READ_ONLY, title: TEXTS.tools.draft_deal.title },
    }, (args) => {
        const { network: _n, ...input } = args as Record<string, unknown>;
        return run('draft_deal', () => draftDeal(chain, client(), input as unknown as Parameters<typeof draftDeal>[2]));
    });
    server.registerTool('list_vestings', {
        title: TEXTS.tools.list_vestings.title,
        description: TEXTS.tools.list_vestings.description,
        inputSchema: { address: address.describe(P('list_vestings', 'address')), network: network.describe(P('list_vestings', 'network')) },
        annotations: { ...READ_ONLY, title: TEXTS.tools.list_vestings.title },
    }, ({ address: who }) => run('list_vestings', () => listVestings(chain, client(), who as Address)));
    server.registerTool('read_receipt', {
        title: TEXTS.tools.read_receipt.title,
        description: TEXTS.tools.read_receipt.description,
        inputSchema: { tx: txHash.describe(P('read_receipt', 'tx')), network: network.describe(P('read_receipt', 'network')) },
        annotations: { ...READ_ONLY, title: TEXTS.tools.read_receipt.title },
    }, ({ tx }) => run('read_receipt', () => readReceipt(chain, client(), tx as Hash)));
    server.registerTool('token_info', {
        title: TEXTS.tools.token_info.title,
        description: TEXTS.tools.token_info.description,
        inputSchema: { address: address.describe(P('token_info', 'address')), network: network.describe(P('token_info', 'network')) },
        annotations: { ...READ_ONLY, title: TEXTS.tools.token_info.title },
    }, ({ address: a }) => run('token_info', () => tokenInfo(chain, client(), f, a as Address)));
    server.registerTool('search_docs', {
        title: TEXTS.tools.search_docs.title,
        description: TEXTS.tools.search_docs.description,
        inputSchema: {
            query: z.string().trim().min(2).max(200).describe(P('search_docs', 'query')),
            limit: z.number().int().min(1).max(10).optional().describe(P('search_docs', 'limit')),
        },
        annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false, title: TEXTS.tools.search_docs.title },
    }, ({ query, limit }) => run('search_docs', () => searchDocs(query, limit ?? 5)));
    return server;
}
export const TOOL_NAMES = ['check_deal_link', 'draft_deal', 'list_vestings', 'read_receipt', 'token_info', 'search_docs'] as const;
