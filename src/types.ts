export interface AgpeyaHour {
  id: string;
  name: string;
  title: string;
  description: string;
  timeDesc: string;
  icon: string;
  defaultHour: number; // 24h format for simulator representation
  psalms: { number: number; heading: string; text: string }[];
  gospel: { reference: string; text: string };
  litanies: { heading: string; text: string }[];
}

export interface BibleVerse {
  verseNum: number;
  septuagint: string;
  masoretic: string;
  english: string;
  commentaryAuthor: string;
  commentaryText: string;
}

export interface BibleChapter {
  chapterNum: number;
  verses: BibleVerse[];
}

export interface BibleBook {
  id: string;
  name: string;
  chapters: BibleChapter[];
}

export interface SynaxariumReading {
  id: string;
  date: string;
  saint: string;
  title: string;
  narrative: string;
}
