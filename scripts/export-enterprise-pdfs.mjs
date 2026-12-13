/**
 * Sanitized PDF export for AI-Native Enterprise Operations documentation.
 * Uses Playwright Chromium print-to-PDF. No confidential source materials.
 */
import { chromium } from 'playwright';
import { access, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const enterprise = path.join(root, 'case-studies/enterprise-operations');
const outDir = path.join(enterprise, 'exports');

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
    .banner{background:#eef2ff;border:1px solid #4338ca;padding:8px;margin-bottom:16px;font-size:10pt;}
  </style></head><body>
  <div class="banner"><strong>OpenscienceAI / AI-Native Enterprise Operations</strong> — Sanitized reference documentation. Synthetic data only. Independent July 2026 strategic blueprint reconstruction. Not an approved corporate strategy or live CCAI deployment. No employer/client identity.</div>
  ${html.join('\n')}
  </body></html>`;
}

async function concatMarkdown(files, heading) {
  const parts = [`# ${heading}\n`];
  for (const f of files) {
    try {
      await access(f);
    } catch {
      continue;
    }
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

  const slideDir = path.join(enterprise, 'presentation');
  const slides = (await readdir(slideDir))
    .filter((f) => /^slide-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(slideDir, f));
  const slidesMd = await concatMarkdown(
    slides,
    'AI-Native Enterprise Operations — Executive Presentation'
  );
  await writeFile(path.join(outDir, 'Enterprise-Executive-Presentation.md'), slidesMd);
  await printPdf(
    mdToHtml(slidesMd, 'AI-Native Enterprise Operations — Executive Presentation'),
    path.join(outDir, 'AI-Native-Enterprise-Operations-Executive-Presentation.pdf')
  );

  const blueprintParts = [
    path.join(enterprise, 'README.md'),
    path.join(enterprise, 'research/strategic-blueprint.md'),
    path.join(enterprise, 'research/historical-design-choices.md'),
    path.join(enterprise, 'architecture/overview.md'),
    path.join(enterprise, 'architecture/google-reference.md'),
    path.join(enterprise, 'architecture/autonomy-model.md'),
    path.join(enterprise, 'architecture/data-model.md'),
    path.join(enterprise, 'architecture/tenant-isolation.md'),
    path.join(enterprise, 'governance/responsible-ai.md'),
  ];
  const playbookDir = path.join(enterprise, 'implementation/playbook');
  const chapters = (await readdir(playbookDir))
    .filter((f) => /^chapter-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(playbookDir, f));
  const techMd = await concatMarkdown(
    [...blueprintParts, ...chapters],
    'AI-Native Enterprise Operations — Strategic & Technical Blueprint'
  );
  await writeFile(path.join(outDir, 'Enterprise-Strategic-Technical-Blueprint.md'), techMd);
  await printPdf(
    mdToHtml(techMd, 'AI-Native Enterprise Operations — Strategic & Technical Blueprint'),
    path.join(outDir, 'AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf')
  );

  const pmDir = path.join(enterprise, 'project-management');
  const pmFiles = (await readdir(pmDir))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => path.join(pmDir, f));
  const extras = [
    path.join(enterprise, 'processes/sipoc.md'),
    path.join(enterprise, 'processes/bpmn.md'),
    path.join(enterprise, 'processes/as-is-to-be.md'),
    path.join(enterprise, 'research/hypotheses.md'),
    path.join(enterprise, 'validation/pilot-gates.md'),
    path.join(enterprise, 'validation/test-plan.md'),
    path.join(enterprise, 'validation/experimental-protocol.md'),
    path.join(enterprise, 'results/acceptance-matrix.md'),
    path.join(enterprise, 'results/results-and-limitations.md'),
  ];
  const dossierMd = await concatMarkdown(
    [...pmFiles, ...extras],
    'AI-Native Enterprise Operations — Applied Research & Project Management Dossier'
  );
  await writeFile(path.join(outDir, 'Enterprise-Applied-Research-PM-Dossier.md'), dossierMd);
  await printPdf(
    mdToHtml(
      dossierMd,
      'AI-Native Enterprise Operations — Applied Research & Project Management Dossier'
    ),
    path.join(outDir, 'AI-Native-Enterprise-Operations-Applied-Research-PM-Dossier.pdf')
  );

  await writeFile(
    path.join(outDir, 'README.md'),
    `# AI-Native Enterprise Operations — sanitized PDF exports

Generated by \`npm run export:enterprise-pdfs\` using Playwright print-to-PDF.

| Artifact | PDF | Editable source |
|----------|-----|-----------------|
| Executive Presentation | AI-Native-Enterprise-Operations-Executive-Presentation.pdf | presentation/slide-*.md |
| Strategic & Technical Blueprint | AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf | research/strategic-blueprint.md + architecture + playbook |
| Applied Research & PM Dossier | AI-Native-Enterprise-Operations-Applied-Research-PM-Dossier.pdf | project-management + processes + validation |

**Classification:** Sanitized reference documentation. Synthetic data only. Independent July 2026 strategic blueprint reconstruction. Not an approved corporate strategy, live CCAI deployment, or measured production outcome. No employer/client identity.
`
  );

  console.log('Wrote enterprise PDFs to', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
