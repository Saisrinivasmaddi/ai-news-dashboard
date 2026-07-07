export interface NewsItem {
  id: string;
  company: string;
  headline: string;
  summary: string;
  publishedDate: string;
  source: string;
  sourceUrl: string;
  content?: string;
}

export interface Framework {
  name: string;
  description: string;
  rules: string[];
  tone: string;
  structure: string;
  prompt: string;
}

export interface GeneratedScript {
  title: string;
  hook: string;
  script: string;
  description: string;
  editorNotes: string[];
  sources: string[];
}
