export interface VocabItem {
  it: string;
  pron: string;
  es: string;
  context: string;
  fraseIt?: string;
  fraseEs?: string;
  frasePron?: string;
  color?: string;
  text?: string; // 'white' | 'black'
  border?: boolean;
  icon?: string;
}

export interface CategoryData {
  title: string;
  desc: string;
  items: VocabItem[];
}

export interface AppData {
  [key: string]: CategoryData;
}

export type ViewState = 'home' | 'quiz' | string;

export interface QuizQuestion {
  question: string;
  correctAnswer: string;
  options: string[];
}

export interface QuizState {
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  isFinished: boolean;
}