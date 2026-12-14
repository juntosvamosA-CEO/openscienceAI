/**
 * Shared helpers for sanitized Playwright PDF exports (Phase 9.3).
 * Markdown remains canonical; PDFs are publication derivatives.
 *
 * Improvements vs 9.2: real HTML tables, hyperlinks, inline emphasis,
 * Mermaid diagram rendering, TOC, page numbers, overflow-aware CSS.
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

/** Inline markdown: links, bold, italic, code. */
export function inlineMd(text) {
  let s = escapeHtml(text);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = escapeHtml(href);
    return `<a href="${safeHref}">${label}</a>`;
  });
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
  return s;
}

function isTableSeparator(line) {
  return /^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/.test(line);
}

function parseTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((c) => c.trim());
}

/**
 * Markdown → HTML with headings, lists, fenced code (incl. mermaid), tables, blockquotes.
 */
export function mdBodyToHtml(md) {
  const lines = md.split(/\r?\n/);
  const html = [];
  let inCode = false;
  let codeLang = '';
  let codeBuf = [];
  let listType = null; // 'ul' | 'ol'
  let i = 0;

  const closeList = () => {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  };

  const flushCode = () => {
    const body = codeBuf.join('\n');
    if (codeLang === 'mermaid') {
      html.push(`<div class="mermaid">${body}</div>`);
    } else {
      html.push(`<pre><code class="lang-${escapeHtml(codeLang)}">${escapeHtml(body)}</code></pre>`);
    }
    codeBuf = [];
    codeLang = '';
    inCode = false;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('```')) {
      if (!inCode) {
        closeList();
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

    // Table block
    if (line.trim().startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      closeList();
      const header = parseTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && !isTableSeparator(lines[i])) {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      html.push('<div class="table-wrap"><table>');
      html.push('<thead><tr>' + header.map((c) => `<th>${inlineMd(c)}</th>`).join('') + '</tr></thead>');
      html.push('<tbody>');
      for (const row of rows) {
        html.push('<tr>' + row.map((c) => `<td>${inlineMd(c)}</td>`).join('') + '</tr>');
      }
      html.push('</tbody></table></div>');
      continue;
    }

    if (/^#\s+/.test(line)) {
      closeList();
      const text = line.replace(/^#\s+/, '');
      const id = slugify(text);
      html.push(`<h1 id="${id}">${inlineMd(text)}</h1>`);
    } else if (/^##\s+/.test(line)) {
      closeList();
      const text = line.replace(/^##\s+/, '');
      const id = slugify(text);
      html.push(`<h2 id="${id}">${inlineMd(text)}</h2>`);
    } else if (/^###\s+/.test(line)) {
      closeList();
      const text = line.replace(/^###\s+/, '');
      const id = slugify(text);
      html.push(`<h3 id="${id}">${inlineMd(text)}</h3>`);
    } else if (/^>\s?/.test(line)) {
      closeList();
      const parts = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        parts.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      html.push(`<blockquote>${inlineMd(parts.join(' '))}</blockquote>`);
      continue;
    } else if (/^[-*]\s+/.test(line)) {
      if (listType !== 'ul') {
        closeList();
        html.push('<ul>');
        listType = 'ul';
      }
      html.push(`<li>${inlineMd(line.replace(/^[-*]\s+/, ''))}</li>`);
    } else if (/^\d+\.\s+/.test(line)) {
      if (listType !== 'ol') {
        closeList();
        html.push('<ol>');
        listType = 'ol';
      }
      html.push(`<li>${inlineMd(line.replace(/^\d+\.\s+/, ''))}</li>`);
    } else if (/^---+$/.test(line.trim())) {
      closeList();
      html.push('<hr/>');
    } else if (line.trim() === '') {
      closeList();
    } else {
      closeList();
      html.push(`<p>${inlineMd(line)}</p>`);
    }
    i += 1;
  }
  closeList();
  if (inCode) flushCode();
  return html.join('\n');
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80);
}

export function buildToc(md) {
  const items = [];
  for (const line of md.split(/\r?\n/)) {
    const m = /^(#{1,3})\s+(.+)$/.exec(line);
    if (!m) continue;
    const level = m[1].length;
    if (level === 1 && items.length === 0) continue; // skip doc title often duplicated
    const text = m[2].replace(/\*\*/g, '');
    items.push({ level, text, id: slugify(text) });
  }
  if (items.length < 3) return '';
  const lis = items
    .filter((it) => it.level <= 2)
    .slice(0, 40)
    .map((it) => `<li class="toc-l${it.level}"><a href="#${it.id}">${escapeHtml(it.text)}</a></li>`)
    .join('\n');
  return `<nav class="toc"><h2>Contents</h2><ul>${lis}</ul></nav>`;
}

/**
 * @param {object} opts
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
    tocHtml = '',
  } = opts;

  const coverSummary = executiveSummary
    ? `<div class="exec"><h2>Executive summary</h2><p>${escapeHtml(executiveSummary)}</p></div>`
    : '';

  return `<!doctype html><html><head><meta charset="utf-8"/>
  <title>${escapeHtml(title)}</title>
  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
    mermaid.initialize({ startOnLoad: true, theme: 'neutral', securityLevel: 'strict' });
  </script>
  <style>
    @page { margin: 16mm 14mm 18mm 14mm; }
    body{font-family:Georgia,"Times New Roman",serif;font-size:11pt;line-height:1.45;color:#111;margin:0;padding:0;}
    h1{font-size:18pt;border-bottom:1px solid #999;padding-bottom:4px;page-break-after:avoid;break-after:avoid;}
    h2{font-size:14pt;margin-top:1.2em;page-break-after:avoid;break-after:avoid;}
    h3{font-size:12pt;page-break-after:avoid;break-after:avoid;}
    p,li{orphans:3;widows:3;}
    pre, table, .table-wrap, blockquote, .mermaid{page-break-inside:avoid;break-inside:avoid;}
    pre{background:#f4f4f4;padding:8px;font-size:9pt;white-space:pre-wrap;overflow-wrap:anywhere;}
    code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.92em;}
    a{color:#1d4ed8;text-decoration:underline;}
    ul,ol{margin:0.4em 0 0.8em 1.2em;}
    li{margin:0.2em 0;}
    p{margin:0.55em 0;}
    blockquote{margin:0.8em 0;padding:8px 12px;border-left:3px solid #94a3b8;background:#f8fafc;font-size:10pt;}
    .table-wrap{overflow:visible;margin:0.8em 0;}
    table{width:100%;border-collapse:collapse;font-size:9.5pt;}
    th,td{border:1px solid #cbd5e1;padding:5px 7px;vertical-align:top;word-wrap:break-word;}
    th{background:#f1f5f9;text-align:left;}
    tr:nth-child(even) td{background:#fafafa;}
    .mermaid{margin:1em 0;text-align:center;}
    .banner{padding:10px 12px;margin-bottom:16px;font-size:10pt;border:1px solid #856404;background:#fff3cd;}
    .banner.warehouse{border-color:#0f766e;background:#e6fffa;}
    .banner.enterprise{border-color:#1e3a5f;background:#eef2ff;}
    .banner.hub{border-color:#0f4c5c;background:#e8f4f6;}
    .cover{page-break-after:always;min-height:85vh;display:flex;flex-direction:column;justify-content:center;}
    .cover h1{font-size:22pt;border:none;}
    .meta{font-size:10pt;color:#333;margin-top:1.5em;}
    .meta dt{font-weight:bold;margin-top:0.4em;}
    .meta dd{margin:0 0 0.2em 0;}
    .exec{margin-top:1.5em;padding:12px;border:1px solid #ddd;background:#fafafa;}
    .toc{page-break-after:always;}
    .toc ul{list-style:none;padding-left:0;}
    .toc-l2{padding-left:1.2em;font-size:10pt;}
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
  ${tocHtml}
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

export async function printPdf(html, pdfPath, { landscape = false } = {}) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  // Allow Mermaid CDN module to render
  try {
    await page.waitForFunction(
      () => !document.querySelector('.mermaid:not([data-processed])') || document.querySelectorAll('.mermaid svg').length > 0,
      { timeout: 8000 }
    );
  } catch {
    // No mermaid or CDN blocked — continue with textual fallback
  }
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    landscape,
    printBackground: true,
    margin: { top: '16mm', bottom: '18mm', left: '14mm', right: '14mm' },
    displayHeaderFooter: true,
    headerTemplate: `<div style="font-size:7.5pt;width:100%;padding:0 14mm;color:#64748b;"><span>${escapeHtml(
      pdfPath.split('/').pop() || ''
    )}</span></div>`,
    footerTemplate:
      '<div style="font-size:8pt;width:100%;text-align:center;color:#666;font-family:sans-serif;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  });
  await browser.close();
}

export function firstParagraph(md, maxLen = 480) {
  const lines = md
    .split(/\r?\n/)
    .filter(
      (l) =>
        l.trim() &&
        !l.startsWith('#') &&
        !l.startsWith('>') &&
        !l.startsWith('|') &&
        !l.startsWith('-') &&
        !l.startsWith('*') &&
        !l.startsWith('```')
    );
  const text = (lines[0] || '').replace(/\*\*/g, '').trim();
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

/** Build full document HTML from markdown source. */
export function markdownToDocumentHtml(md, meta) {
  const bodyHtml = mdBodyToHtml(md);
  const tocHtml = buildToc(md);
  return wrapDocumentHtml({
    ...meta,
    executiveSummary: meta.executiveSummary ?? firstParagraph(md),
    bodyHtml,
    tocHtml,
  });
}
