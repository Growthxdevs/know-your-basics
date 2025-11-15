export type Level = 'basic' | 'intermediate' | 'advanced';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: Level;
  timeLimit: number; // seconds
  initialHTML: string;
  initialCSS: string;
  starterCode: string;
  solution: string;
  validationFn: (iframe: HTMLIFrameElement) => boolean;
  hints: string[];
}

