/**
 * Phase 9.3 — Executive presentations as visual slide-layout PDFs
 * (landscape, one slide per page) — not Markdown paragraphs in landscape.
 */
import { chromium } from 'playwright';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHtml, inlineMd } from './lib/pdf-export-common.mjs';

function isTableSep(line) {
  return /^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/.test(line);
}
function parseRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const decks = [
  {
    id: 'FOPS',
    dir: 'case-studies/hospitality-operations/foodops/presentation',
    out: 'case-studies/hospitality-operations/foodops/exports/FoodOps-Executive-Presentation-Slides.pdf',
    title: 'FoodOps 365 — Executive Presentation',
    accent: '#854d0e',
    banner: 'Synthetic reference · Not a live Microsoft tenant · No client identity',
  },
  {
    id: 'WH',
    dir: 'case-studies/warehouse-operations/presentation',
    out: 'case-studies/warehouse-operations/exports/Warehouse-Executive-Presentation-Slides.pdf',
    title: 'AI-Augmented Warehouse Operations — Executive Presentation',
    accent: '#0f766e',
    banner: 'Synthetic lab · Anonymized immersion · Not a live WMS deployment',
  },
  {
    id: 'EO',
    dir: 'case-studies/enterprise-operations/presentation',
    out: 'case-studies/enterprise-operations/exports/Enterprise-Executive-Presentation-Slides.pdf',
    title: 'AI-Native Enterprise Operations — Executive Presentation',
    accent: '#1e3a5f',
    banner: 'Strategic proposal reconstruction · Not corporate-approved · TARGET mappings only',
  },
  {
    id: 'DBH',
    dir: 'case-studies/digital-business-hub/presentation',
    out: 'case-studies/digital-business-hub/exports/Hub-Executive-Presentation-Slides.pdf',
    title: 'Digital Business Operations Hub — Executive Presentation',
    accent: '#0f4c5c',
    banner: 'Client Helix · Workspace-first consulting design · Not a live deployment · Synthetic figures only',
  },
];

function slideBodyHtml(md) {
  const lines = md.split(/\r?\n/);
  const html = [];
  let inList = false;
  let inCode = false;
  let codeLang = '';
  let codeBuf = [];
  let i = 0;
  const close = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };
  const flushCode = () => {
    const body = codeBuf.join('\n');
    if (codeLang === 'mermaid') {
      html.push(`<div class="mermaid">${escapeHtml(body)}</div>`);
    } else {
      html.push(
        `<pre><code class="lang-${escapeHtml(codeLang)}">${escapeHtml(body)}</code></pre>`
      );
    }
    codeBuf = [];
    codeLang = '';
    inCode = false;
  };
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('```')) {
      if (!inCode) {
        close();
        inCode = true;
        codeLang = line.slice(3).trim().toLowerCase();
        codeBuf = [];
      } else {
        flushCode();
      }
      i += 1;
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      i += 1;
      continue;
    }
    if (/^#\s+/.test(line)) {
      close();
      html.push(`<h1>${inlineMd(line.replace(/^#\s+/, ''))}</h1>`);
    } else if (/^##\s+/.test(line)) {
      close();
      html.push(`<h2>${inlineMd(line.replace(/^##\s+/, ''))}</h2>`);
    } else if (line.trim().startsWith('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      close();
      const header = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && !isTableSep(lines[i])) {
        rows.push(parseRow(lines[i]));
        i += 1;
      }
      html.push('<table class="slide-table"><thead><tr>' + header.map((c) => `<th>${inlineMd(c)}</th>`).join('') + '</tr></thead><tbody>');
      for (const row of rows) {
        html.push('<tr>' + row.map((c) => `<td>${inlineMd(c)}</td>`).join('') + '</tr>');
      }
      html.push('</tbody></table>');
      continue;
    } else if (/^[-*]\s+/.test(line)) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${inlineMd(line.replace(/^[-*]\s+/, ''))}</li>`);
    } else if (line.trim() === '' || line.startsWith('>')) {
      close();
    } else if (line.trim()) {
      close();
      html.push(`<p>${inlineMd(line)}</p>`);
    }
    i += 1;
  }
  close();
  return html.join('\n');
}

async function exportDeck(deck) {
  const slideDir = path.join(root, deck.dir);
  const files = (await readdir(slideDir)).filter((f) => /^slide-\d+\.md$/.test(f)).sort();
  const sections = [];
  for (let i = 0; i < files.length; i++) {
    const md = await readFile(path.join(slideDir, files[i]), 'utf8');
    sections.push(
      `<section class="slide">
        <div class="accent-bar"></div>
        <div class="chrome"><span>OpenscienceAI</span><span>${escapeHtml(deck.id)} · ${i + 1}/${files.length}</span></div>
        <div class="body">${slideBodyHtml(md)}</div>
        <div class="foot">${escapeHtml(deck.banner)}</div>
      </section>`
    );
  }
  const html = `<!doctype html><html><head><meta charset="utf-8"/><title>${escapeHtml(deck.title)}</title>
  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
    mermaid.initialize({ startOnLoad: true, theme: 'neutral', securityLevel: 'strict', flowchart: { curve: 'basis' } });
  </script>
  <style>
    @page { size: 13.333in 7.5in; margin: 0; }
    html, body { margin: 0; padding: 0; }
    .slide {
      width: 13.333in; height: 7.5in; box-sizing: border-box; page-break-after: always; position: relative;
      padding: 0.45in 0.75in 0.65in 0.75in;
      font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif; color: #0f172a;
      background:
        radial-gradient(ellipse at 100% 0%, color-mix(in srgb, ${deck.accent} 18%, white) 0%, transparent 55%),
        linear-gradient(165deg, #ffffff 0%, #f8fafc 45%, #eef2ff 100%);
    }
    .slide:last-child { page-break-after: auto; }
    .accent-bar { position:absolute; left:0; top:0; bottom:0; width: 0.14in; background: ${deck.accent}; }
    .chrome { display:flex; justify-content:space-between; font-size: 11pt; color: #64748b; margin-bottom: 0.2in;
      border-bottom: 2px solid ${deck.accent}; padding-bottom: 8px; }
    .body { max-height: 5.9in; overflow: hidden; }
    h1 { font-size: 30pt; margin: 0.08in 0 0.22in; color: ${deck.accent}; letter-spacing: -0.02em; line-height: 1.15; }
    h2 { font-size: 18pt; margin: 0.12in 0 0.1in; color: #1e293b; }
    p, li { font-size: 15.5pt; line-height: 1.32; }
    ul { margin: 0.08in 0 0.08in 0.3in; columns: 1; }
    li { margin: 0.07in 0; break-inside: avoid; }
    .slide-table { width: 100%; border-collapse: collapse; margin: 0.15in 0; font-size: 13pt; background: #fff;
      box-shadow: 0 1px 2px rgba(15,23,42,0.06); }
    .slide-table th, .slide-table td { border: 1px solid #cbd5e1; padding: 7px 10px; text-align: left; }
    .slide-table th { background: color-mix(in srgb, ${deck.accent} 12%, white); color: #0f172a; }
    .mermaid { margin: 0.08in 0 0.05in; text-align: center; }
    .mermaid svg { max-width: 100%; max-height: 4.35in; height: auto; }
    pre { font-size: 11pt; background: #f1f5f9; padding: 8px; white-space: pre-wrap; margin: 0.1in 0; }
    .foot { position: absolute; left: 0.75in; right: 0.75in; bottom: 0.28in; font-size: 10pt; color: #64748b; }
  </style></head><body>${sections.join('\n')}</body></html>`;

  const outPath = path.join(root, deck.out);
  await mkdir(path.dirname(outPath), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  try {
    await page.waitForFunction(
      () =>
        !document.querySelector('.mermaid:not([data-processed])') ||
        document.querySelectorAll('.mermaid svg').length > 0,
      { timeout: 12000 }
    );
  } catch {
    /* no mermaid or CDN blocked */
  }
  await page.pdf({
    path: outPath,
    width: '13.333in',
    height: '7.5in',
    printBackground: true,
    margin: { top: '0', bottom: '0', left: '0', right: '0' },
  });
  await browser.close();
  console.log('Wrote', outPath);
}

async function main() {
  for (const deck of decks) await exportDeck(deck);
  for (const deck of decks) {
    const readme = path.join(root, deck.dir, 'README.md');
    try {
      let text = await readFile(readme, 'utf8');
      if (!text.includes('Executive-Presentation-Slides.pdf')) {
        text += `\n\n## Slide-layout PDF (Phase 9.3)\n\nLandscape one-slide-per-page export: \`../exports/${path.basename(deck.out)}\` via \`npm run export:presentation-slides\`.\nMarkdown slide files remain the editable source.\n`;
        await writeFile(readme, text);
      }
    } catch {
      /* optional */
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
