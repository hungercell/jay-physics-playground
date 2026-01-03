
export type Category = 'Forces' | 'Motion' | 'Energy' | 'Waves';

export interface Lab {
  id: string;
  title: string;
  category: Category;
  description: string;
  icon: string;
  mascotTip: string;
  physicsTopic: string;
  quiz: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  };
}

export interface ProgressState {
  completedLabs: string[];
}
