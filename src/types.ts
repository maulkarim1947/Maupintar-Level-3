export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type SubjectId =
  | 'bahasa-indonesia'
  | 'bahasa-inggris'
  | 'basa-jawa'
  | 'ipas'
  | 'matematika'
  | 'pai'
  | 'pkn'
  | 'pjok'
  | 'seni-rupa'
  | 'btq';

export type QuestionVisual =
  | {
      type: 'table';
      title: string;
      headers: string[];
      rows: string[][];
      highlightCell?: { row: number; col: number };
    }
  | {
      type: 'color-mix';
      title: string;
      leftLabel: string;
      leftHex: string;
      rightLabel: string;
      rightHex: string;
      resultLabel: string;
      resultHex?: string;
    }
  | {
      type: 'flow';
      title: string;
      steps: Array<{ label: string; isUnknown?: boolean }>;
    }
  | {
      type: 'lines';
      title: string;
    }
  | {
      type: 'shapes';
      title: string;
    }
  | {
      type: 'floorplan';
      title: string;
      compassNote?: string;
      rooms: Array<{ label: string; highlight?: boolean }>;
    };

export interface ChapterTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface SubjectChapter {
  id: string;
  number: number;
  title: string;
  summary: string;
  keyPoints: string[];
  tables?: ChapterTable[];
  questionNumbers: number[];
}

export interface Question {
  id: string;
  number: number;
  chapterId: string;
  chapterTitle: string;
  passage?: string;
  passageTitle?: string;
  prompt: string;
  options: Record<OptionKey, string>;
  correctAnswer: OptionKey;
  explanation: string;
  visual?: QuestionVisual;
}

export interface SubjectInfo {
  id: string & SubjectId;
  name: string;
  shortName: string;
  biomeName: string;
  accentHex: string;
  blockIcon: 'book' | 'globe' | 'scroll' | 'leaf' | 'calculator' | 'moon' | 'shield' | 'dumbbell' | 'palette';
  description: string;
  officialSources?: string[];
  chapters: SubjectChapter[];
  questions: Question[];
}

export interface IntegrityEvent {
  timestamp: string;
  type: 'tab-switch' | 'window-blur' | 'copy-attempt' | 'context-menu' | 'shortcut-blocked';
  detail: string;
}

export interface QuestionAttemptDetail {
  questionNumber: number;
  originalNumber?: number;
  prompt: string;
  selectedText: string;
  correctText: string;
  isCorrect: boolean;
}

export type QuizMode = 'full-30' | 'quick-10';

export interface QuizResultRecord {
  sessionId: string;
  timestampIso: string;
  dateLabel: string;
  studentName: string;
  studentClass: string;
  subjectId: SubjectId;
  subjectName: string;
  mode: QuizMode;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  durationSeconds: number;
  tabViolations: number;
  copyViolations: number;
  totalViolations: number;
  integrityStatus: 'Jujur Penuh' | 'Perlu Perhatian' | 'Pelanggaran Fokus';
  analysisSummary: string;
  answerSummary: string;
  integrityEvents: IntegrityEvent[];
  details: QuestionAttemptDetail[];
  syncedToSheet: boolean;
  spreadsheetUrl?: string;
}

export interface StudentProfile {
  name: string;
  className: string;
}
