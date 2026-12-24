/**
 * Builds a compact, standards-compliant multi-page PDF 1.4 document with clean
 * emerald & gold editorial headers so the offline PDF reader works immediately
 * on first launch alongside user-uploaded textbook PDFs.
 */

function escapePdfText(text: string): string {
  // Restrict to safe ASCII printable characters for built-in Helvetica font
  const ascii = text.replace(/[^\x20-\x7E]/g, (ch) => {
    if (ch === '\u2013' || ch === '\u2014') return '-';
    if (ch === '\u2018' || ch === '\u2019') return "'";
    if (ch === '\u201C' || ch === '\u201D') return '"';
    if (ch === '\u00D7') return 'x';
    if (ch === '\u00F7') return '/';
    if (ch === '\u00B2') return '^2';
    return ' ';
  });
  return ascii.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  if (!text.trim()) return [''];
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export interface SamplePdfPage {
  heading: string;
  paragraphs: string[];
}

export function buildSamplePdfBlob(title: string, subtitle: string, pages: SamplePdfPage[]): Blob {
  const objects: string[] = [];
  const addObj = (body: string) => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = addObj(''); // placeholder 1
  const pagesId = addObj(''); // placeholder 2
  const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds: number[] = [];

  pages.forEach((page, pageIndex) => {
    const ops: string[] = [];
    // Soft ivory page background
    ops.push('0.985 0.99 0.986 rg 0 0 595 842 re f');
    // Top deep emerald banner
    ops.push('0.024 0.373 0.275 rg 0 738 595 104 re f');
    // Thin gold rule below header
    ops.push('0.788 0.604 0.180 rg 0 734 595 4 re f');

    // Header title
    ops.push('1 1 1 rg');
    ops.push(`BT /F2 20 Tf 48 796 Td (${escapePdfText(title)}) Tj ET`);
    ops.push('0.86 0.95 0.91 rg');
    ops.push(`BT /F1 11 Tf 48 770 Td (${escapePdfText(subtitle)}) Tj ET`);
    ops.push(`BT /F1 10 Tf 48 750 Td (Mizan app - Offline Study Edition) Tj ET`);

    // Page heading
    let y = 692;
    ops.push('0.055 0.122 0.098 rg');
    ops.push(`BT /F2 16 Tf 48 ${y} Td (${escapePdfText(page.heading)}) Tj ET`);
    y -= 10;
    ops.push('0.84 0.89 0.86 RG 0.8 w 48 ' + y + ' m 547 ' + y + ' l S');
    y -= 28;

    // Body paragraphs
    ops.push('0.16 0.24 0.21 rg');
    for (const para of page.paragraphs) {
      const isBullet = para.startsWith('- ');
      const isSection = para.startsWith('## ');
      if (isSection) {
        y -= 8;
        ops.push('0.024 0.373 0.275 rg');
        ops.push(`BT /F2 13 Tf 48 ${y} Td (${escapePdfText(para.slice(3))}) Tj ET`);
        ops.push('0.16 0.24 0.21 rg');
        y -= 22;
        continue;
      }
      const wrapped = wrapLine(para, isBullet ? 74 : 78);
      for (const line of wrapped) {
        if (y < 76) break;
        const x = isBullet ? 58 : 48;
        ops.push(`BT /F1 11.5 Tf ${x} ${y} Td (${escapePdfText(line)}) Tj ET`);
        y -= 18;
      }
      y -= 8;
    }

    // Footer rule & page number
    ops.push('0.84 0.89 0.86 RG 0.6 w 48 52 m 547 52 l S');
    ops.push('0.35 0.45 0.41 rg');
    ops.push(`BT /F1 9.5 Tf 48 34 Td (Mizan app Markaz Library - Saved Offline) Tj ET`);
    ops.push(`BT /F1 9.5 Tf 500 34 Td (Page ${pageIndex + 1} of ${pages.length}) Tj ET`);

    const stream = ops.join('\n');
    const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  });

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  objects.forEach((obj, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}
