/**
 * Sanitized PDF export for FoodOps documentation (reference artifacts).
 * Uses Playwright Chromium print-to-PDF. No confidential source materials.
 */
import { chromium } from 'playwright';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const foodops = path.join(root, 'case-studies/hospitality-operations/foodops');
const outDir = path.join(foodops, 'exports');

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Minimal markdown → HTML (headings, lists, code fences, paragraphs). */
function mdToHtml(md, title) {
  const lines = md.split(/\r?\n/);
  const html = [];
  let inCode = false;
  let inList = false;
  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };
  for (const line of lines) {
    if (line.startsWith('```')) {
      closeList();
      if (!inCode) {
        html.push('<pre><code>');
        inCode = true;
      } else {
        html.push('</code></pre>');
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      html.push(`${escapeHtml(line)}\n`);
      continue;
    }
    if (/^#\s+/.test(line)) {
      closeList();
      html.push(`<h1>${escapeHtml(line.replace(/^#\s+/, ''))}</h1>`);
    } else if (/^##\s+/.test(line)) {
      closeList();
      html.push(`<h2>${escapeHtml(line.replace(/^##\s+/, ''))}</h2>`);
    } else if (/^###\s+/.test(line)) {
      closeList();
      html.push(`<h3>${escapeHtml(line.replace(/^###\s+/, ''))}</h3>`);
    } else if (/^[-*]\s+/.test(line)) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${escapeHtml(line.replace(/^[-*]\s+/, ''))}</li>`);
    } else if (/^\d+\.\s+/.test(line)) {
      closeList();
      html.push(`<p>${escapeHtml(line)}</p>`);
    } else if (line.trim() === '') {
      closeList();
    } else if (line.startsWith('|')) {
      closeList();
      html.push(`<pre>${escapeHtml(line)}</pre>`);
    } else {
      closeList();
      html.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  closeList();
  return `<!doctype html><html><head><meta charset="utf-8"/><title>${escapeHtml(title)}</title>
  <style>
    body{font-family:Georgia,serif;font-size:11pt;line-height:1.45;color:#111;margin:24px;}
    h1{font-size:18pt;border-bottom:1px solid #999;padding-bottom:4px;}
    h2{font-size:14pt;margin-top:1.2em;}
    h3{font-size:12pt;}
    pre{background:#f4f4f4;padding:8px;font-size:9pt;white-space:pre-wrap;}
    .banner{background:#fff3cd;border:1px solid #856404;padding:8px;margin-bottom:16px;font-size:10pt;}
    .page-break{page-break-before:always;}
  </style></head><body>
  <div class="banner"><strong>OpenscienceAI / FoodOps 365</strong> — Sanitized reference documentation. Synthetic data only. Not a live Microsoft tenant deployment. No client identity.</div>
  ${html.join('\n')}
  </body></html>`;
}

async function concatMarkdown(files, heading) {
  const parts = [`# ${heading}\n`];
  for (const f of files) {
    const text = await readFile(f, 'utf8');
    parts.push(`\n\n---\n\n${text}`);
  }
  return parts.join('\n');
}

async function printPdf(html, pdfPath) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
  });
  await browser.close();
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const playbookDir = path.join(foodops, 'implementation/playbook');
  const chapters = (await readdir(playbookDir))
    .filter((f) => /^chapter-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(playbookDir, f));
  const playbookMd = await concatMarkdown(chapters, 'FoodOps Technical Implementation Playbook');
  await writeFile(path.join(outDir, 'FoodOps-Technical-Implementation-Playbook.md'), playbookMd);
  await printPdf(
    mdToHtml(playbookMd, 'FoodOps Technical Implementation Playbook'),
    path.join(outDir, 'FoodOps-Technical-Implementation-Playbook.pdf')
  );

  const slideDir = path.join(foodops, 'presentation');
  const slides = (await readdir(slideDir))
    .filter((f) => /^slide-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(slideDir, f));
  const slidesMd = await concatMarkdown(slides, 'FoodOps Executive Presentation');
  await writeFile(path.join(outDir, 'FoodOps-Executive-Presentation.md'), slidesMd);
  await printPdf(
    mdToHtml(slidesMd, 'FoodOps Executive Presentation'),
    path.join(outDir, 'FoodOps-Executive-Presentation.pdf')
  );

  const pmDir = path.join(foodops, 'project-management');
  const pmFiles = (await readdir(pmDir))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => path.join(pmDir, f));
  // Include key process/research companions in the PM dossier PDF
  const extras = [
    path.join(foodops, 'processes/sipoc.md'),
    path.join(foodops, 'processes/as-is-to-be.md'),
    path.join(foodops, 'processes/bpmn.md'),
    path.join(foodops, 'research/dmaic-plan.md'),
    path.join(foodops, 'validation/pilot-gates.md'),
    path.join(foodops, 'validation/uat-acceptance.md'),
  ];
  const dossierMd = await concatMarkdown([...pmFiles, ...extras], 'FoodOps Project Management Dossier');
  await writeFile(path.join(outDir, 'FoodOps-Project-Management-Dossier.md'), dossierMd);
  await printPdf(
    mdToHtml(dossierMd, 'FoodOps Project Management Dossier'),
    path.join(outDir, 'FoodOps-Project-Management-Dossier.pdf')
  );

  await writeFile(
    path.join(outDir, 'README.md'),
    `# FoodOps sanitized PDF exports

Generated by \`npm run export:foodops-pdfs\` using Playwright print-to-PDF.

| Artifact | PDF | Editable source |
|----------|-----|-----------------|
| Executive Presentation | FoodOps-Executive-Presentation.pdf | presentation/slide-*.md + concatenated .md |
| Technical Playbook | FoodOps-Technical-Implementation-Playbook.pdf | implementation/playbook/chapter-*.md |
| Project Management Dossier | FoodOps-Project-Management-Dossier.pdf | project-management/*.md (+ process companions) |

**Classification:** Sanitized reference documentation. No client identity. Not production deployment evidence.
`
  );

  console.log('Wrote PDFs to', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
