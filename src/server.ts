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
const network = z.literal('robinhood').default('robinhood').describe('The network. Flash Deals runs on Robinhood Chain; more come later.');
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true } as const;
export const INSTRUCTIONS = [
    'Flaset Flash Agent: Flash Deals (tokens for a fixed price, paid and delivered in one transaction, with optional vesting) for AI assistants.',
    'Every tool is read-only. Nothing here signs or sends a transaction, and no tool ever asks for a private key or a seed phrase: never pass one.',
    'draft_deal returns a link to the Flaset app with the Deal form filled in; the user connects their own wallet there, checks each field and signs.',
    'Show addresses in full and tell the user to compare them in the app before signing.',
].join(' ');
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
        title: 'Check a Flash Deal link',
        description: 'Read a Flash Deal link (https://flaset.ai/app/deal/open#d=…) and check it on chain, as the app\'s buyer page does: the token and amount, the price, the fee, who may buy, the vesting, the deadline, whether the seller\'s signature is valid, whether it is still open, and whether the seller can deliver. With `taker`, also whether that wallet may take it and can pay. Read-only.',
        inputSchema: {
            link: z.string().min(10).max(8000).describe('The whole Flash Deal link as the user pasted it.'),
            taker: address.optional().describe('Optional: the wallet that would buy, to check it may and can pay.'),
            network,
        },
        annotations: { ...READ_ONLY, title: 'Check a Flash Deal link' },
    }, ({ link, taker }) => run('check_deal_link', () => checkDealLink(chain, client(), { link, taker: taker as Address | undefined })));
    const base = DraftDealInput.omit({ listId: true }).shape;
    const draftShape = { ...base, sellAmount: asDecimal(base.sellAmount), priceAmount: asDecimal(base.priceAmount) };
    server.registerTool('draft_deal', {
        title: 'Draft a Flash Deal (unsigned)',
        description: 'Fill in a Flash Deal for the seller and return a link to the Flaset app\'s Deal form with those fields. Nothing is signed: the seller opens the link, connects their own wallet, checks every field and signs there. Give only what the user said. `token` is the contract of the token the user sells; `buyer` (one_wallet) or `whitelist` (whitelist) are the wallets the user gave. With `seller`, the draft is also checked on chain (balance, token, fee).',
        inputSchema: {
            ...draftShape,
            token: address.describe('The contract of the token the user sells, exactly as the user gave it.'),
            seller: address.optional().describe('Optional: the seller\'s wallet, only to check the balance. The app signs with the wallet that connects.'),
            buyer: address.optional().describe('one_wallet only: the buyer\'s wallet, exactly as the user gave it.'),
            whitelist: z.array(address).min(1).max(100).optional().describe('whitelist only: the wallets that may buy, 1 to 100, exactly as the user gave them.'),
            network,
        },
        annotations: { ...READ_ONLY, title: 'Draft a Flash Deal (unsigned)' },
    }, (args) => {
        const { network: _n, ...input } = args as Record<string, unknown>;
        return run('draft_deal', () => draftDeal(chain, client(), input as unknown as Parameters<typeof draftDeal>[2]));
    });
    server.registerTool('list_vestings', {
        title: 'List vestings of a wallet',
        description: 'The Flash Deals vestings of a wallet: incoming (what vests to it, held now) and outgoing (deals it sold with vesting), each with what is unlocked, claimed and claimable now, and the next unlock. Read-only; claiming happens in the app.',
        inputSchema: { address: address.describe('The wallet.'), network },
        annotations: { ...READ_ONLY, title: 'List vestings of a wallet' },
    }, ({ address: who }) => run('list_vestings', () => listVestings(chain, client(), who as Address)));
    server.registerTool('read_receipt', {
        title: 'Read a Flaset receipt',
        description: 'A transaction as the Flaset receipt shows it: for a Flash Deal, what moved to whom, the protocol fee and the buyer\'s vesting stream. Read-only.',
        inputSchema: { tx: txHash.describe('The transaction hash.'), network },
        annotations: { ...READ_ONLY, title: 'Read a Flaset receipt' },
    }, ({ tx }) => run('read_receipt', () => readReceipt(chain, client(), tx as Hash)));
    server.registerTool('token_info', {
        title: 'Token info',
        description: 'A token by its exact contract: symbol, name, decimals and supply from the chain, whether the Flaset app lists it, whether it imitates another token (lookalike) or carries a link in its name, and its logo (from the token itself, then DexScreener, then GeckoTerminal). Read-only.',
        inputSchema: { address: address.describe('The token contract.'), network },
        annotations: { ...READ_ONLY, title: 'Token info' },
    }, ({ address: a }) => run('token_info', () => tokenInfo(chain, client(), f, a as Address)));
    server.registerTool('search_docs', {
        title: 'Search the Flaset docs',
        description: 'Search the Flaset docs (Flash Deals, vesting, fees, Flash Agent, contracts). Returns the best sections with links to flaset.ai/docs.',
        inputSchema: {
            query: z.string().trim().min(2).max(200).describe('A few words.'),
            limit: z.number().int().min(1).max(10).optional().describe('How many sections, 1 to 10 (5 by default).'),
        },
        annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false, title: 'Search the Flaset docs' },
    }, ({ query, limit }) => run('search_docs', () => searchDocs(query, limit ?? 5)));
    return server;
}
export const TOOL_NAMES = ['check_deal_link', 'draft_deal', 'list_vestings', 'read_receipt', 'token_info', 'search_docs'] as const;
