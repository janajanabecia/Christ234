export type View = 'home' | 'about' | 'devotionals' | 'contact';

export interface Devotional {
  day: number;
  title: string;
  theme: string;
  image: string;
}

export interface DevotionalContent {
  title: string;
  verse: string;
  reflection: string;
}

// FIX: Added missing Sermon interface export.
export interface Sermon {
  id: number;
  title: string;
  speaker: string;
  date: string;
  tags: string[];
  description: string;
  image: string;
}