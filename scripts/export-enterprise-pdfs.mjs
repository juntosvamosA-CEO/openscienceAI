/**
 * Sanitized PDF export for Enterprise Operations documentation.
 * Phase 9.2: cover metadata + expanded library PDFs. Markdown remains canonical.
 */
import { mkdir, readdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  concatMarkdown,
  firstParagraph,
  mdBodyToHtml,
  printPdf,
  wrapDocumentHtml,
} from './lib/pdf-export-common.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const enterprise = path.join(root, 'case-studies/enterprise-operations');
const outDir = path.join(enterprise, 'exports');
const docsDir = path.join(enterprise, 'documents');

const BANNER =
  '<strong>OpenscienceAI / AI-Native Enterprise Operations</strong> — Sanitized reference documentation. Synthetic data only. Independent July 2026 strategic blueprint reconstruction. Not an approved corporate strategy, live CCAI deployment, or measured production outcome. No employer/client identity.';

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function exportOne({ title, documentId, files, pdfName, mdName }) {
  const md = await concatMarkdown(files, title);
  const html = wrapDocumentHtml({
    title,
    documentId,
    version: '1.0',
    revisionDate: '2026-12-13',
    caseLabel: 'AI-Native Enterprise Operations',
    bannerHtml: BANNER,
    bannerClass: 'banner enterprise',
    executiveSummary: firstParagraph(md),
    bodyHtml: mdBodyToHtml(md),
  });
  if (mdName) await writeFile(path.join(outDir, mdName), md);
  await printPdf(html, path.join(outDir, pdfName));
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const slideDir = path.join(enterprise, 'presentation');
  const slides = (await readdir(slideDir))
    .filter((f) => /^slide-\d+\.md$/.test(f))
    .sort()
    .map((f) => path.join(slideDir, f));
  await exportOne({
    title: 'AI-Native Enterprise Operations — Executive Presentation',
    documentId: 'EO-PDF-EXEC-PRES',
    files: slides,
    pdfName: 'AI-Native-Enterprise-Operations-Executive-Presentation.pdf',
    mdName: 'Enterprise-Executive-Presentation.md',
  });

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
  await exportOne({
    title: 'AI-Native Enterprise Operations — Strategic & Technical Blueprint',
    documentId: 'EO-PDF-BLUEPRINT',
    files: [...blueprintParts, ...chapters],
    pdfName: 'AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf',
    mdName: 'Enterprise-Strategic-Technical-Blueprint.md',
  });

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
  await exportOne({
    title: 'AI-Native Enterprise Operations — Applied Research & Project Management Dossier',
    documentId: 'EO-PDF-PM-DOSSIER',
    files: [...pmFiles, ...extras],
    pdfName: 'AI-Native-Enterprise-Operations-Applied-Research-PM-Dossier.pdf',
    mdName: 'Enterprise-Applied-Research-PM-Dossier.md',
  });

  const librarySpecs = [
    ['01-executive-summary.md', 'Enterprise-Executive-Summary.pdf', 'EO-PDF-001'],
    ['03-operational-research-report.md', 'Enterprise-Operational-Research-Report.pdf', 'EO-PDF-003'],
    ['06-feasibility-study.md', 'Enterprise-Feasibility-Study.pdf', 'EO-PDF-006'],
    ['09-project-management-plan.md', 'Enterprise-Project-Management-Plan.pdf', 'EO-PDF-009'],
    ['11-risk-security-compliance-assessment.md', 'Enterprise-Risk-Security-Compliance.pdf', 'EO-PDF-011'],
    ['13-validation-experimental-results.md', 'Enterprise-Validation-Experimental-Results.pdf', 'EO-PDF-013'],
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

  await writeFile(
    path.join(outDir, 'README.md'),
    `# AI-Native Enterprise Operations — sanitized PDF exports

Generated by \`npm run export:enterprise-pdfs\` using Playwright print-to-PDF (Phase 9.2 cover metadata).

| Artifact | PDF | Editable source |
|----------|-----|-----------------|
| Executive Presentation | AI-Native-Enterprise-Operations-Executive-Presentation.pdf | presentation/slide-*.md |
| Strategic & Technical Blueprint | AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf | research/strategic-blueprint.md + architecture + playbook |
| Applied Research & PM Dossier | AI-Native-Enterprise-Operations-Applied-Research-PM-Dossier.pdf | project-management + processes + validation |
| Executive Summary | Enterprise-Executive-Summary.pdf | documents/01-executive-summary.md |
| Operational Research | Enterprise-Operational-Research-Report.pdf | documents/03-*.md |
| Feasibility Study | Enterprise-Feasibility-Study.pdf | documents/06-*.md |
| Project Management Plan | Enterprise-Project-Management-Plan.pdf | documents/09-*.md |
| Risk / Security / Compliance | Enterprise-Risk-Security-Compliance.pdf | documents/11-*.md |
| Validation Results | Enterprise-Validation-Experimental-Results.pdf | documents/13-*.md |

**Classification:** Sanitized reference documentation. Synthetic data only. Independent July 2026 strategic blueprint reconstruction. Not an approved corporate strategy, live CCAI deployment, or measured production outcome. No employer/client identity. Markdown remains canonical.
`
  );

  console.log('Wrote enterprise PDFs to', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
