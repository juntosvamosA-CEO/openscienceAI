/**
 * Shared helpers for sanitized Playwright PDF exports (Phase 9.2).
 * Markdown remains canonical; PDFs are publication derivatives.
 */
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Minimal markdown → HTML (headings, lists, code fences, paragraphs, tables as pre). */
export function mdBodyToHtml(md) {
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
      if (!inList) {
        html.push('<ol>');
        inList = true;
      }
      html.push(`<li>${escapeHtml(line.replace(/^\d+\.\s+/, ''))}</li>`);
    } else if (line.trim() === '') {
      closeList();
    } else if (line.startsWith('|')) {
      closeList();
      html.push(`<pre class="table-row">${escapeHtml(line)}</pre>`);
    } else {
      closeList();
      html.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  closeList();
  return html.join('\n');
}

/**
 * @param {object} opts
 * @param {string} opts.title
 * @param {string} opts.documentId
 * @param {string} opts.version
 * @param {string} opts.revisionDate
 * @param {string} opts.caseLabel
 * @param {string} opts.bannerHtml
 * @param {string} opts.bannerClass
 * @param {string} [opts.executiveSummary]
 * @param {string} opts.bodyHtml
 */
export function wrapDocumentHtml(opts) {
  const {
    title,
    documentId,
    version,
    revisionDate,
    caseLabel,
    bannerHtml,
    bannerClass = 'banner',
    executiveSummary = '',
    bodyHtml,
  } = opts;

  const coverSummary = executiveSummary
    ? `<div class="exec"><h2>Executive summary</h2><p>${escapeHtml(executiveSummary)}</p></div>`
    : '';

  return `<!doctype html><html><head><meta charset="utf-8"/><title>${escapeHtml(title)}</title>
  <style>
    body{font-family:Georgia,"Times New Roman",serif;font-size:11pt;line-height:1.45;color:#111;margin:0;padding:24px;}
    h1{font-size:18pt;border-bottom:1px solid #999;padding-bottom:4px;page-break-after:avoid;}
    h2{font-size:14pt;margin-top:1.2em;page-break-after:avoid;}
    h3{font-size:12pt;page-break-after:avoid;}
    pre{background:#f4f4f4;padding:8px;font-size:9pt;white-space:pre-wrap;page-break-inside:avoid;}
    pre.table-row{margin:0;padding:2px 8px;background:#fafafa;border-left:2px solid #ccc;}
    ul,ol{margin:0.4em 0 0.8em 1.2em;}
    li{margin:0.2em 0;}
    p{margin:0.55em 0;}
    .banner{padding:10px 12px;margin-bottom:16px;font-size:10pt;border:1px solid #856404;background:#fff3cd;}
    .banner.warehouse{border-color:#0f766e;background:#e6fffa;}
    .banner.enterprise{border-color:#1e3a5f;background:#eef2ff;}
    .cover{page-break-after:always;min-height:85vh;display:flex;flex-direction:column;justify-content:center;}
    .cover h1{font-size:22pt;border:none;}
    .meta{font-size:10pt;color:#333;margin-top:1.5em;}
    .meta dt{font-weight:bold;margin-top:0.4em;}
    .meta dd{margin:0 0 0.2em 0;}
    .exec{margin-top:1.5em;padding:12px;border:1px solid #ddd;background:#fafafa;}
    .toc{page-break-after:always;}
    .toc ul{list-style:none;padding-left:0;}
    .limitations{border:1px solid #991b1b;background:#fef2f2;padding:10px;margin:16px 0;font-size:10pt;}
    .footer-note{font-size:9pt;color:#555;margin-top:2em;border-top:1px solid #ccc;padding-top:8px;}
  </style></head><body>
  <section class="cover">
    <p><strong>OpenscienceAI</strong> · ${escapeHtml(caseLabel)}</p>
    <h1>${escapeHtml(title)}</h1>
    <dl class="meta">
      <dt>Document ID</dt><dd>${escapeHtml(documentId)}</dd>
      <dt>Version</dt><dd>${escapeHtml(version)}</dd>
      <dt>Revision date</dt><dd>${escapeHtml(revisionDate)}</dd>
      <dt>Classification</dt><dd>Sanitized reference documentation — synthetic / anonymized. Not production deployment evidence.</dd>
    </dl>
    ${coverSummary}
    <p class="footer-note">Markdown sources in the repository remain canonical. This PDF is a publication derivative generated by Playwright print-to-PDF.</p>
  </section>
  <div class="${escapeHtml(bannerClass)}">${bannerHtml}</div>
  <div class="limitations"><strong>Limitations:</strong> Illustrative financial figures are synthetic unless an evidence ID states otherwise. No client identity. No forged management approvals. Prototype behavior ≠ production outcomes.</div>
  ${bodyHtml}
  <p class="footer-note">End of document · ${escapeHtml(documentId)} · v${escapeHtml(version)} · ${escapeHtml(revisionDate)}</p>
  </body></html>`;
}

export async function concatMarkdown(files, heading) {
  const parts = [`# ${heading}\n`];
  for (const f of files) {
    const text = await readFile(f, 'utf8');
    parts.push(`\n\n---\n\n${text}`);
  }
  return parts.join('\n');
}

export async function printPdf(html, pdfPath) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '16mm', bottom: '18mm', left: '14mm', right: '14mm' },
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate:
      '<div style="font-size:8pt;width:100%;text-align:center;color:#666;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  });
  await browser.close();
}

export function firstParagraph(md, maxLen = 480) {
  const lines = md.split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#') && !l.startsWith('>') && !l.startsWith('|') && !l.startsWith('-') && !l.startsWith('*'));
  const text = (lines[0] || '').replace(/\*\*/g, '').trim();
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}
