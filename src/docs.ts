import index from './docs-index.json' with { type: 'json' };
import type { ToolAnswer } from './deals.ts';
interface Entry {
    page: string;
    heading: string;
    url: string;
    text: string;
}
const ENTRIES: Entry[] = (index as {
    entries: Entry[];
}).entries;
const STOP = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'for', 'is', 'it', 'how', 'what', 'do', 'does', 'i', 'can', 'my', 'with', 'be', 'are']);
const words = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s-]/gu, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
const PREP = ENTRIES.map((e) => ({ e, h: words(e.heading), p: words(e.page), t: words(e.text) }));
function snippet(text: string, q: string[]): string {
    const low = text.toLowerCase();
    const at = q.map((w) => low.indexOf(w)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
    const from = Math.max(0, at - 120);
    const s = text.slice(from, from + 420);
    return `${from > 0 ? '…' : ''}${s}${from + 420 < text.length ? '…' : ''}`;
}
export function searchDocs(query: string, limit = 5): ToolAnswer {
    const q = [...new Set(words(query))].slice(0, 12);
    if (!q.length)
        return { ok: false, summary: 'Give a few words to search for.' };
    const scored = PREP.map(({ e, h, p, t }) => {
        let s = 0;
        for (const w of q) {
            const pre = (x: string) => x === w || (w.length > 3 && x.startsWith(w));
            if (h.some(pre))
                s += 6;
            if (p.some(pre))
                s += 3;
            s += Math.min(4, t.filter(pre).length);
        }
        if (s > 0 && /deal/i.test(e.page))
            s += 0.5;
        return { e, s };
    }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, Math.min(10, Math.max(1, limit)));
    if (!scored.length)
        return { ok: true, summary: `Nothing in the docs for “${query.slice(0, 80)}”. All docs: https://flaset.ai/docs/`, data: { results: [] } };
    const results = scored.map(({ e }) => ({ page: e.page, section: e.heading, url: e.url, excerpt: snippet(e.text, q) }));
    return {
        ok: true,
        summary: results.map((r) => `${r.page} · ${r.section}\n${r.url}\n${r.excerpt}`).join('\n\n'),
        data: { results },
    };
}
