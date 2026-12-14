/**
 * Sanitized PDF export for Digital Business Operations Hub documentation.
 * Phase 10 — Markdown remains canonical; PDFs are publication derivatives.
 */
import { mkdir, readdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildToc,
  concatMarkdown,
  firstParagraph,
  mdBodyToHtml,
  printPdf,
  wrapDocumentHtml,
} from './lib/pdf-export-common.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const hub = path.join(root, 'case-studies/digital-business-hub');
const outDir = path.join(hub, 'exports');
const docsDir = path.join(hub, 'documents');

const BANNER =
  '<strong>OpenscienceAI / Digital Business Operations Hub</strong> — Sanitized consulting documentation. Synthetic data only. Anonymized Client Helix. Workspace-first design (Sheets, Apps Script, AppSheet, Forms, Sites, Drive). Not a live client Workspace deployment. No Looker Studio / BigQuery / Cloud Run baseline.';

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function exportOne({ title, documentId, files, pdfName, mdName, bannerClass = 'banner hub' }) {
  const md = await concatMarkdown(files, title);
  const html = wrapDocumentHtml({
    title,
    documentId,
    version: '1.0',
    revisionDate: '2026-12-14',
    caseLabel: 'Digital Business Operations Hub',
    bannerHtml: BANNER,
    bannerClass,
    executiveSummary: firstParagraph(md),
    bodyHtml: mdBodyToHtml(md),
    tocHtml: buildToc(md),
  });
  if (mdName) await writeFile(path.join(outDir, mdName), md);
  await printPdf(html, path.join(outDir, pdfName));
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const slideDir = path.join(hub, 'presentation');
  const slides = (await readdir(slideDir))
    .filter((f) => /^slide-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(slideDir, f));
  await exportOne({
    title: 'Digital Business Operations Hub — Executive Presentation',
    documentId: 'DBH-PDF-EXEC-PRES',
    files: slides,
    pdfName: 'Hub-Executive-Presentation.pdf',
    mdName: 'Hub-Executive-Presentation.md',
  });

  const blueprintParts = [
    path.join(hub, 'architecture/overview.md'),
    path.join(hub, 'architecture/c4-context.md'),
    path.join(hub, 'architecture/data-model.md'),
    path.join(hub, 'architecture/integrations.md'),
    path.join(hub, 'architecture/workflows.md'),
    path.join(hub, 'architecture/kpi-formulas.md'),
    path.join(hub, 'architecture/sites-and-appsheet.md'),
    path.join(hub, 'governance/responsible-ai.md'),
  ];
  const playbookDir = path.join(hub, 'implementation/playbook');
  const chapters = (await readdir(playbookDir))
    .filter((f) => /^chapter-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(playbookDir, f));
  await exportOne({
    title: 'Digital Business Operations Hub — Technical Blueprint',
    documentId: 'DBH-PDF-BLUEPRINT',
    files: [...blueprintParts, ...chapters],
    pdfName: 'Hub-Technical-Blueprint.pdf',
    mdName: 'Hub-Technical-Blueprint.md',
  });

  const pmDir = path.join(hub, 'project-management');
  const pmFiles = (await readdir(pmDir))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => path.join(pmDir, f));
  const extras = [
    path.join(hub, 'processes/sipoc.md'),
    path.join(hub, 'processes/bpmn.md'),
    path.join(hub, 'processes/as-is-to-be.md'),
    path.join(hub, 'validation/test-plan.md'),
    path.join(hub, 'validation/experimental-protocol.md'),
    path.join(hub, 'results/acceptance-matrix.md'),
    path.join(hub, 'research/eight-capabilities.md'),
  ];
  await exportOne({
    title: 'Digital Business Operations Hub — Applied Research & Project Management Dossier',
    documentId: 'DBH-PDF-PM-DOSSIER',
    files: [...pmFiles, ...extras],
    pdfName: 'Hub-Applied-Research-PM-Dossier.pdf',
    mdName: 'Hub-Applied-Research-PM-Dossier.md',
  });

  const librarySpecs = [
    ['01-executive-summary.md', 'Hub-Executive-Summary.pdf', 'DBH-PDF-001'],
    ['03-operational-research-report.md', 'Hub-Operational-Research-Report.pdf', 'DBH-PDF-003'],
    ['06-feasibility-study.md', 'Hub-Feasibility-Study.pdf', 'DBH-PDF-006'],
    ['09-project-management-plan.md', 'Hub-Project-Management-Plan.pdf', 'DBH-PDF-009'],
    ['11-risk-security-compliance-assessment.md', 'Hub-Risk-Security-Compliance.pdf', 'DBH-PDF-011'],
    ['13-validation-experimental-results.md', 'Hub-Validation-Experimental-Results.pdf', 'DBH-PDF-013'],
  ];
  for (const [src, pdfName, documentId] of librarySpecs) {
    const full = path.join(docsDir, src);
    if (await exists(full)) {
      await exportOne({
        title: src.replace(/\.md$/, '').replace(/^\d+-/, '').replace(/-/g, ' '),
        documentId,
        files: [full],
        pdfName,
      });
    }
  }

  const businessCase = path.join(pmDir, 'business-case.md');
  if (await exists(businessCase)) {
    await exportOne({
      title: 'Digital Business Hub Business Case',
      documentId: 'DBH-PDF-BUSINESS-CASE',
      files: [businessCase],
      pdfName: 'Hub-Business-Case.pdf',
    });
  }
  const financial = path.join(pmDir, 'tco-roi-sensitivity.md');
  if (await exists(financial)) {
    await exportOne({
      title: 'Digital Business Hub Financial Analysis and Sensitivity Model',
      documentId: 'DBH-PDF-FINANCIAL',
      files: [financial],
      pdfName: 'Hub-Financial-Analysis.pdf',
    });
  }

  await writeFile(
    path.join(outDir, 'README.md'),
    `# Digital Business Operations Hub — sanitized PDF exports

Generated by \`npm run export:hub-pdfs\` (Phase 9.3 / Phase 10 pipeline — tables, links, Mermaid, TOC, page numbers).

| Artifact | PDF | Editable source |
|----------|-----|-----------------|
| Executive Presentation (bound) | Hub-Executive-Presentation.pdf | presentation/slide-*.md |
| Executive Presentation (slides) | Hub-Executive-Presentation-Slides.pdf | \`npm run export:presentation-slides\` |
| Technical Blueprint | Hub-Technical-Blueprint.pdf | architecture/ + playbook |
| Applied Research & PM Dossier | Hub-Applied-Research-PM-Dossier.pdf | project-management + processes + validation |
| Executive Summary | Hub-Executive-Summary.pdf | documents/01-executive-summary.md |
| Operational Research | Hub-Operational-Research-Report.pdf | documents/03-*.md |
| Business Case | Hub-Business-Case.pdf | project-management/business-case.md |
| Feasibility Study | Hub-Feasibility-Study.pdf | documents/06-*.md |
| Project Management Plan | Hub-Project-Management-Plan.pdf | documents/09-*.md |
| Risk / Security / Compliance | Hub-Risk-Security-Compliance.pdf | documents/11-*.md |
| Financial Analysis | Hub-Financial-Analysis.pdf | project-management/tco-roi-sensitivity.md |
| Validation Results | Hub-Validation-Experimental-Results.pdf | documents/13-*.md |

**Classification:** Sanitized consulting documentation. Synthetic data only. Anonymized Client Helix. Not a live Workspace deployment. Markdown remains canonical.
`
  );

  console.log('Wrote Digital Business Hub PDFs to', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
