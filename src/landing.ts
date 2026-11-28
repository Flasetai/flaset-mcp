const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const TITLE = 'The Flaset MCP server';
const LEAD = 'Use this MCP server to check and draft Flash Deals in Claude, ChatGPT, Cursor, or any other MCP-compatible assistant.';
const PREVIEW = 'Connect the Flaset Flash Agent to any MCP-compatible assistant to check and draft Flash Deals, read receipts, and track vesting.';
const TOOLS: [
    string,
    string
][] = [
    ['check_deal_link', 'Check Flash Deal links on chain for terms, signature validity, status, and whether sellers can deliver.'],
    ['draft_deal', 'Draft a Flash Deal and return an unsigned link to the Deal form in the Flaset app for signing.'],
    ['list_vestings', 'List a wallet’s vested, claimed, and currently claimable amounts for Flash Deals, plus the next release.'],
    ['read_receipt', 'Read a transaction as a Flaset receipt, with transfers, recipients, protocol fee, and buyer vesting stream.'],
    ['token_info', 'Read token symbol, name, decimals, supply, logo, Flaset listing status, and imitation warnings by contract address.'],
    ['search_docs', 'Search the Flaset docs and return the most relevant sections with links.'],
];
const MARK = '<svg class="mark" width="36" height="30" viewBox="0 0 100 82.73" aria-hidden="true" focusable="false"><defs><linearGradient id="fm-ink" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#FF7426"/><stop offset="1" stop-color="#E4460B"/></linearGradient><linearGradient id="fm-hot" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#F35913"/><stop offset="0.55" stop-color="#FF8C33"/><stop offset="1" stop-color="#F86A1C"/></linearGradient></defs><path fill="url(#fm-ink)" fill-rule="evenodd" d="M39.336 82.729C27.253 82.656 16.539 78.9 9.317 72.202C2.094 65.505 -1.109 56.357 0.341 46.569C1.792 36.781 7.79 27.068 17.147 19.355C26.505 11.641 38.539 6.49 50.865 4.921L30.038 62.143L52.865 45.558Z"/><path fill="url(#fm-hot)" fill-rule="evenodd" d="M60.664 0C72.747 0.072 83.461 3.829 90.683 10.526C97.906 17.223 101.109 26.372 99.659 36.16C98.208 45.948 92.21 55.661 82.853 63.374C73.495 71.088 61.461 76.239 49.135 77.807L69.962 20.586L47.135 37.171Z"/></svg>';
export const LANDING_SCRIPT = `(()=>{const d=document,s=d.getElementById("copied");d.documentElement.classList.add("js");d.addEventListener("click",async(e)=>{const b=e.target instanceof Element?e.target.closest("[data-copy]"):null;if(!b)return;const t=d.getElementById(b.getAttribute("data-copy"));if(!t)return;try{await navigator.clipboard.writeText(t.textContent)}catch{const r=d.createRange(),g=getSelection();r.selectNodeContents(t);g.removeAllRanges();g.addRange(r);return}const l=b.querySelector("span");l.textContent="Copied";s.textContent="Copied";clearTimeout(b.t);b.t=setTimeout(()=>{l.textContent="Copy";s.textContent=""},1600)})})();`;
let csp: Promise<string> | undefined;
export function landingCsp(): Promise<string> {
    return (csp ??= crypto.subtle.digest('SHA-256', new TextEncoder().encode(LANDING_SCRIPT)).then((hash) => `default-src 'none'; style-src 'self'; script-src 'sha256-${btoa(String.fromCharCode(...new Uint8Array(hash)))}'; font-src https://flaset.ai; img-src https://flaset.ai; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`));
}
const stamp = (s: string) => {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++)
        h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
    return (h >>> 0).toString(36);
};
const copy = (id: string, what: string) => `<button class="copy" type="button" data-copy="${id}" aria-label="Copy ${what}"><span>Copy</span></button>`;
const block = (id: string, what: string, code: string) => `<div class="code"><pre><code id="${id}">${code}</code></pre>${copy(id, what)}</div>`;
export function landingHtml(o: {
    mcpUrl: string;
    pageUrl: string;
    repoUrl?: string;
    stdioCmd?: string;
}): string {
    const url = esc(o.mcpUrl);
    const repo = o.repoUrl ? esc(o.repoUrl) : '';
    const repoName = o.repoUrl ? esc(o.repoUrl.replace(/^https?:\/\/(www\.)?/, '')) : '';
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Flaset MCP server</title>
<meta name="description" content="${esc(PREVIEW)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Flaset">
<meta property="og:title" content="Flaset MCP server">
<meta property="og:description" content="${esc(PREVIEW)}">
<meta property="og:url" content="${esc(o.pageUrl)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="Flaset MCP server">
<meta name="twitter:description" content="${esc(PREVIEW)}">
<link rel="icon" href="https://flaset.ai/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/mcp/style.css?v=${stamp(LANDING_CSS)}">
</head>
<body>
<header class="top">
<div class="bar">
<a class="lockup" href="https://flaset.ai/" aria-label="Flaset home">${MARK}<span class="wordmark" aria-hidden="true">FLASET</span></a>
<nav aria-label="Main"><ul><li><a href="https://flaset.ai/docs/">Docs</a></li>${repo ? `<li><a href="${repo}">GitHub</a></li>` : ''}</ul></nav>
</div>
</header>
<main>
<div class="hero">
<h1>${esc(TITLE)}</h1>
<p class="lead">${esc(LEAD)}</p>
</div>

<section class="sec" aria-labelledby="add">
<h2 id="add">Add it</h2>
<div class="sec-body">
<div class="url"><code id="c-url">${url}</code><button class="copy copy-main" type="button" data-copy="c-url" aria-label="Copy the server URL"><span>Copy</span></button></div>
<p class="note">Streamable HTTP, no sign-in.</p>
<div class="ways">
<div class="way">
<h3>Claude Code</h3>
${block('c-claude-code', 'the Claude Code command', `claude mcp add --transport http flaset ${url}`)}
</div>
<div class="way">
<h3>Claude <span>claude.ai and Desktop</span></h3>
<p>Settings → Connectors → Add custom connector, then paste the server URL.</p>
</div>
<div class="way">
<h3>ChatGPT</h3>
<p>Settings → Connectors → Advanced → Developer mode, then create a connector with the server URL.</p>
</div>
<div class="way">
<h3>Cursor <span><code>~/.cursor/mcp.json</code></span></h3>
${block('c-cursor', 'the Cursor config', `{
  "mcpServers": {
    "flaset": {
      "url": "${url}"
    }
  }
}`)}
</div>
</div>
</div>
</section>

<section class="sec" aria-labelledby="tools">
<h2 id="tools">Tools</h2>
<div class="sec-body">
<dl class="tools">
${TOOLS.map(([n, d]) => `<div><dt><code>${n}</code></dt><dd>${esc(d)}</dd></div>`).join('\n')}
</dl>
<p class="note">Flash Deals run on Robinhood Chain today, with more networks to come.</p>
</div>
</section>

<section class="sec" aria-labelledby="more">
<h2 id="more">More</h2>
<ul class="routes">
<li><a href="https://flaset.ai/docs/"><strong>Docs</strong><span>flaset.ai/docs</span></a></li>${repo ? `
<li><a href="${repo}"><strong>GitHub</strong><span>${repoName}</span></a></li>` : ''}
</ul>
</section>
</main>
<footer class="foot"><a href="https://flaset.ai/">flaset.ai</a></footer>
<p id="copied" class="vh" role="status"></p>
<script>${LANDING_SCRIPT}</script>
</body>
</html>
`;
}
export const LANDING_CSS = `@font-face{font-family:"Archivo Display";src:url(https://flaset.ai/assets/fonts/archivo-display.woff2) format("woff2");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"Hanken Grotesk";src:url(https://flaset.ai/assets/fonts/hanken-grotesk-latin-wght-400-700.woff2) format("woff2");font-weight:400 700;font-style:normal;font-display:swap}
@font-face{font-family:"Martian Mono";src:url(https://flaset.ai/assets/fonts/martian-mono.woff2) format("woff2");font-weight:300 700;font-style:normal;font-display:swap}
:root{--paper:oklch(97.3% .018 64.9);--slip:oklch(99.2% .006 75.4);--ink:oklch(20.5% .014 55);--ink-2:oklch(39% .014 55);--muted:oklch(48.5% .013 55);--rule:oklch(90.6% .032 62.8);--rule-2:oklch(85% .043 61.4);--pill:oklch(20.5% .014 55 / .05);--act:oklch(61.6% .203 36.7);--act-down:oklch(57.5% .2 36);--on-act:oklch(99.5% .003 67.8);--display:"Archivo Display",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--body:"Hanken Grotesk",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"Martian Mono",ui-monospace,"SF Mono",Menlo,Consolas,monospace;--gut:clamp(20px,2.2vw + 12px,48px);--shadow-1:0 1px 2px oklch(20.5% .014 55 / .06);--shadow-2:0 1px 2px oklch(20.5% .014 55 / .05),0 14px 34px -14px oklch(20.5% .014 55 / .16);color-scheme:light}
*,*:before,*:after{box-sizing:border-box}
html{background:var(--paper);-webkit-text-size-adjust:100%}
body{margin:0;color:var(--ink);font:400 1.0625rem/1.6 var(--body);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;overflow-x:clip}
h1,h2,h3,p,ul,dl,dd,pre{margin:0}
ul{padding:0;list-style:none}
a{color:inherit}
code{font-family:var(--mono)}
:focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:6px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.top{padding:16px var(--gut) 0}
.bar{display:flex;align-items:center;justify-content:space-between;gap:16px;max-width:1184px;min-height:64px;margin:0 auto;padding:0 10px 0 18px;border-radius:18px;background:var(--slip);box-shadow:0 0 0 1px #1c16110f,var(--shadow-1)}
.lockup{display:inline-flex;align-items:center;gap:12px;min-height:44px;text-decoration:none}
.mark{flex:none}
.wordmark{font:700 1.32rem/1 var(--display);letter-spacing:-.02em}
.bar ul{display:flex;gap:2px}
.bar li a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;font-weight:500;font-size:.9375rem;text-decoration:none}
.bar li a:hover{background:var(--pill)}
main,.foot{max-width:calc(1120px + 2 * var(--gut));margin:0 auto;padding-inline:var(--gut)}
.hero{padding-block:clamp(56px,8vw,120px) clamp(48px,6.5vw,96px)}
h1{max-width:13em;font:700 clamp(2.5rem,1.35rem + 4.6vw,5rem)/.98 var(--display);letter-spacing:-.038em;text-wrap:balance}
.lead{max-width:34em;margin-top:clamp(20px,2.2vw,32px);font-size:clamp(1.13rem,1.03rem + .4vw,1.4rem);line-height:1.45;text-wrap:pretty}
.sec{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;padding-block:clamp(40px,5vw,72px);border-top:1px solid var(--rule)}
h2{font:700 clamp(1.5rem,1.3rem + .8vw,1.875rem)/1.15 var(--display);letter-spacing:-.022em}
.sec-body{min-width:0}
.url{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 14px 14px 24px;border:1px solid var(--rule-2);border-radius:20px;background:var(--slip);box-shadow:var(--shadow-2)}
.url code{min-width:0;font-weight:500;font-size:clamp(1rem,.78rem + 1.05vw,1.4375rem);line-height:1.3;letter-spacing:-.02em;overflow-wrap:anywhere}
.note{margin-top:14px;font-size:.9375rem;line-height:1.5;color:var(--muted)}
.copy{display:none;flex:none;position:relative;align-items:center;justify-content:center;min-width:4.5rem;min-height:2rem;padding:0 .625rem;border:1px solid var(--rule-2);border-radius:8px;background:var(--slip);color:var(--ink);font:500 .8125rem/1 var(--body);cursor:pointer;transition:border-color .14s,background-color .14s}
.js .copy{display:inline-flex}
.copy:before{content:"";position:absolute;inset:-8px -4px}
.copy:hover{border-color:var(--ink)}
.copy-main{min-width:7rem;min-height:48px;padding:0 22px;border-color:transparent;border-radius:12px;background:var(--act);color:var(--on-act);font-weight:700;font-size:1.1875rem;letter-spacing:-.012em;box-shadow:inset 0 1px 0 oklch(100% 0 0 / .24),0 1px 2px oklch(42% .14 37 / .3)}
.copy-main:hover{border-color:transparent;background:var(--act-down)}
.copy-main:before{content:none}
.ways{margin-top:clamp(28px,3.4vw,44px)}
.way{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding-block:22px;border-top:1px solid var(--rule)}
.way:last-child{padding-bottom:0}
h3{font:600 1.0625rem/1.35 var(--body)}
h3 span{display:block;margin-top:2px;font-weight:400;font-size:.875rem;color:var(--muted)}
h3 code{font-size:.75rem}
.way p{max-width:36em;color:var(--ink-2);text-wrap:pretty}
.code{position:relative;border:1px solid var(--rule);border-radius:12px;background:var(--slip)}
.code pre{padding:14px 16px;font-size:.8125rem;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere}
.js .code pre{padding-right:6rem}
.code .copy{position:absolute;top:10px;right:10px}
.tools>div{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding-block:18px;border-top:1px solid var(--rule)}
.tools>div:first-child{padding-top:0;border-top:0}
.tools dt{font-size:.8125rem;font-weight:500;line-height:1.9}
.tools dd{color:var(--ink-2);text-wrap:pretty}
.tools+.note{margin-top:8px;padding-top:18px;border-top:1px solid var(--rule)}
.routes{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.routes a{display:flex;flex-direction:column;gap:6px;height:100%;padding:18px 20px 22px;border:1px solid var(--rule-2);border-radius:20px;background:var(--slip);text-decoration:none;transition:border-color .15s}
.routes a:hover{border-color:var(--ink)}
.routes strong{font:700 1.375rem/1.15 var(--display);letter-spacing:-.015em}
.routes span{font:400 .8125rem/1.5 var(--mono);color:var(--muted);overflow-wrap:anywhere}
.foot{display:flex;padding-block:8px 28px}
.foot a{display:inline-flex;align-items:center;min-height:44px;font-size:.9375rem;color:var(--muted);text-underline-offset:.18em}
.foot a:hover{color:var(--ink)}
@media (max-width:359px){.bar{gap:8px;padding:0 4px 0 12px}.bar li a{padding:0 9px}}
@media (max-width:479px){.url{flex-direction:column;align-items:stretch;gap:14px;padding:20px 16px 16px}.url code{padding-inline:4px}.code pre{font-size:.75rem}.js .code pre{padding:14px 16px 56px}.code .copy{top:auto;bottom:10px}}
@media (min-width:640px){.way{grid-template-columns:11rem minmax(0,1fr);gap:24px;align-items:start}.way h3{padding-top:.7em}.way p{padding-top:.7em}.tools>div{grid-template-columns:11rem minmax(0,1fr);gap:24px;align-items:baseline}.routes{grid-template-columns:1fr 1fr}}
@media (min-width:960px){.sec{grid-template-columns:15rem minmax(0,1fr);gap:48px}.sec>h2{padding-top:.2em}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`;
