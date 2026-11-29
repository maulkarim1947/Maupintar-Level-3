import React, { useState } from 'react';
import { BookOpen, Volume2, ArrowRight } from 'lucide-react';
import { SubjectChapter, SubjectInfo } from '../types';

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

  const selectedSubject =
    subjects.find((s) => s.id === selectedSubjectId) || subjects[0];

  if (!selectedSubject) return null;

  return (
    <section className="space-y-6">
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

          <button
            type="button"
            onClick={() => onStartSubjectPractice(selectedSubject)}
            className="mc-btn-emerald px-4 py-2.5 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Latihan {selectedSubject.shortName}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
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

        {/* Selected Subject Meta Strip */}
        <div className="bg-[#faf8f3] border-2 border-[#cfc6b4] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-pixel text-base text-[#1f1a14]">{selectedSubject.name}</h3>
            <p className="text-xs text-[#5b5245] mt-0.5">{selectedSubject.description}</p>
          </div>
          <p className="text-xs font-mono-tabular font-bold text-[#15803d] shrink-0">
            {selectedSubject.chapters.length} Bab Materi · {selectedSubject.questions.length} Soal Latihan
          </p>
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

            <p className="text-sm text-[#1f1a14] leading-relaxed">{chapter.summary}</p>

            {/* Key Learning Points */}
            <div className="bg-[#f4f1ea] border-2 border-[#cfc6b4] p-4 space-y-2">
              <p className="text-xs font-bold text-[#1f1a14] flex items-center gap-1.5 uppercase tracking-wide">
                <BookOpen className="w-3.5 h-3.5 text-[#15803d]" />
                <span>Poin Penting Belajar</span>
              </p>
              <ul className="space-y-1.5">
                {chapter.keyPoints.map((point, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-[#1f1a14] flex items-start gap-2.5">
                    <span
                      className="w-2 h-2 bg-[#15803d] shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Companion Tables */}
            {chapter.tables && chapter.tables.length > 0 && (
              <div className="space-y-4 pt-1">
                {chapter.tables.map((tbl, tIdx) => (
                  <div
                    key={tIdx}
                    className="bg-[#faf8f3] border-2 border-[#3a3126] p-3.5 space-y-2"
                  >
                    <p className="text-xs font-bold text-[#1f1a14] uppercase tracking-wide">
                      {tbl.title}
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs sm:text-sm border-collapse border-2 border-[#3a3126] bg-white">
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
                                  className="border border-[#cfc6b4] px-3 py-2 text-[#1f1a14]"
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
        <button
          type="button"
          onClick={() => onStartSubjectPractice(selectedSubject)}
          className="mc-btn-emerald px-5 py-2.5 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Mulai Latihan {selectedSubject.shortName}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
