import { SubjectChapter, SubjectInfo } from '../types';

/**
 * Escapes HTML characters for safe printable template generation
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Renders a single subject's content cleanly into 2 printable A4 pages
 * with 11pt font size, line-height 1 (spasi 1), and structured memorization tables.
 */
function renderSubjectTwoPages(subject: SubjectInfo, isLastSubject: boolean): string {
  const chs = subject.chapters;
  // Page 1 gets Bab 1 & Bab 2; Page 2 gets Bab 3, Bab 4 (and Bab 5 if exists)
  const page1Chapters = chs.slice(0, 2);
  const page2Chapters = chs.slice(2);

  const sourcesText = (
    subject.officialSources || [
      'Buku Paket Kemendikbudristek Kelas 3 SD',
      'Modul Pembelajaran SAS Kab. Sidoarjo',
    ]
  )
    .map((s) => escapeHtml(s))
    .join(' · ');

  const renderChapterBox = (ch: SubjectChapter) => {
    const tablesHtml =
      ch.tables && ch.tables.length > 0
        ? ch.tables
            .map((tbl) => {
              const colCount = tbl.headers.length;
              const getColWidth = (idx: number) => {
                if (colCount === 3) {
                  return idx === 0 ? '23%' : idx === 1 ? '47%' : '30%';
                }
                if (colCount === 2) {
                  return idx === 0 ? '35%' : '65%';
                }
                return `${Math.floor(100 / Math.max(colCount, 1))}%`;
              };

              const headersHtml = tbl.headers
                .map(
                  (h, hIdx) =>
                    `<th style="width: ${getColWidth(
                      hIdx
                    )}; border: 1px solid #3a3126; background-color: #ece6d8; padding: 3px 5px; font-weight: 700; font-size: 11pt; line-height: 1; text-align: left; color: #1f1a14;">${escapeHtml(
                      h
                    )}</th>`
                )
                .join('');

              const rowsHtml = tbl.rows
                .map(
                  (r, rIdx) =>
                    `<tr style="background-color: ${rIdx % 2 === 1 ? '#faf7f2' : '#ffffff'};">
                      ${r
                        .map(
                          (c, cIdx) =>
                            `<td style="border: 1px solid #cfc6b4; padding: 3px 5px; font-size: 11pt; line-height: 1; vertical-align: top; color: #1f1a14; ${
                              cIdx === 0 ? 'font-weight: 700;' : ''
                            }">${escapeHtml(c)}</td>`
                        )
                        .join('')}
                    </tr>`
                )
                .join('');

              return `
                <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #3a3126; font-size: 11pt; line-height: 1; table-layout: fixed; word-wrap: break-word;">
                  <thead><tr>${headersHtml}</tr></thead>
                  <tbody>${rowsHtml}</tbody>
                </table>
              `;
            })
            .join('')
        : `<p style="margin: 4px 0; font-size: 11pt; line-height: 1;">${escapeHtml(ch.summary)}</p>`;

    return `
      <div style="margin-bottom: 7px; break-inside: avoid;">
        <div style="display: flex; justify-content: space-between; align-items: center; background: #15803d; color: #ffffff; padding: 3px 7px; border: 1.5px solid #0d4f24; border-bottom: none;">
          <span style="font-size: 11pt; font-weight: 700; line-height: 1;">
            Bab ${ch.number}: ${escapeHtml(ch.title)}
          </span>
          <span style="font-size: 10pt; font-weight: 700; line-height: 1; background: #ffffff; color: #14532d; padding: 1px 6px; border-radius: 2px; white-space: nowrap;">
            Soal No. ${ch.questionNumbers.join(', ')}
          </span>
        </div>
        ${tablesHtml}
      </div>
    `;
  };

  // PAGE 1 OF SUBJECT
  const page1Html = `
    <div class="print-page subject-page" style="page-break-after: always; break-after: page;">
      <div class="page-main">
        <!-- Page 1 Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #15803d; padding-bottom: 4px; margin-bottom: 5px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <img src="/assets/aistudio/logo_maupintar_282e2273.png" alt="Logo MauPintar" style="width: 38px; height: 38px; object-fit: contain;" onerror="this.style.display='none'" />
            <div>
              <div style="font-size: 10pt; font-weight: 700; color: #92400e; line-height: 1; text-transform: uppercase;">
                BIMBINGAN BELAJAR MAU PINTAR — SIDOARJO
              </div>
              <h1 style="margin: 2px 0 0 0; font-size: 13pt; font-weight: 900; color: #1f1a14; line-height: 1;">
                TABEL HAFALAN SAS KELAS 3: ${escapeHtml(subject.name.toUpperCase())}
              </h1>
            </div>
          </div>
          <div style="text-align: right; white-space: nowrap;">
            <div style="background: #15803d; color: #ffffff; padding: 3px 8px; font-weight: 700; font-size: 11pt; line-height: 1; border-radius: 2px;">
              HALAMAN 1 / 2
            </div>
          </div>
        </div>

        <!-- Compact Official Source Line -->
        <div style="background: #fdfaf3; border: 1px solid #d97706; padding: 3px 6px; margin-bottom: 6px; font-size: 9.5pt; line-height: 1; color: #78350f;">
          <strong>Rujukan Resmi:</strong> ${sourcesText}
        </div>

        <!-- Page 1 Chapters (Bab 1 & Bab 2) -->
        <div>
          ${page1Chapters.map((ch) => renderChapterBox(ch)).join('')}
        </div>
      </div>

      <!-- Page 1 Footer -->
      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px dashed #cfc6b4; padding-top: 3px; margin-top: 4px; font-size: 9.5pt; line-height: 1; color: #5b5245;">
        <span>Modul Hafalan 1 Tarikan Napas · Standar Kemendikbud &amp; Sidoarjo</span>
        <span>Lanjut Halaman 2 ▶</span>
      </div>
    </div>
  `;

  // PAGE 2 OF SUBJECT
  const page2Html = `
    <div class="print-page subject-page" style="${
      isLastSubject ? 'page-break-after: auto; break-after: auto;' : 'page-break-after: always; break-after: page;'
    }">
      <div class="page-main">
        <!-- Page 2 Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #3a3126; padding-bottom: 4px; margin-bottom: 6px;">
          <div>
            <span style="font-size: 10pt; font-weight: 700; color: #15803d; line-height: 1; text-transform: uppercase;">
              MAU PINTAR SIDOARJO · MODUL PENDAMPING SAS KELAS 3
            </span>
            <h2 style="margin: 2px 0 0 0; font-size: 12pt; font-weight: 900; color: #1f1a14; line-height: 1;">
              ${escapeHtml(subject.name.toUpperCase())} — LANJUTAN TABEL HAFALAN
            </h2>
          </div>
          <div style="text-align: right; white-space: nowrap;">
            <span style="font-size: 11pt; line-height: 1; font-weight: 700; background: #faf8f5; border: 1.5px solid #3a3126; padding: 2px 7px;">
              HALAMAN 2 / 2
            </span>
          </div>
        </div>

        <!-- Page 2 Chapters (Bab 3, Bab 4, and Bab 5) -->
        <div>
          ${page2Chapters.map((ch) => renderChapterBox(ch)).join('')}
        </div>

        <!-- Integrated 30-Question Strategy Note -->
        <div style="background: #f0fdf4; border: 1.5px solid #15803d; padding: 4px 7px; margin-top: 4px;">
          <p style="margin: 0; font-size: 11pt; line-height: 1; color: #14532d;">
            <strong>Kunci 30 Soal ${escapeHtml(subject.shortName)}:</strong> Hafalkan kolom Pengertian &amp; Aturan pada tabel di atas, lalu cermati kata kunci serta ilustrasi pada soal SAS.
          </p>
        </div>
      </div>

      <!-- Official Stamp & Verification Footer -->
      <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1.5px solid #3a3126; padding-top: 4px; margin-top: 6px;">
        <div style="font-size: 9.5pt; color: #5b5245; line-height: 1; max-width: 65%;">
          <strong>LEMBAR RESMI BIMBINGAN BELAJAR MAU PINTAR SIDOARJO</strong><br />
          Kurikulum Merdeka · Kode Verifikasi: <span style="font-family: monospace; font-weight: 700;">MP-SAS3-${escapeHtml(
            subject.id.toUpperCase()
          )}</span>
        </div>

        <div style="display: flex; align-items: center; gap: 8px;">
          <div style="border: 2px solid #dc2626; border-radius: 50%; width: 46px; height: 46px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: #dc2626; transform: rotate(-8deg); background: rgba(254, 242, 242, 0.4);">
            <span style="font-size: 5pt; font-weight: bold; line-height: 1;">MAU PINTAR</span>
            <span style="font-size: 6pt; font-weight: 900; line-height: 1; margin: 1px 0;">★ SAH ★</span>
            <span style="font-size: 4.5pt; font-weight: bold; line-height: 1;">SIDOARJO</span>
          </div>
          <div style="text-align: right; font-size: 9.5pt; line-height: 1; color: #1f1a14;">
            <div>Guru Pembimbing SAS</div>
            <div style="font-weight: 700; margin-top: 10px; text-decoration: underline;">
              Tim Akademik MauPintar
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  return page1Html + page2Html;
}

/**
 * Builds the complete standalone HTML document for all subjects (or a single selected subject)
 */
export function buildCompletePrintableMaterialsHtml(
  subjects: SubjectInfo[],
  selectedSubjectId?: string
): string {
  const targetSubjects = selectedSubjectId
    ? subjects.filter((s) => s.id === selectedSubjectId)
    : subjects;

  const contentHtml = targetSubjects
    .map((s, idx) => renderSubjectTwoPages(s, idx === targetSubjects.length - 1))
    .join('');

  const docTitle =
    targetSubjects.length === 1
      ? `Modul Materi SAS Kelas 3 - ${targetSubjects[0].name}`
      : 'Buku Modul Lengkap Materi SAS Kelas 3 SD - MauPintar';

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(docTitle)}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 0;
      background-color: #f1ede4;
      font-family: Arial, "Helvetica Neue", Roboto, -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 11pt;
      line-height: 1;
      color: #1f1a14;
    }
    .print-page {
      width: 210mm;
      min-height: 297mm;
      padding: 8mm 9mm;
      margin: 10px auto;
      background: #ffffff;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .page-main {
      flex: 1 1 auto;
    }
    @media print {
      body {
        background: #ffffff !important;
        font-size: 11pt !important;
        line-height: 1 !important;
      }
      .no-print {
        display: none !important;
      }
      .print-page {
        margin: 0 !important;
        box-shadow: none !important;
        width: 210mm !important;
        min-height: 296mm !important;
        height: auto !important;
        padding: 8mm 9mm !important;
      }
    }
    .top-action-bar {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: #1f1a14;
      color: #ffffff;
      padding: 10px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      border-bottom: 2px solid #d97706;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      line-height: 1.3;
    }
    .btn-print {
      background: #15803d;
      color: #ffffff;
      border: 1px solid #0d4f24;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: bold;
      border-radius: 3px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-print:hover {
      background: #166534;
    }
    .btn-download {
      background: #d97706;
      color: #ffffff;
      border: 1px solid #92400e;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: bold;
      border-radius: 3px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-download:hover {
      background: #b45309;
    }
  </style>
</head>
<body>
  <!-- Floating Top Action Bar (Hidden in Print) -->
  <div class="no-print top-action-bar">
    <div style="display: flex; align-items: center; gap: 10px;">
      <span style="font-size: 18px;">📚</span>
      <div>
        <div style="font-weight: bold; font-size: 14px;">${escapeHtml(docTitle)}</div>
        <div style="font-size: 11px; color: #cfc6b4;">
          Format Tabel Hafalan · Ukuran Tulisan 11pt · Spasi 1 · Maksimal 2 Halaman per Mapel
        </div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 8px;">
      <button type="button" class="btn-print" onclick="window.print()">
        🖨️ Cetak / Simpan sebagai PDF
      </button>
      <button type="button" class="btn-download" onclick="triggerFileDownload()">
        📥 Simpan Dokumen (.html)
      </button>
      <button type="button" style="background: #374151; color: #fff; border: 1px solid #4b5563; padding: 8px 12px; font-size: 12px; border-radius: 3px; cursor: pointer;" onclick="window.close()">
        ✕ Tutup
      </button>
    </div>
  </div>

  <!-- Document Pages Stack -->
  <div class="document-container">
    ${contentHtml}
  </div>

  <script>
    function triggerFileDownload() {
      const htmlContent = document.documentElement.outerHTML;
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = '${targetSubjects.length === 1 ? `Modul_Materi_SAS3_${targetSubjects[0].id}.html` : 'Modul_Lengkap_Materi_SAS_Kelas3_MauPintar.html'}';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  </script>
</body>
</html>`;
}

/**
 * Directly downloads the standalone printable HTML document onto the user's phone or computer
 */
export function downloadStudyMaterialFile(
  subjects: SubjectInfo[],
  selectedSubjectId?: string
): void {
  const html = buildCompletePrintableMaterialsHtml(subjects, selectedSubjectId);
  const targetSubjects = selectedSubjectId
    ? subjects.filter((s) => s.id === selectedSubjectId)
    : subjects;
  const filename =
    targetSubjects.length === 1
      ? `Modul_Materi_SAS3_${targetSubjects[0].id}_MauPintar.html`
      : 'Modul_Lengkap_Materi_SAS_Kelas3_MauPintar.html';

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 300);
}

/**
 * Opens a print-ready window with the 2-pages-per-subject material document and prompts window.print()
 */
export function openPrintMaterialDialog(
  subjects: SubjectInfo[],
  selectedSubjectId?: string
): void {
  const html = buildCompletePrintableMaterialsHtml(subjects, selectedSubjectId);
  // Try opening in a new tab first
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    // Wait for content and fonts to load before triggering print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 350);
    };
  } else {
    // If popup blocked, fall back to hidden iframe print
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(html);
      doc.close();
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        setTimeout(() => {
          document.body.removeChild(iframe);
        }, 3000);
      }, 500);
    }
  }
}
