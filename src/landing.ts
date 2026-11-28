import { SERVER_VERSION } from './config.ts';
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const TOOLS: [
    string,
    string
][] = [
    ['check_deal_link', 'Read a Flash Deal link and check it on chain, as the app’s buyer page does.'],
    ['draft_deal', 'Fill in a Flash Deal and return an unsigned link to the app’s Deal form. You sign there, with your own wallet.'],
    ['list_vestings', 'The vestings of a wallet: what is unlocked, claimed and claimable now.'],
    ['read_receipt', 'A transaction as the Flaset receipt shows it.'],
    ['token_info', 'A token by its contract: symbol, decimals, logo, and a warning when it imitates another token.'],
    ['search_docs', 'Search the Flaset docs.'],
];
export function landingHtml(o: {
    mcpUrl: string;
    pageUrl: string;
    repoUrl?: string;
    stdioCmd?: string;
}): string {
    const url = esc(o.mcpUrl);
    const repo = o.repoUrl ? esc(o.repoUrl) : '';
    const desc = 'Use Flaset Flash Agent in your AI assistant: read-only tools for Flash Deals. Nothing is signed here.';
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Flaset MCP server</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Flaset">
<meta property="og:title" content="Flaset MCP server">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(o.pageUrl)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="Flaset MCP server">
<meta name="twitter:description" content="${esc(desc)}">
<link rel="icon" href="https://flaset.ai/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/mcp/style.css?v=${SERVER_VERSION}">
</head>
<body>
<main>
<header>
<a class="mark" href="https://flaset.ai/">Flaset</a>
<h1>Flash Agent in your AI assistant</h1>
<p class="lead">An MCP server for Claude, ChatGPT, Cursor and any assistant that speaks the Model Context Protocol. It checks Flash Deal links, drafts deals, reads vestings, receipts and tokens, and searches the docs.</p>
</header>

<section class="safe" aria-labelledby="safe">
<h2 id="safe">Read-only. It never signs.</h2>
<p>No tool signs or sends a transaction, and none holds a key. A drafted deal opens in the Flaset app, where you connect your own wallet, check every field and sign. <strong>Never give an assistant your private key or seed phrase.</strong></p>
</section>

<section aria-labelledby="url">
<h2 id="url">Server URL</h2>
<pre><code>${url}</code></pre>
<p class="note">Streamable HTTP, no sign-in.</p>
</section>

<section aria-labelledby="add">
<h2 id="add">Add it</h2>
<h3>Claude Code</h3>
<pre><code>claude mcp add --transport http flaset ${url}</code></pre>
<h3>Claude (claude.ai and Desktop)</h3>
<p>Settings → Connectors → Add custom connector, then paste the server URL.</p>
<h3>ChatGPT</h3>
<p>Settings → Connectors → Advanced → Developer mode, then create a connector with the server URL.</p>
<h3>Cursor</h3>
<pre><code>{ "mcpServers": { "flaset": { "url": "${url}" } } }</code></pre>
<h3>On your own machine (stdio)</h3>
<p>${repo ? `Clone <a href="${repo}">the repository</a>, then:` : 'From the repository:'}</p>
<pre><code>npm install
npm run build
node dist/flaset-mcp-stdio.mjs</code></pre>
</section>

<section aria-labelledby="tools">
<h2 id="tools">Tools</h2>
<dl>
${TOOLS.map(([n, d]) => `<dt><code>${n}</code></dt><dd>${esc(d)}</dd>`).join('\n')}
</dl>
<p class="note">Flash Deals on Robinhood Chain today; more networks come later.</p>
</section>

<footer>
<a href="https://flaset.ai/docs/">Docs</a>${repo ? ` · <a href="${repo}">Source on GitHub</a>` : ''} · <a href="https://flaset.ai/">flaset.ai</a>
</footer>
</main>
</body>
</html>
`;
}
export const LANDING_CSS = `@font-face{font-family:"Archivo Display";src:url(https://flaset.ai/assets/fonts/archivo-display.woff2) format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:"Hanken Grotesk";src:url(https://flaset.ai/assets/fonts/hanken-grotesk-latin-wght-400-700.woff2) format("woff2");font-weight:400 700;font-display:swap}
@font-face{font-family:"Martian Mono";src:url(https://flaset.ai/assets/fonts/martian-mono.woff2) format("woff2");font-display:swap}
:root{--ink:oklch(20.5% .014 55);--ink-2:oklch(39% .014 55);--muted:oklch(48.5% .013 55);--paper:oklch(97.3% .018 64.9);--paper-2:oklch(95.9% .025 59.9);--rule:oklch(90.6% .032 62.8);--accent:oklch(65% .233 34);--accent-text:oklch(53.1% .187 34.8);--accent-wash:oklch(95.5% .018 50);color-scheme:light}
*{box-sizing:border-box}
html{background:var(--paper);color:var(--ink);font:400 17px/1.55 "Hanken Grotesk",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-text-size-adjust:100%}
body{margin:0}
main{max-width:46rem;margin:0 auto;padding:2.5rem 1.25rem 3rem}
.mark{display:inline-block;font:700 1.05rem "Archivo Display",ui-sans-serif,system-ui,sans-serif;color:var(--ink);text-decoration:none;letter-spacing:.01em;padding:.6rem 0;min-height:44px}
h1{font:700 clamp(1.9rem,6vw,2.8rem)/1.08 "Archivo Display",ui-sans-serif,system-ui,sans-serif;margin:.6rem 0 1rem;letter-spacing:-.01em}
h2{font:700 1.25rem/1.2 "Archivo Display",ui-sans-serif,system-ui,sans-serif;margin:0 0 .6rem}
h3{font-size:1rem;margin:1.3rem 0 .4rem}
.lead{font-size:1.12rem;color:var(--ink-2);margin:0}
section{border-top:1px solid var(--rule);padding:1.6rem 0}
header{padding-bottom:1.8rem}
.safe{background:var(--accent-wash);border:1px solid var(--rule);border-radius:14px;padding:1.2rem 1.3rem;margin-bottom:.6rem}
.safe h2{color:var(--accent-text)}
p{margin:.4rem 0}
pre{background:var(--paper-2);border:1px solid var(--rule);border-radius:10px;padding:.85rem 1rem;overflow-x:auto;margin:.5rem 0}
code{font:400 .84rem/1.6 "Martian Mono",ui-monospace,Menlo,Consolas,monospace}
p code,dd code{font-size:.8rem}
dl{margin:0}
dt{margin-top:.9rem}
dt code{color:var(--accent-text);font-weight:600}
dd{margin:.15rem 0 0;color:var(--ink-2)}
.note{color:var(--muted);font-size:.92rem}
a{color:var(--accent-text);text-underline-offset:.18em}
a:focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:4px}
footer{border-top:1px solid var(--rule);padding-top:1.4rem;color:var(--muted);font-size:.95rem}
footer a{display:inline-block;padding:.6rem 0;min-height:44px}
`;
