# Flaset MCP server

## What it is

The Flaset MCP server gives AI assistants read-only tools for Flash Deals and the Flaset docs. A Flash Deal exchanges tokens for a fixed price in one transaction. A deal can include vesting. Flash Deals runs on Robinhood Chain, Base, BNB Chain, Ethereum and Elysium. Its on-chain tools read Robinhood Chain.

## Add it

The hosted server at `https://flaset.ai/mcp` uses Streamable HTTP. You do not need to sign in.

Claude Code:

```sh
claude mcp add --transport http flaset https://flaset.ai/mcp
```

Claude (claude.ai and Desktop): Settings → Connectors → Add custom connector, then paste `https://flaset.ai/mcp`.

ChatGPT: Settings → Connectors → Advanced → Developer mode, then create a connector with `https://flaset.ai/mcp`.

Cursor (`~/.cursor/mcp.json`):

```json
{ "mcpServers": { "flaset": { "url": "https://flaset.ai/mcp" } } }
```

## Tools

| Tool | What it returns |
|---|---|
| `check_deal_link` | The deal terms and on-chain checks for the seller's signature, whether the deal is still open and whether the seller can deliver. With `taker`, it also checks whether that wallet can buy and pay. |
| `draft_deal` | A link to the Flaset app's deal form with the draft filled in. With `seller`, it also checks the balance, token and fee on chain. |
| `list_vestings` | A wallet's incoming and outgoing vestings, including how much has vested, how much the recipient has claimed, how much they can claim now and when the next portion vests. |
| `read_receipt` | For a Flash Deal transaction, what moved, who received it, the protocol fee and the buyer's vesting stream. |
| `token_info` | The token's symbol, name, decimals and supply, whether the app lists it, warnings about lookalikes or links in its name, and its logo. |
| `search_docs` | The best-matching sections of the Flaset docs, with links. The search uses a local copy and does not fetch pages. |

## Safety

Every tool is read-only. Nothing signs or sends a transaction. The server holds no key.

`draft_deal` returns a link to the Flaset app with the deal form filled in. Open the link in the app. Connect your own wallet. Check every field before you sign in the app.

**Never give an assistant or any tool your private key or seed phrase.**

## Run it yourself

Run the server locally over stdio:

```sh
git clone https://github.com/Flasetai/flaset-mcp.git
cd flaset-mcp
npm install
npm run build
node dist/flaset-mcp-stdio.mjs
```

For Claude Desktop, put this in `claude_desktop_config.json` and replace `/path/to/flaset-mcp` with the path to your checkout:

```json
{ "mcpServers": { "flaset": { "command": "node", "args": ["/path/to/flaset-mcp/dist/flaset-mcp-stdio.mjs"] } } }
```

The local server reads the same public data as the hosted server. It needs no key.

## Develop

```sh
npm test            # build, then run the offline tests
npm run test:live   # run every tool against the public RPC, read-only
npm run typecheck
npx wrangler deploy # deploy to your own Cloudflare account (see wrangler.toml)
```

`wrangler dev` needs the `workerd` install script. If npm blocked it, run `npm install-scripts approve workerd`.

License: MIT.

Docs: [Flaset docs](https://flaset.ai/docs/)
