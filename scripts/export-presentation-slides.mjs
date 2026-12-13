/**
 * Phase 9.2 — Export executive presentations as true slide-layout PDFs
 * (landscape, one slide per page) from presentation/slide-*.md sources.
 */
import { chromium } from 'playwright';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHtml } from './lib/pdf-export-common.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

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
];

function slideBodyHtml(md) {
  const lines = md.split(/\r?\n/);
  const html = [];
  let inList = false;
  const close = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };
  for (const line of lines) {
    if (/^#\s+/.test(line)) {
      close();
      html.push(`<h1>${escapeHtml(line.replace(/^#\s+/, ''))}</h1>`);
    } else if (/^##\s+/.test(line)) {
      close();
      html.push(`<h2>${escapeHtml(line.replace(/^##\s+/, ''))}</h2>`);
    } else if (/^[-*]\s+/.test(line)) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${escapeHtml(line.replace(/^[-*]\s+/, ''))}</li>`);
    } else if (line.startsWith('|')) {
      close();
      html.push(`<div class="row">${escapeHtml(line)}</div>`);
    } else if (line.trim() === '' || line.startsWith('>')) {
      close();
    } else {
      close();
      html.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  close();
  return html.join('\n');
}

async function exportDeck(deck) {
  const slideDir = path.join(root, deck.dir);
  const files = (await readdir(slideDir))
    .filter((f) => /^slide-\d+\.md$/.test(f))
    .sort();
  const sections = [];
  for (let i = 0; i < files.length; i++) {
    const md = await readFile(path.join(slideDir, files[i]), 'utf8');
    sections.push(`<section class="slide"><div class="chrome"><span>OpenscienceAI</span><span>${escapeHtml(deck.id)} · ${i + 1}/${files.length}</span></div>${slideBodyHtml(md)}<div class="foot">${escapeHtml(deck.banner)}</div></section>`);
  }
  const html = `<!doctype html><html><head><meta charset="utf-8"/><title>${escapeHtml(deck.title)}</title>
  <style>
    @page { size: 13.333in 7.5in; margin: 0; }
    html, body { margin: 0; padding: 0; }
    .slide { width: 13.333in; height: 7.5in; padding: 0.55in 0.7in 0.7in; box-sizing: border-box; page-break-after: always; position: relative;
      font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif; color: #111; background: linear-gradient(160deg,#f8fafc 0%,#eef2ff 55%,#f8fafc 100%); }
    .slide:last-child { page-break-after: auto; }
    .chrome { display:flex; justify-content:space-between; font-size: 11pt; color: #64748b; margin-bottom: 0.25in; border-bottom: 3px solid ${deck.accent}; padding-bottom: 8px; }
    h1 { font-size: 28pt; margin: 0.1in 0 0.25in; color: ${deck.accent}; }
    h2 { font-size: 18pt; margin: 0.15in 0; }
    p, li { font-size: 16pt; line-height: 1.35; }
    ul { margin: 0.1in 0 0.1in 0.35in; }
    li { margin: 0.08in 0; }
    .row { font-family: ui-monospace, monospace; font-size: 12pt; background: #fff; border: 1px solid #cbd5e1; padding: 4px 8px; margin: 2px 0; }
    .foot { position: absolute; left: 0.7in; right: 0.7in; bottom: 0.35in; font-size: 10pt; color: #64748b; }
  </style></head><body>${sections.join('\n')}</body></html>`;

  const outPath = path.join(root, deck.out);
  await mkdir(path.dirname(outPath), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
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
  // Touch presentation READMEs note
  for (const deck of decks) {
    const readme = path.join(root, deck.dir, 'README.md');
    try {
      let text = await readFile(readme, 'utf8');
      if (!text.includes('Executive-Presentation-Slides.pdf')) {
        text += `\n\n## Slide-layout PDF (Phase 9.2)\n\nLandscape one-slide-per-page export: \`../exports/${path.basename(deck.out)}\` via \`npm run export:presentation-slides\`.\nMarkdown slide files remain the editable source.\n`;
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
