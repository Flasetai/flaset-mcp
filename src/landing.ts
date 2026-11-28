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
const way = (o: {
    name: string;
    sub?: string;
    code?: [
        string,
        string,
        string
    ];
    text?: string;
}) => `<div class="way">
<div class="way-head"><h3>${o.name}${o.sub ? ` <span>${o.sub}</span>` : ''}</h3>${o.code ? copy(o.code[0], o.code[1]) : ''}</div>
${o.code ? `<pre><code id="${o.code[0]}">${o.code[2]}</code></pre>` : `<p>${o.text}</p>`}
</div>`;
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
<div class="url"><code id="c-url">${url}</code><p class="hint">Streamable HTTP, no sign-in.</p>${copy('c-url', 'the server URL', true)}</div>
<div class="ways">
<div class="ways-col">
${way({ name: 'Claude Code', code: ['c-claude-code', 'the Claude Code command', `claude mcp add --transport http flaset ${url}`] })}
${way({ name: 'Cursor', sub: '<code>~/.cursor/mcp.json</code>', code: ['c-cursor', 'the Cursor config', `{
  "mcpServers": {
    "flaset": {
      "url": "${url}"
    }
  }
}`] })}
</div>
<div class="ways-col">
${way({ name: 'Claude', sub: 'claude.ai and Desktop', text: 'Settings → Connectors → Add custom connector, then paste the server URL.' })}
${way({ name: 'ChatGPT', text: 'Settings → Connectors → Advanced → Developer mode, then create a connector with the server URL.' })}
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
.mcp .hero{padding-top:clamp(36px,7vw,96px);text-align:center}
.mcp h1{font-size:clamp(2.6rem,1.5rem + 3.6vw,4.4rem);text-wrap:balance}
.mcp .lead{max-width:46rem;margin:16px auto 0;color:var(--ink-2);font-size:var(--text-lead);line-height:1.45;text-wrap:balance}
.mcp .sec{margin-top:clamp(40px,4.4vw,64px)}
.mcp h2{margin-bottom:clamp(16px,1.8vw,22px);font-size:var(--text-title);line-height:1.15;letter-spacing:-.022em}
.mcp .url{display:flex;align-items:center;gap:16px;padding:14px 14px 14px 24px;border:1px solid var(--rule-strong);border-radius:var(--r-panel);background:var(--slip);box-shadow:var(--shadow-2)}
.mcp .url code{min-width:0;margin-right:auto;font-weight:500;font-size:clamp(1rem,.78rem + 1.05vw,1.4375rem);line-height:1.3;letter-spacing:-.02em}
.mcp .hint{font-size:var(--text-small);line-height:1.5;color:var(--muted)}
.mcp [data-copy]{display:none;flex:none;cursor:pointer}
.js .mcp [data-copy]{display:inline-flex}
.mcp .url .btn{min-width:6.75rem}
.mcp .way .btn{min-width:5.25rem}
.mcp .ways,.mcp .ways-col{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.mcp .ways{margin-top:12px}
.mcp .way{display:flex;flex-direction:column;gap:10px;min-width:0;padding:18px 20px 20px;border:1px solid var(--rule-strong);border-radius:var(--r-panel);background:var(--slip)}
.mcp .way-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.js .mcp .way-head:has(.btn){min-height:44px;margin:-6px -8px 0 0}
.js .mcp .way-head:has(.btn) h3{padding-top:6px}
.mcp h3{font:600 1.0625rem/1.35 var(--font-body);letter-spacing:0}
.mcp h3 span{display:block;margin-top:2px;font-weight:400;font-size:.875rem;color:var(--muted)}
.mcp h3 code{font-size:.75rem}
.mcp .way p{color:var(--ink-2);text-wrap:pretty}
.mcp .way pre{font-size:.8125rem;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}
.mcp .tools{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;padding:22px 20px 24px;border-radius:var(--r-panel);background:var(--paper-2)}
.mcp .tools dt{font-size:.8125rem;font-weight:500;line-height:1.9}
.mcp .tools dd{margin-top:2px;color:var(--ink-2);text-wrap:pretty}
.mcp .tools+.hint{margin-top:12px}
.mcp .routes{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.mcp .routes a{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 16px;height:100%;padding:16px 20px 18px;border:1px solid var(--rule-strong);border-radius:var(--r-panel);background:var(--slip);color:var(--ink);text-decoration:none;transition:border-color .15s}
.mcp .routes a:hover{border-color:var(--ink)}
.mcp .routes a:focus-visible{border-color:var(--ink);background:var(--paper-2)}
.mcp .routes strong{font:700 1.375rem/1.15 var(--font-display);letter-spacing:-.015em}
.mcp .routes span{font:400 .8125rem/1.5 var(--font-mono);color:var(--muted);overflow-wrap:anywhere}
@media (max-width:639px){.mcp .url{flex-direction:column;align-items:stretch;gap:10px;padding:20px 16px 16px}.mcp .url code,.mcp .url .hint{padding-inline:4px}.mcp .url .btn{margin-top:4px}.mcp .way pre{font-size:.75rem}}
@media (min-width:640px){.mcp .tools{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 32px;padding:28px 28px 30px}.mcp .routes{grid-template-columns:1fr 1fr}}
@media (min-width:860px){.mcp .ways{grid-template-columns:repeat(2,minmax(0,1fr))}.mcp .ways-col{grid-auto-rows:auto}.mcp .ways-col:last-child{grid-auto-rows:1fr}}
@media (min-width:1000px){.mcp .tools{grid-template-columns:repeat(3,minmax(0,1fr));gap:30px 40px;padding:32px 32px 34px}}
`;
export const LANDING_CSS = SITE_BASE_CSS + PAGE_CSS;
