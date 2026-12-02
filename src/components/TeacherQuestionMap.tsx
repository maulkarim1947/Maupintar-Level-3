import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Search, ShieldCheck, BarChart3 } from 'lucide-react';
import { OptionKey, QuizResultRecord, SubjectInfo } from '../types';
import { QuestionVisualBlock } from './QuestionVisualBlock';

interface TeacherQuestionMapProps {
  subjects: SubjectInfo[];
  records: QuizResultRecord[];
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export const TeacherQuestionMap: React.FC<TeacherQuestionMapProps> = ({
  subjects,
  records,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    subjects[0]?.id || 'bahasa-indonesia'
  );
  const [selectedChapterId, setSelectedChapterId] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectedSubject =
    subjects.find((s) => s.id === selectedSubjectId) || subjects[0];

  // Aggregate live student accuracy per canonical question number for selected subject
  const statsByOriginalNumber = useMemo(() => {
    const map = new Map<number, { attempts: number; correct: number }>();
    if (!selectedSubject) return map;

    for (const rec of records) {
      if (rec.subjectId !== selectedSubject.id || !Array.isArray(rec.details)) {
        continue;
      }
      for (const detail of rec.details) {
        const canonicalNum = detail.originalNumber ?? detail.questionNumber;
        if (!canonicalNum) continue;
        const current = map.get(canonicalNum) || { attempts: 0, correct: 0 };
        current.attempts += 1;
        if (detail.isCorrect) current.correct += 1;
        map.set(canonicalNum, current);
      }
    }
    return map;
  }, [records, selectedSubject]);

  const filteredQuestions = useMemo(() => {
    if (!selectedSubject) return [];
    const needle = searchQuery.trim().toLowerCase();

    return selectedSubject.questions.filter((q) => {
      if (selectedChapterId !== 'ALL' && q.chapterId !== selectedChapterId) {
        return false;
      }
      if (!needle) return true;
      const inPrompt = q.prompt.toLowerCase().includes(needle);
      const inNumber = String(q.number) === needle || `soal ${q.number}` === needle;
      const inChapter = q.chapterTitle.toLowerCase().includes(needle);
      const inExplanation = q.explanation.toLowerCase().includes(needle);
      return inPrompt || inNumber || inChapter || inExplanation;
    });
  }, [selectedSubject, selectedChapterId, searchQuery]);

  if (!selectedSubject) return null;

  const handleSelectSubject = (id: string) => {
    setSelectedSubjectId(id);
    setSelectedChapterId('ALL');
    setSearchQuery('');
  };

  const scrollToQuestion = (questionNumber: number) => {
    const el = document.getElementById(`teacher-q-${selectedSubject.id}-${questionNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Security Notice */}
      <section className="mc-block-card p-5 sm:p-6 bg-white space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#e6dfd1] pb-4">
          <div className="space-y-1">
            <h2 className="font-pixel text-base sm:text-lg text-[#1f1a14]">
              Peta Soal &amp; Pembahasan Lengkap Guru ({subjects.reduce((acc, s) => acc + s.questions.length, 0)} Soal)
            </h2>
            <p className="text-xs sm:text-sm text-[#5b5245]">
              Kunci jawaban, pembahasan per soal, tabel ilustrasi, dan pemetaan Bab hanya dapat dibuka setelah verifikasi kode sandi guru.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#15803d] shrink-0">
            <ShieldCheck className="w-4 h-4" />
            <span>Akses Khusus Guru Terverifikasi</span>
          </div>
        </div>

        {/* Subject Selector Buttons */}
        <div className="flex flex-wrap gap-2">
          {subjects.map((subject) => {
            const isActive = subject.id === selectedSubject.id;
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => handleSelectSubject(subject.id)}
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

        {/* Chapter Filter & Search */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
          <div className="md:col-span-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedChapterId('ALL')}
              className={`px-3 py-1.5 text-xs font-semibold border-2 cursor-pointer ${
                selectedChapterId === 'ALL'
                  ? 'bg-[#b45309] border-[#78350f] text-white'
                  : 'bg-white border-[#cfc6b4] text-[#1f1a14]'
              }`}
            >
              Semua Bab ({selectedSubject.questions.length})
            </button>
            {selectedSubject.chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChapterId(ch.id)}
                className={`px-3 py-1.5 text-xs font-semibold border-2 cursor-pointer ${
                  selectedChapterId === ch.id
                    ? 'bg-[#b45309] border-[#78350f] text-white'
                    : 'bg-white border-[#cfc6b4] text-[#1f1a14]'
                }`}
              >
                Bab {ch.number} ({ch.questionNumbers.length})
              </button>
            ))}
          </div>

          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[#5b5245] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Cari nomor atau kata kunci soal ${selectedSubject.shortName}...`}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#f4f1ea] border-2 border-[#3a3126] focus:outline-none focus:border-[#15803d]"
            />
          </div>
        </div>
      </section>

      {/* Chapter-to-Question Visual Map */}
      <section className="mc-block-card p-5 bg-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-pixel text-sm text-[#1f1a14]">
            Peta Pemetaan Bab &rarr; Nomor Soal ({selectedSubject.name})
          </h3>
          <span className="text-xs text-[#5b5245]">
            Klik nomor soal di bawah untuk langsung melompat ke pembahasan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {selectedSubject.chapters.map((ch) => {
            const isFocused = selectedChapterId === 'ALL' || selectedChapterId === ch.id;
            return (
              <div
                key={ch.id}
                className={`border-2 p-3.5 space-y-2.5 ${
                  isFocused
                    ? 'bg-[#faf8f3] border-[#3a3126]'
                    : 'bg-[#f4f1ea]/60 border-[#cfc6b4] opacity-65'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#15803d]">
                      Bab {ch.number} · {ch.questionNumbers.length} Soal
                    </p>
                    <p className="text-sm font-bold text-[#1f1a14]">{ch.title}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {ch.questionNumbers.map((qn) => {
                    const stat = statsByOriginalNumber.get(qn);
                    const pct =
                      stat && stat.attempts > 0
                        ? Math.round((stat.correct / stat.attempts) * 100)
                        : null;
                    return (
                      <button
                        key={qn}
                        type="button"
                        onClick={() => {
                          if (selectedChapterId !== 'ALL' && selectedChapterId !== ch.id) {
                            setSelectedChapterId('ALL');
                            window.setTimeout(() => scrollToQuestion(qn), 50);
                          } else {
                            scrollToQuestion(qn);
                          }
                        }}
                        title={
                          pct !== null
                            ? `Soal ${qn}: ${pct}% siswa menjawab benar`
                            : `Lompat ke Soal ${qn}`
                        }
                        className={`min-w-9 h-8 px-2 border-2 font-mono-tabular text-xs font-bold cursor-pointer transition-colors ${
                          pct !== null && pct < 60
                            ? 'bg-[#fef2f2] border-[#dc2626] text-[#991b1b]'
                            : pct !== null
                            ? 'bg-[#f0fdf4] border-[#15803d] text-[#14532d]'
                            : 'bg-white border-[#3a3126] text-[#1f1a14] hover:bg-[#ece6d8]'
                        }`}
                      >
                        {qn}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Question & Explanation List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-pixel text-sm text-[#1f1a14]">
            Daftar Pembahasan Lengkap ({filteredQuestions.length} Soal)
          </h3>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="mc-block-card p-6 bg-white text-center text-sm text-[#5b5245]">
            Tidak ada soal yang cocok dengan filter atau kata kunci pencarian tersebut.
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const stat = statsByOriginalNumber.get(q.number);
            const pct =
              stat && stat.attempts > 0
                ? Math.round((stat.correct / stat.attempts) * 100)
                : null;

            return (
              <article
                key={q.id}
                id={`teacher-q-${selectedSubject.id}-${q.number}`}
                className="mc-block-card p-5 bg-white space-y-4 scroll-mt-24"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e6dfd1] pb-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-mono-tabular font-bold text-[#15803d]">
                      Soal Asli #{q.number} · {q.chapterTitle}
                    </p>
                  </div>

                  {stat && stat.attempts > 0 && pct !== null ? (
                    <div className="flex items-center gap-1.5 text-xs font-mono-tabular font-bold text-[#1f1a14]">
                      <BarChart3 className="w-4 h-4 text-[#b45309]" />
                      <span>
                        Akurasi Kelas: {stat.correct}/{stat.attempts} benar ({pct}%)
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#5b5245]">Belum ada percobaan tercatat</span>
                  )}
                </div>

                {q.passage && (
                  <div className="bg-[#f4f1ea] border-2 border-[#cfc6b4] p-3.5 space-y-1">
                    <p className="text-xs font-bold text-[#5b5245]">
                      {q.passageTitle || 'Teks Bacaan'}
                    </p>
                    <p className="text-xs sm:text-sm text-[#1f1a14] leading-relaxed">
                      {q.passage}
                    </p>
                  </div>
                )}

                <QuestionVisualBlock visual={q.visual} />

                <p className="text-sm sm:text-base font-bold text-[#1f1a14] leading-relaxed">
                  {q.number}. {q.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {OPTION_KEYS.map((key) => {
                    const isAnswer = q.correctAnswer === key;
                    return (
                      <div
                        key={key}
                        className={`p-3 border-2 flex items-start justify-between gap-2 text-xs sm:text-sm ${
                          isAnswer
                            ? 'bg-[#dcfce7] border-[#15803d] text-[#14532d] font-bold'
                            : 'bg-[#faf8f3] border-[#cfc6b4] text-[#1f1a14]'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="font-pixel text-xs pt-0.5">{key}.</span>
                          <span>{q.options[key]}</span>
                        </div>
                        {isAnswer && (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-[#15803d] shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Kunci</span>
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="bg-[#f0fdf4] border-2 border-[#15803d] p-3.5 space-y-1">
                  <p className="text-xs font-bold text-[#14532d] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Pembahasan Lengkap (Kunci Asli: {q.correctAnswer})</span>
                  </p>
                  <p className="text-xs sm:text-sm text-[#166534] leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};
