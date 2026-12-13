/**
 * Sanitized PDF export for Warehouse Operations documentation.
 * Uses Playwright Chromium print-to-PDF. No confidential source materials.
 */
import { chromium } from 'playwright';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const warehouse = path.join(root, 'case-studies/warehouse-operations');
const outDir = path.join(warehouse, 'exports');

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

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
    .banner{background:#e6fffa;border:1px solid #0f766e;padding:8px;margin-bottom:16px;font-size:10pt;}
  </style></head><body>
  <div class="banner"><strong>OpenscienceAI / AI-Augmented Warehouse Operations</strong> — Sanitized reference documentation. Synthetic data only. Independent field-based concept (August 2026 immersion, anonymized). Not a live WMS/WES/WCS deployment. No employer/client/facility identity.</div>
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

  const slideDir = path.join(warehouse, 'presentation');
  const slides = (await readdir(slideDir))
    .filter((f) => /^slide-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(slideDir, f));
  const slidesMd = await concatMarkdown(slides, 'Warehouse Operations — Executive Presentation');
  await writeFile(path.join(outDir, 'Warehouse-Executive-Presentation.md'), slidesMd);
  await printPdf(
    mdToHtml(slidesMd, 'Warehouse Operations — Executive Presentation'),
    path.join(outDir, 'Warehouse-Executive-Presentation.pdf')
  );

  const blueprintParts = [
    path.join(warehouse, 'research/field-blueprint.md'),
    path.join(warehouse, 'architecture/overview.md'),
    path.join(warehouse, 'architecture/autonomy-model.md'),
    path.join(warehouse, 'architecture/data-model.md'),
    path.join(warehouse, 'architecture/c4-context.md'),
    path.join(warehouse, 'governance/responsible-ai.md'),
  ];
  const playbookDir = path.join(warehouse, 'implementation/playbook');
  const chapters = (await readdir(playbookDir))
    .filter((f) => /^chapter-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(playbookDir, f));
  const techMd = await concatMarkdown(
    [...blueprintParts, ...chapters],
    'Warehouse Operations — Technical Blueprint'
  );
  await writeFile(path.join(outDir, 'Warehouse-Technical-Blueprint.md'), techMd);
  await printPdf(
    mdToHtml(techMd, 'Warehouse Operations — Technical Blueprint'),
    path.join(outDir, 'Warehouse-Technical-Blueprint.pdf')
  );

  const pmDir = path.join(warehouse, 'project-management');
  const pmFiles = (await readdir(pmDir))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => path.join(pmDir, f));
  const extras = [
    path.join(warehouse, 'processes/sipoc.md'),
    path.join(warehouse, 'processes/bpmn.md'),
    path.join(warehouse, 'processes/as-is-to-be.md'),
    path.join(warehouse, 'processes/value-stream.md'),
    path.join(warehouse, 'processes/root-cause.md'),
    path.join(warehouse, 'processes/toc-analysis.md'),
    path.join(warehouse, 'research/dmaic-plan.md'),
    path.join(warehouse, 'validation/pilot-gates.md'),
    path.join(warehouse, 'validation/test-plan.md'),
    path.join(warehouse, 'results/acceptance-matrix.md'),
  ];
  const dossierMd = await concatMarkdown(
    [...pmFiles, ...extras],
    'Warehouse Operations — Applied Research & Project Management Dossier'
  );
  await writeFile(path.join(outDir, 'Warehouse-Applied-Research-PM-Dossier.md'), dossierMd);
  await printPdf(
    mdToHtml(dossierMd, 'Warehouse Operations — Applied Research & Project Management Dossier'),
    path.join(outDir, 'Warehouse-Applied-Research-PM-Dossier.pdf')
  );

  await writeFile(
    path.join(outDir, 'README.md'),
    `# Warehouse Operations sanitized PDF exports

Generated by \`npm run export:warehouse-pdfs\` using Playwright print-to-PDF.

| Artifact | PDF | Editable source |
|----------|-----|-----------------|
| Executive Presentation | Warehouse-Executive-Presentation.pdf | presentation/slide-*.md |
| Technical Blueprint | Warehouse-Technical-Blueprint.pdf | research/field-blueprint.md + architecture + playbook |
| Applied Research & PM Dossier | Warehouse-Applied-Research-PM-Dossier.pdf | project-management + processes + validation |

**Classification:** Sanitized reference documentation. Synthetic data only. Independent field-based concept. Not production deployment evidence. No employer/client/facility identity.
`
  );

  console.log('Wrote warehouse PDFs to', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
