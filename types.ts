
import React from 'react';

export enum View {
  TITLE,
  INTRO,
  GAME,
  ACCUSATION,
  GOOD_ENDING,
  BAD_ENDING,
}

export interface Question {
  question: string;
  answer: string;
  isInitiallyUnlocked: boolean;
  unlocksQuestion?: { 
    suspectId: string; 
    questionKey: string; 
  };
  revealsClueId?: string;
}

export interface Suspect {
  id: string;
  name: string;
  title: string;
  location: string;
  imageUrl: string;
  questions: Record<string, Question>;
}

export interface Clue {
  id:string;
  text: string;
  details: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}
