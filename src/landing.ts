import { SITE_BASE_CSS, SITE_FOOTER, SITE_HEADER, SITE_SPRITE } from './landing-site.ts';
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
export const LANDING_SCRIPT = `(()=>{document.documentElement.classList.add("js");const s=e=>{const t=e.viewTransition;t&&(t.ready.catch(()=>{}),t.finished.catch(()=>{}),t.updateCallbackDone.catch(()=>{}))};addEventListener("pageswap",s),addEventListener("pagereveal",s),addEventListener("unhandledrejection",e=>{/Transition was (aborted|skipped)/.test(e.reason?.message??"")&&e.preventDefault()});var f=document.querySelector("[data-header]");if(f){let t=null,n=()=>{let e=scrollY>6;e!==t&&(t=e,f.toggleAttribute("data-stuck",e))};addEventListener("scroll",n,{passive:!0}),n()}var o=document.querySelector("[data-menu]");if(o&&f){let t=o.querySelector("summary"),n=[document.getElementById("main"),document.querySelector(".site-footer")].filter(Boolean),e=()=>{document.documentElement.style.setProperty("overflow",o.open?"hidden":""),f.toggleAttribute("data-menu-open",o.open);for(let r of n)r.inert=o.open},a=()=>{o.open=!1,e()},s=r=>{o.open&&(r&&t.focus(),a())};o.addEventListener("toggle",e),t.addEventListener("click",r=>{o.open&&(r.preventDefault(),s(!1))}),document.addEventListener("keydown",r=>{if(!o.open)return;if(r.key==="Escape"){s(!0);return}if(r.key!=="Tab")return;let u=[...f.querySelectorAll("a[href], summary, .menu-res-btn")].filter(g=>g.getClientRects().length&&!g.closest("[inert]")),p=u[0],y=u[u.length-1],v=document.activeElement;f.contains(v)?r.shiftKey&&v===p?(r.preventDefault(),y.focus()):!r.shiftKey&&v===y&&(r.preventDefault(),p.focus()):(r.preventDefault(),(r.shiftKey?y:p).focus())}),o.querySelectorAll("a").forEach(r=>r.addEventListener("click",a)),o.querySelector("[data-menu-veil]")?.addEventListener("click",r=>{r.target===r.currentTarget&&s(!1)}),addEventListener("pageshow",r=>{r.persisted&&o.open&&a()}),matchMedia("(min-width: 62.01rem)").addEventListener("change",r=>{r.matches&&o.open&&a()});let i=o.querySelector(".menu-res-btn"),m=i&&document.getElementById(i.getAttribute("aria-controls"));if(m){let r=u=>{i.setAttribute("aria-expanded",String(u)),m.inert=!u};r(!1),i.addEventListener("click",()=>r(i.getAttribute("aria-expanded")!=="true")),o.addEventListener("toggle",()=>{o.open||r(!1)})}}document.addEventListener("click",async t=>{let n=t.target.closest?.("[data-copy]");if(!n)return;let e=n.getAttribute("data-copy")??"",a=(document.getElementById(e)?.textContent??e).trim();if(!a)return;try{await navigator.clipboard.writeText(a)}catch{return}let s=n.querySelector("[data-copy-label]")??n,i=s.textContent;s.textContent="Copied",setTimeout(()=>{s.textContent=i},1200);let m=document.querySelector("[data-copy-status]");m&&(m.textContent="Copied "+a)});var c=document.querySelector(".nav-res-btn"),l=c&&document.getElementById(c.getAttribute("aria-controls"));if(l){let t=()=>c.getAttribute("aria-expanded")==="true",n=(e,a)=>{c.setAttribute("aria-expanded",String(e)),l.toggleAttribute("data-open",e),a&&(e?l.querySelector("a"):c).focus()};c.addEventListener("click",()=>n(!t())),c.addEventListener("keydown",e=>{e.key==="ArrowDown"&&(e.preventDefault(),n(!0,!0))}),l.addEventListener("keydown",e=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();let a=[...l.querySelectorAll("a")],s=a.indexOf(document.activeElement);a[(s+(e.key==="ArrowDown"?1:a.length-1))%a.length].focus()}),document.addEventListener("keydown",e=>{e.key==="Escape"&&t()&&n(!1,!0)}),document.addEventListener("click",e=>{t()&&!e.target.closest?.(".nav-res, .res-panel")&&n(!1)}),l.addEventListener("focusout",e=>{t()&&!l.contains(e.relatedTarget)&&e.relatedTarget!==c&&n(!1)})}})();`;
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
const copy = (id: string, what: string, main = false) => `<button class="btn ${main ? 'btn-primary' : 'btn-line'} btn-sm" type="button" data-copy="${id}" aria-label="Copy ${what}"><span class="btn-text" data-copy-label>Copy</span>${main ? '<span class="btn-on"></span>' : ''}</button>`;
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
<meta name="theme-color" content="#fff4ea">
<meta name="color-scheme" content="light">
<link rel="icon" href="https://flaset.ai/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/mcp/style.css?v=${stamp(LANDING_CSS)}">
</head>
<body class="page-mcp">
<a class="skip" href="#main">Skip to content</a>
${SITE_SPRITE}
${SITE_HEADER}
<main id="main" class="mcp">
<div class="hero">
<h1>${esc(TITLE)}</h1>
<p class="lead">${esc(LEAD)}</p>
</div>

<section class="sec" aria-labelledby="add">
<h2 id="add">Add it</h2>
<div class="sec-body">
<div class="url"><code id="c-url">${url}</code>${copy('c-url', 'the server URL', true)}</div>
<p class="hint">Streamable HTTP, no sign-in.</p>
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
<p class="hint">Flash Deals run on Robinhood Chain today, with more networks to come.</p>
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
${SITE_FOOTER}
<p class="vh" role="status" data-copy-status></p>
<script>${LANDING_SCRIPT}</script>
</body>
</html>
`;
}
const PAGE_CSS = `
.mcp{width:100%;max-width:var(--bar-max);margin-inline:auto;padding-inline:var(--bar-gut)}
.mcp :is(h1,h2,h3,p,ul,dl,dd,pre){margin:0}
.mcp ul{list-style:none}
.mcp code{font-family:var(--font-mono);font-size:inherit}
.mcp .hero{padding-block:clamp(48px,7vw,104px) clamp(48px,6.5vw,96px)}
.mcp h1{max-width:13em;font-size:clamp(2.5rem,1.35rem + 4.6vw,5rem);text-wrap:balance}
.mcp .lead{max-width:34em;color:var(--ink);margin-top:clamp(20px,2.2vw,32px);font-size:var(--text-lead);line-height:1.45;text-wrap:pretty}
.mcp .sec{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;padding-block:clamp(40px,5vw,72px);border-top:1px solid var(--rule)}
.mcp .sec:last-child{padding-bottom:0}
.mcp h2{font-size:clamp(1.5rem,1.3rem + .8vw,1.875rem);line-height:1.15;letter-spacing:-.022em}
.mcp .sec-body{min-width:0}
.mcp .url{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 14px 14px 24px;border:1px solid var(--rule-strong);border-radius:var(--r-panel);background:var(--slip);box-shadow:var(--shadow-2)}
.mcp .url code{min-width:0;font-weight:500;font-size:clamp(1rem,.78rem + 1.05vw,1.4375rem);line-height:1.3;letter-spacing:-.02em}
.mcp .hint{margin-top:14px;font-size:var(--text-small);line-height:1.5;color:var(--muted)}
.mcp [data-copy]{display:none;flex:none;cursor:pointer}
.js .mcp [data-copy]{display:inline-flex}
.mcp .url .btn{min-width:6.75rem}
.mcp .code .btn{min-width:5.25rem;margin:7px 7px 7px 0}
.mcp .ways{margin-top:clamp(28px,3.4vw,44px)}
.mcp .way{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding-block:22px;border-top:1px solid var(--rule)}
.mcp .way:last-child{padding-bottom:0}
.mcp h3{font:600 1.0625rem/1.35 var(--font-body);letter-spacing:0}
.mcp h3 span{display:block;margin-top:2px;font-weight:400;font-size:.875rem;color:var(--muted)}
.mcp h3 code{font-size:.75rem}
.mcp .way p{max-width:36em;color:var(--ink-2);text-wrap:pretty}
.mcp .code{display:flex;align-items:flex-start;border:1px solid var(--rule);border-radius:var(--r-control);background:var(--slip)}
.mcp .code pre{flex:1 1 0;min-width:0;padding:17px 16px;font-size:.8125rem;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere}
.mcp .tools>div{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding-block:18px;border-top:1px solid var(--rule)}
.mcp .tools>div:first-child{padding-top:0;border-top:0}
.mcp .tools dt{font-size:.8125rem;font-weight:500;line-height:1.9}
.mcp .tools dd{color:var(--ink-2);text-wrap:pretty}
.mcp .tools+.hint{margin-top:8px;padding-top:18px;border-top:1px solid var(--rule)}
.mcp .routes{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.mcp .routes a{display:flex;flex-direction:column;gap:6px;height:100%;padding:18px 20px 22px;border:1px solid var(--rule-strong);border-radius:var(--r-panel);background:var(--slip);color:var(--ink);text-decoration:none;transition:border-color .15s}
.mcp .routes a:hover{border-color:var(--ink)}
.mcp .routes a:focus-visible{border-color:var(--ink);background:var(--paper-2)}
.mcp .routes strong{font:700 1.375rem/1.15 var(--font-display);letter-spacing:-.015em}
.mcp .routes span{font:400 .8125rem/1.5 var(--font-mono);color:var(--muted);overflow-wrap:anywhere}
@media (max-width:479px){.mcp .url{flex-direction:column;align-items:stretch;gap:14px;padding:20px 16px 16px}.mcp .url code{padding-inline:4px}.mcp .code{flex-direction:column;align-items:flex-end}.mcp .code pre{flex:none;width:100%;padding-bottom:6px;font-size:.75rem}.mcp .code .btn{margin:0 7px 7px 0}}
@media (min-width:640px){.mcp .way{grid-template-columns:11rem minmax(0,1fr);gap:24px;align-items:start}.mcp .way h3{padding-top:1.05em}.mcp .way p{padding-top:1.05em}.mcp .tools>div{grid-template-columns:11rem minmax(0,1fr);gap:24px;align-items:baseline}.mcp .routes{grid-template-columns:1fr 1fr}}
@media (min-width:960px){.mcp .sec{grid-template-columns:15rem minmax(0,1fr);gap:48px}.mcp .sec>h2{padding-top:.2em}}
`;
export const LANDING_CSS = SITE_BASE_CSS + PAGE_CSS;
