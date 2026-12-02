import React, { useState } from 'react';
import {
  BookOpen,
  Volume2,
  ArrowRight,
  Printer,
  Download,
  FileText,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { SubjectChapter, SubjectInfo } from '../types';
import {
  downloadStudyMaterialFile,
  openPrintMaterialDialog,
} from '../utils/materialPrintGenerator';

interface StudyMaterialsViewProps {
  subjects: SubjectInfo[];
  onSpeakChapter: (subject: SubjectInfo, chapter: SubjectChapter) => void;
  onStartSubjectPractice: (subject: SubjectInfo) => void;
}

export const StudyMaterialsView: React.FC<StudyMaterialsViewProps> = ({
  subjects,
  onSpeakChapter,
  onStartSubjectPractice,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    subjects[0]?.id || 'bahasa-indonesia'
  );
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const selectedSubject =
    subjects.find((s) => s.id === selectedSubjectId) || subjects[0];

  if (!selectedSubject) return null;

  const handlePrintAndDownloadAll = () => {
    downloadStudyMaterialFile(subjects);
    openPrintMaterialDialog(subjects);
    setDownloadNotice(
      `✓ 1 File Modul Lengkap (${subjects.length} Mapel, Maks. 2 Halaman per Mapel) berhasil diunduh! Jendela cetak / simpan sebagai PDF juga telah dibuka.`
    );
    setTimeout(() => setDownloadNotice(null), 8000);
  };

  const handlePrintAndDownloadSingle = () => {
    downloadStudyMaterialFile(subjects, selectedSubject.id);
    openPrintMaterialDialog(subjects, selectedSubject.id);
    setDownloadNotice(
      `✓ Modul ${selectedSubject.name} (Format Maks. 2 Halaman) berhasil diunduh dan dialog cetak dibuka!`
    );
    setTimeout(() => setDownloadNotice(null), 8000);
  };

  return (
    <section className="space-y-6">
      {/* Print Out Master Menu Card */}
      <div className="mc-block-card p-5 sm:p-6 bg-[#faf8f3] border-2 border-[#d97706] shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#f3ead7] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-[#dcfce7] border border-[#15803d] text-[#14532d] text-[10px] font-bold rounded-full uppercase tracking-wider">
                Siap Cetak A4 / PDF
              </span>
              <span className="text-xs font-bold text-[#b45309]">
                Maksimal 2 Halaman per Mapel
              </span>
            </div>
            <h2 className="font-pixel text-lg sm:text-xl text-[#1f1a14] flex items-center gap-2">
              <Printer className="w-5 h-5 text-[#d97706]" />
              <span>Menu Print Out Materi SAS Kelas 3 (1 File Terpadu)</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4b4237] max-w-3xl leading-relaxed">
              Materi disusun berstandar resmi buku Kemendikbudristek Kurikulum Merdeka dan modul materi guru Kabupaten Sidoarjo dalam format tabel hafalan 1 tarikan napas. Dicetak dengan huruf 11pt dan spasi 1 agar jelas, ringkas, dan siap membantu menjawab 30 soal SAS.
            </p>
          </div>

          {/* Action Buttons: 1 File Master Download + Single Mapel */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrintAndDownloadAll}
              className="mc-btn-emerald px-4 py-2.5 text-xs font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-sm"
              title={`Unduh 1 file lengkap seluruh ${subjects.length} mata pelajaran dan buka dialog cetak`}
            >
              <Download className="w-4 h-4" />
              <span>Unduh Modul Lengkap ({subjects.length} Mapel - 1 File)</span>
            </button>

            <button
              type="button"
              onClick={handlePrintAndDownloadSingle}
              className="mc-btn-oak px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer"
              title="Cetak khusus mata pelajaran yang sedang dipilih (maksimal 2 halaman)"
            >
              <Printer className="w-4 h-4 text-[#d97706]" />
              <span>Cetak {selectedSubject.shortName} (2 Hal)</span>
            </button>
          </div>
        </div>

        {/* Download Feedback Notice */}
        {downloadNotice && (
          <div className="p-3 bg-[#f0fdf4] border-2 border-[#15803d] text-[#14532d] text-xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
            <span className="font-semibold leading-relaxed">{downloadNotice}</span>
          </div>
        )}

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white border border-[#cfc6b4] space-y-1">
            <p className="font-bold text-[#15803d] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>Format 1 File Otomatis</span>
            </p>
            <p className="text-[#5b5245] leading-relaxed">
              Cukup 1 kali klik, seluruh tabel materi {subjects.length} mapel terunduh dalam 1 file dokumen siap cetak ukuran huruf 11pt &amp; spasi 1.
            </p>
          </div>

          <div className="p-3 bg-white border border-[#cfc6b4] space-y-1">
            <p className="font-bold text-[#b45309] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Maksimal 2 Halaman per Mapel</span>
            </p>
            <p className="text-[#5b5245] leading-relaxed">
              Disusun dalam tabel terstruktur tanpa bertele-tele agar pas 2 halaman A4 per mata pelajaran (total {subjects.length * 2} halaman) dan mudah dihafal.
            </p>
          </div>

          <div className="p-3 bg-white border border-[#cfc6b4] space-y-1">
            <p className="font-bold text-[#1f1a14] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#d97706]" />
              <span>Terintegrasi 30 Soal SAS</span>
            </p>
            <p className="text-[#5b5245] leading-relaxed">
              Hanya memuat pengertian, ciri, rumus, dan contoh wajib paham yang langsung menjawab seluruh 30 butir soal SAS.
            </p>
          </div>
        </div>
      </div>

      {/* Header & Subject Switcher */}
      <div className="mc-block-card p-5 sm:p-6 bg-white space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e6dfd1] pb-4">
          <div className="space-y-1">
            <h2 className="font-pixel text-lg sm:text-xl text-[#1f1a14]">
              Buku Pendamping Materi SAS Kelas 3 (Per Bab)
            </h2>
            <p className="text-sm text-[#4b4237] max-w-3xl">
              Pelajari ringkasan, poin penting, dan tabel panduan per bab sebelum mengerjakan latihan soal. Semua materi disusun sesuai modul belajar Kelas 3 tanpa membocorkan kunci jawaban ujian.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintAndDownloadSingle}
              className="mc-btn-oak px-3.5 py-2.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#d97706]" />
              <span>Cetak Modul Ini</span>
            </button>

            <button
              type="button"
              onClick={() => onStartSubjectPractice(selectedSubject)}
              className="mc-btn-emerald px-4 py-2.5 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Latihan {selectedSubject.shortName}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Segmented Subject Switcher */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih Mata Pelajaran Materi">
          {subjects.map((subject) => {
            const isActive = subject.id === selectedSubject.id;
            return (
              <button
                key={subject.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedSubjectId(subject.id)}
                className={`px-3 py-2 text-xs font-bold border-2 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[#15803d] border-[#0d4f24] text-white'
                    : 'bg-[#f4f1ea] border-[#cfc6b4] text-[#1f1a14] hover:border-[#3a3126]'
                }`}
              >
                {subject.shortName}
              </button>
            );
          })}
        </div>

        {/* Selected Subject Meta Strip & Official Sources */}
        <div className="bg-[#faf8f3] border-2 border-[#cfc6b4] p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e6dfd1] pb-2.5">
            <div>
              <h3 className="font-pixel text-base text-[#1f1a14]">{selectedSubject.name}</h3>
              <p className="text-xs text-[#5b5245] mt-0.5">{selectedSubject.description}</p>
            </div>
            <p className="text-xs font-mono-tabular font-bold text-[#15803d] shrink-0">
              {selectedSubject.chapters.length} Bab Materi · {selectedSubject.questions.length} Soal Latihan
            </p>
          </div>

          {selectedSubject.officialSources && selectedSubject.officialSources.length > 0 && (
            <div className="text-xs text-[#5b5245] space-y-1">
              <span className="font-bold text-[#1f1a14] text-[11px] uppercase tracking-wider">
                Sumber Resmi Materi &amp; Modul Guru:
              </span>
              <ul className="pl-4 list-disc space-y-0.5 text-[11px] text-[#4b4237]">
                {selectedSubject.officialSources.map((src, sIdx) => (
                  <li key={sIdx}>{src}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Chapters Stack */}
      <div className="space-y-5">
        {selectedSubject.chapters.map((chapter) => (
          <article
            key={chapter.id}
            className="mc-block-card p-5 sm:p-6 bg-white space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#e6dfd1] pb-3.5">
              <div className="space-y-1">
                <p className="text-xs font-mono-tabular font-bold text-[#15803d]">
                  Bab {chapter.number} · {chapter.questionNumbers.length} Soal Terkait (No.{' '}
                  {chapter.questionNumbers.join(', ')})
                </p>
                <h4 className="font-pixel text-base sm:text-lg text-[#1f1a14]">
                  {chapter.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={() => onSpeakChapter(selectedSubject, chapter)}
                className="mc-btn-oak px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#15803d]" />
                <span>Bacakan Materi Bab {chapter.number}</span>
              </button>
            </div>

            <p className="text-sm font-medium text-[#1f1a14] leading-snug">{chapter.summary}</p>

            {/* Primary Memorization Tables (Promoted First for Immediate Focus) */}
            {chapter.tables && chapter.tables.length > 0 && (
              <div className="space-y-3">
                {chapter.tables.map((tbl, tIdx) => (
                  <div
                    key={tIdx}
                    className="bg-[#faf8f3] border-2 border-[#3a3126] p-3 space-y-2"
                  >
                    <p className="text-xs font-bold text-[#15803d] uppercase tracking-wide flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#15803d]" />
                      <span>{tbl.title}</span>
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs sm:text-sm border-collapse border-2 border-[#3a3126] bg-white leading-tight">
                        <thead>
                          <tr className="bg-[#ece6d8]">
                            {tbl.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className="border border-[#3a3126] px-3 py-2 text-left font-bold text-[#1f1a14]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tbl.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#faf8f3]' : 'bg-white'}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`border border-[#cfc6b4] px-3 py-2 text-[#1f1a14] align-top ${
                                    cIdx === 0 ? 'font-bold text-[#14532d] w-1/4' : ''
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Compact 1-Breath Summary Strip */}
            {chapter.keyPoints.length > 0 && (
              <div className="bg-[#f4f1ea] border border-[#cfc6b4] px-3.5 py-2.5 space-y-1">
                <p className="text-[11px] font-bold text-[#92400e] uppercase tracking-wide">
                  Hafalan Cepat 1 Tarikan Napas:
                </p>
                <ul className="space-y-1">
                  {chapter.keyPoints.map((point, idx) => (
                    <li key={idx} className="text-xs text-[#1f1a14] flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 bg-[#15803d] shrink-0 mt-1.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Bottom Practice CTA */}
      <div className="mc-block-card p-5 bg-[#f0fdf4] border-[#15803d] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-pixel text-sm text-[#14532d]">
            Sudah siap menguji pemahaman {selectedSubject.shortName}?
          </p>
          <p className="text-xs text-[#166534]">
            Urutan soal dan pilihan A, B, C, D akan diacak otomatis saat ujian dimulai untuk menjaga kejujuran.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrintAndDownloadSingle}
            className="mc-btn-oak px-4 py-2.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#d97706]" />
            <span>Cetak Modul {selectedSubject.shortName} (2 Hal)</span>
          </button>

          <button
            type="button"
            onClick={() => onStartSubjectPractice(selectedSubject)}
            className="mc-btn-emerald px-5 py-2.5 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Mulai Latihan {selectedSubject.shortName}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
