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
 * Renders a single subject's content strictly into 2 printable A4 pages
 */
function renderSubjectTwoPages(subject: SubjectInfo, isLastSubject: boolean): string {
  const chs = subject.chapters;
  // Divide chapters: Page 1 gets Bab 1 & Bab 2; Page 2 gets Bab 3 & Bab 4 (and Bab 5 if exists)
  const page1Chapters = chs.slice(0, 2);
  const page2Chapters = chs.slice(2);

  const sourcesList = (subject.officialSources || [
    'Buku Paket Siswa & Panduan Guru Kemendikbudristek Kurikulum Merdeka Kelas 3',
    'Modul Pembelajaran Tematik Terpadu SAS Kelas 3 SD Dinas Pendidikan Kab. Sidoarjo',
  ])
    .map((s) => `<li>${escapeHtml(s)}</li>`)
    .join('');

  const renderChapterBox = (ch: SubjectChapter, compact = false) => {
    const keyPointsHtml = ch.keyPoints
      .slice(0, compact ? 4 : 5)
      .map(
        (kp) =>
          `<li style="margin-bottom: 2.5px; line-height: 1.25;"><span style="color: #15803d; font-weight: bold;">▪</span> ${escapeHtml(
            kp
          )}</li>`
      )
      .join('');

    const tablesHtml =
      ch.tables && ch.tables.length > 0
        ? ch.tables
            .slice(0, 1)
            .map((tbl) => {
              const headersHtml = tbl.headers
                .map(
                  (h) =>
                    `<th style="border: 1px solid #786d5e; background-color: #f4efe4; padding: 3px 5px; font-weight: bold; font-size: 7.5pt; text-align: left;">${escapeHtml(
                      h
                    )}</th>`
                )
                .join('');
              const rowsHtml = tbl.rows
                .slice(0, 3)
                .map(
                  (r, rIdx) =>
                    `<tr style="background-color: ${rIdx % 2 === 1 ? '#faf7f2' : '#ffffff'};">
                      ${r
                        .map(
                          (c) =>
                            `<td style="border: 1px solid #d4cebe; padding: 2.5px 5px; font-size: 7.5pt; line-height: 1.2;">${escapeHtml(
                              c
                            )}</td>`
                        )
                        .join('')}
                    </tr>`
                )
                .join('');

              return `
                <div style="margin-top: 4px;">
                  <div style="font-size: 7.5pt; font-weight: bold; color: #78350f; text-transform: uppercase; margin-bottom: 2px;">
                    📊 ${escapeHtml(tbl.title)}
                  </div>
                  <table style="width: 100%; border-collapse: collapse; border: 1px solid #786d5e; font-size: 7.5pt; margin-bottom: 3px;">
                    <thead><tr>${headersHtml}</tr></thead>
                    <tbody>${rowsHtml}</tbody>
                  </table>
                </div>
              `;
            })
            .join('')
        : '';

    return `
      <div style="border: 1.5px solid #cfc6b4; background: #ffffff; padding: 6px 8px; margin-bottom: 6px; border-radius: 2px;">
        <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #e6dfd1; padding-bottom: 3px; margin-bottom: 4px;">
          <h3 style="margin: 0; font-size: 9.5pt; font-weight: bold; color: #1f1a14;">
            Bab ${ch.number}: ${escapeHtml(ch.title)}
          </h3>
          <span style="font-size: 7pt; font-family: monospace; font-weight: bold; background: #e2f2e5; color: #14532d; padding: 1px 5px; border: 1px solid #15803d; border-radius: 2px;">
            Target Soal SAS: No. ${ch.questionNumbers.join(', ')}
          </span>
        </div>
        <p style="margin: 0 0 4px 0; font-size: 8pt; color: #3a3126; line-height: 1.25;">
          ${escapeHtml(ch.summary)}
        </p>
        <div style="background: #faf8f5; border: 1px solid #e6dfd1; padding: 4px 6px; margin-top: 3px;">
          <div style="font-size: 7pt; font-weight: bold; text-transform: uppercase; color: #15803d; margin-bottom: 2px;">
            Poin Inti Penguasaan Soal:
          </div>
          <ul style="margin: 0; padding-left: 8px; list-style-type: none; font-size: 7.5pt; color: #1f1a14;">
            ${keyPointsHtml}
          </ul>
        </div>
        ${tablesHtml}
      </div>
    `;
  };

  // PAGE 1 OF SUBJECT
  const page1Html = `
    <div class="print-page subject-page" style="page-break-after: always; break-after: page; height: 275mm; max-height: 275mm; box-sizing: border-box; overflow: hidden; position: relative; padding: 10mm 10mm 6mm 10mm;">
      <!-- Page 1 Header -->
      <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2.5px solid #15803d; padding-bottom: 6px; margin-bottom: 6px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <img src="/assets/aistudio/logo_maupintar_282e2273.png" alt="Logo MauPintar" style="width: 44px; height: 44px; object-fit: contain;" onerror="this.style.display='none'" />
          <div>
            <div style="font-size: 8pt; font-weight: bold; color: #92400e; letter-spacing: 0.5px; text-transform: uppercase;">
              BIMBINGAN BELAJAR MAU PINTAR — KABUPATEN SIDOARJO
            </div>
            <h1 style="margin: 1px 0; font-size: 13pt; font-weight: 900; color: #1f1a14;">
              MODUL RINGKASAN MATERI SAS KELAS 3 SD (HALAMAN 1)
            </h1>
            <div style="font-size: 7.5pt; color: #5b5245;">
              Kurikulum Merdeka 2026/2027 · Persiapan Sumatif Akhir Semester Terintegrasi 30 Soal
            </div>
          </div>
        </div>
        <div style="text-align: right;">
          <div style="background: #15803d; color: #ffffff; padding: 3px 8px; font-weight: bold; font-size: 10pt; border-radius: 2px; text-transform: uppercase; letter-spacing: 0.5px;">
            ${escapeHtml(subject.name)}
          </div>
          <div style="font-size: 7pt; color: #5b5245; margin-top: 2px; font-family: monospace;">
            Halaman 1 dari 2 · Mapel ${escapeHtml(subject.shortName)}
          </div>
        </div>
      </div>

      <!-- Official Reference Banner -->
      <div style="background: #fdfaf3; border: 1px solid #d97706; padding: 4px 8px; margin-bottom: 6px; font-size: 7pt; color: #78350f;">
        <strong>Sumber Rujukan Resmi:</strong>
        <ul style="margin: 2px 0 0 0; padding-left: 14px; line-height: 1.2;">
          ${sourcesList}
        </ul>
      </div>

      <!-- Page 1 Chapters (Bab 1 & Bab 2) -->
      <div>
        ${page1Chapters.map((ch) => renderChapterBox(ch, false)).join('')}
      </div>

      <!-- Page 1 Footer Note -->
      <div style="position: absolute; bottom: 6mm; left: 10mm; right: 10mm; display: flex; justify-content: space-between; align-items: center; border-top: 1px dashed #cfc6b4; padding-top: 3px; font-size: 6.5pt; color: #786d5e;">
        <span>Buku Pendamping Resmi Belajar SAS Kelas 3 SD · MauPintar Sidoarjo</span>
        <span>Lanjut ke Halaman 2 (Bab 3 &amp; Bab 4/5 + Kunci Penguasaan) ▶</span>
      </div>
    </div>
  `;

  // PAGE 2 OF SUBJECT
  const page2Html = `
    <div class="print-page subject-page" style="${
      isLastSubject ? '' : 'page-break-after: always; break-after: page;'
    } height: 275mm; max-height: 275mm; box-sizing: border-box; overflow: hidden; position: relative; padding: 10mm 10mm 6mm 10mm;">
      <!-- Page 2 Sub-Header -->
      <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #3a3126; padding-bottom: 4px; margin-bottom: 6px;">
        <div>
          <span style="font-size: 7pt; font-weight: bold; color: #15803d; text-transform: uppercase;">
            BIMBINGAN BELAJAR MAU PINTAR · MODUL PENDAMPING RESMI SAS KELAS 3 SD
          </span>
          <h2 style="margin: 1px 0 0 0; font-size: 11pt; font-weight: 900; color: #1f1a14;">
            ${escapeHtml(subject.name)} — PENGAYAAN BAB &amp; STRATEGI SOAL (HALAMAN 2)
          </h2>
        </div>
        <div style="text-align: right;">
          <span style="font-size: 7.5pt; font-family: monospace; font-weight: bold; background: #faf8f5; border: 1px solid #3a3126; padding: 2px 6px;">
            Halaman 2 dari 2
          </span>
        </div>
      </div>

      <!-- Page 2 Chapters (Bab 3, Bab 4, and Bab 5) -->
      <div>
        ${page2Chapters
          .map((ch) => renderChapterBox(ch, page2Chapters.length > 2))
          .join('')}
      </div>

      <!-- Integrated 30-Question Strategy Guide Box -->
      <div style="background: #f0fdf4; border: 1.5px solid #15803d; padding: 5px 8px; margin-top: 4px; border-radius: 2px;">
        <div style="font-size: 8pt; font-weight: 900; color: #14532d; display: flex; align-items: center; gap: 4px; margin-bottom: 2px;">
          <span>🎯 KUNCI INTEGRASI SUKSES MENJAWAB 30 SOAL SAS ${escapeHtml(subject.shortName.toUpperCase())}:</span>
        </div>
        <p style="margin: 0; font-size: 7.5pt; color: #166534; line-height: 1.25;">
          Seluruh 30 butir soal SAS kelas 3 disusun dengan menguji pemahaman konsep di atas. 
          Teliti kata kunci pada setiap pertanyaan, baca stimulus atau tabel dengan tenang, dan gunakan kaidah baku yang telah dipelajari di halaman 1 dan 2 modul ini.
        </p>
      </div>

      <!-- Official Stamp & Verification Footer -->
      <div style="position: absolute; bottom: 6mm; left: 10mm; right: 10mm; display: flex; justify-content: space-between; align-items: flex-end; border-top: 1.5px solid #3a3126; padding-top: 5px;">
        <div style="font-size: 6.5pt; color: #5b5245; line-height: 1.3; max-width: 60%;">
          <strong>LEMBAR RESMI BIMBINGAN BELAJAR MAU PINTAR SIDOARJO</strong><br />
          Disusun berbasis Kurikulum Merdeka &amp; Modul Evaluasi Standar SD.<br />
          Kode Verifikasi Materi: <span style="font-family: monospace; font-weight: bold;">MP-MATERI-SAS3-${escapeHtml(
            subject.id.toUpperCase()
          )}</span>
        </div>

        <!-- Official MauPintar Seal Badge -->
        <div style="display: flex; align-items: center; gap: 8px;">
          <div style="border: 2px solid #dc2626; border-radius: 50%; width: 56px; height: 56px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: #dc2626; transform: rotate(-8deg); background: rgba(254, 242, 242, 0.4);">
            <span style="font-size: 5pt; font-weight: bold; line-height: 1;">MAU PINTAR</span>
            <span style="font-size: 6.5pt; font-weight: 900; line-height: 1; margin: 1px 0;">★ SAH ★</span>
            <span style="font-size: 4.5pt; font-weight: bold; line-height: 1;">SIDOARJO</span>
          </div>
          <div style="text-align: right; font-size: 6.5pt; color: #1f1a14;">
            <div>Disahkan Tim Akademik:</div>
            <div style="font-weight: bold; margin-top: 14px; text-decoration: underline;">
              Guru Pembimbing SAS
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
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #1f1a14;
    }
    .print-page {
      width: 210mm;
      height: 297mm;
      max-height: 297mm;
      margin: 10px auto;
      background: #ffffff;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      position: relative;
    }
    @media print {
      body {
        background: #ffffff !important;
      }
      .no-print {
        display: none !important;
      }
      .print-page {
        margin: 0 !important;
        box-shadow: none !important;
        width: 100% !important;
        height: 100% !important;
      }
      .subject-page {
        page-break-after: always !important;
        break-after: page !important;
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
          Standar Resmi Kemendikbud &amp; Modul Guru Sidoarjo · Maksimal 2 Halaman per Mata Pelajaran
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
