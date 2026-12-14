/**
 * Sanitized PDF export for Warehouse Operations documentation.
 * Phase 9.2: cover metadata + expanded library PDFs. Markdown remains canonical.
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
const warehouse = path.join(root, 'case-studies/warehouse-operations');
const outDir = path.join(warehouse, 'exports');
const docsDir = path.join(warehouse, 'documents');

const BANNER =
  '<strong>OpenscienceAI / AI-Augmented Warehouse Operations</strong> — Sanitized reference documentation. Synthetic data only. Independent field-based concept (August 2026 immersion, anonymized). Not a live WMS/WES/WCS deployment. No employer/client/facility identity.';

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function exportOne({ title, documentId, files, pdfName, mdName, bannerClass = 'banner warehouse' }) {
  const md = await concatMarkdown(files, title);
  const html = wrapDocumentHtml({
    title,
    documentId,
    version: '1.1',
    revisionDate: '2026-12-14',
    caseLabel: 'AI-Augmented Warehouse Operations',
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

  const slideDir = path.join(warehouse, 'presentation');
  const slides = (await readdir(slideDir))
    .filter((f) => /^slide-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(slideDir, f));
  await exportOne({
    title: 'Warehouse Operations — Executive Presentation',
    documentId: 'WH-PDF-EXEC-PRES',
    files: slides,
    pdfName: 'Warehouse-Executive-Presentation.pdf',
    mdName: 'Warehouse-Executive-Presentation.md',
  });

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
  await exportOne({
    title: 'Warehouse Operations — Technical Blueprint',
    documentId: 'WH-PDF-BLUEPRINT',
    files: [...blueprintParts, ...chapters],
    pdfName: 'Warehouse-Technical-Blueprint.pdf',
    mdName: 'Warehouse-Technical-Blueprint.md',
  });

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
  await exportOne({
    title: 'Warehouse Operations — Applied Research & Project Management Dossier',
    documentId: 'WH-PDF-PM-DOSSIER',
    files: [...pmFiles, ...extras],
    pdfName: 'Warehouse-Applied-Research-PM-Dossier.pdf',
    mdName: 'Warehouse-Applied-Research-PM-Dossier.md',
  });

  const librarySpecs = [
    ['01-executive-summary.md', 'Warehouse-Executive-Summary.pdf', 'WH-PDF-001'],
    ['03-operational-research-report.md', 'Warehouse-Operational-Research-Report.pdf', 'WH-PDF-003'],
    ['06-feasibility-study.md', 'Warehouse-Feasibility-Study.pdf', 'WH-PDF-006'],
    ['09-project-management-plan.md', 'Warehouse-Project-Management-Plan.pdf', 'WH-PDF-009'],
    ['11-risk-security-compliance-assessment.md', 'Warehouse-Risk-Security-Compliance.pdf', 'WH-PDF-011'],
    ['13-validation-experimental-results.md', 'Warehouse-Validation-Experimental-Results.pdf', 'WH-PDF-013'],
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
      title: 'Warehouse Business Case',
      documentId: 'WH-PDF-BUSINESS-CASE',
      files: [businessCase],
      pdfName: 'Warehouse-Business-Case.pdf',
    });
  }
  const financial = path.join(pmDir, 'tco-roi-sensitivity.md');
  if (await exists(financial)) {
    await exportOne({
      title: 'Warehouse Financial Analysis and Sensitivity Model',
      documentId: 'WH-PDF-FINANCIAL',
      files: [financial],
      pdfName: 'Warehouse-Financial-Analysis.pdf',
    });
  }

  await writeFile(
    path.join(outDir, 'README.md'),
    `# Warehouse Operations sanitized PDF exports

Generated by \`npm run export:warehouse-pdfs\` (Phase 9.3 — tables, links, Mermaid, TOC, page numbers).

| Artifact | PDF | Editable source |
|----------|-----|-----------------|
| Executive Presentation (bound) | Warehouse-Executive-Presentation.pdf | presentation/slide-*.md |
| Executive Presentation (slides) | Warehouse-Executive-Presentation-Slides.pdf | \`npm run export:presentation-slides\` |
| Technical Blueprint | Warehouse-Technical-Blueprint.pdf | research/field-blueprint.md + architecture + playbook |
| Applied Research & PM Dossier | Warehouse-Applied-Research-PM-Dossier.pdf | project-management + processes + validation |
| Executive Summary | Warehouse-Executive-Summary.pdf | documents/01-executive-summary.md |
| Operational Research | Warehouse-Operational-Research-Report.pdf | documents/03-*.md |
| Business Case | Warehouse-Business-Case.pdf | project-management/business-case.md |
| Feasibility Study | Warehouse-Feasibility-Study.pdf | documents/06-*.md |
| Project Management Plan | Warehouse-Project-Management-Plan.pdf | documents/09-*.md |
| Risk / Security / Compliance | Warehouse-Risk-Security-Compliance.pdf | documents/11-*.md |
| Financial Analysis | Warehouse-Financial-Analysis.pdf | project-management/tco-roi-sensitivity.md |
| Validation Results | Warehouse-Validation-Experimental-Results.pdf | documents/13-*.md |

**Classification:** Sanitized reference documentation. Synthetic data only. Independent field-based concept. Not production deployment evidence. No employer/client/facility identity. Markdown remains canonical.
`
  );

  console.log('Wrote warehouse PDFs to', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
