export interface NewsItem {
  id: string;
  company: string;
  headline: string;
  summary: string;
  publishedDate: string;
  source: string;
  sourceUrl: string;
}

export interface GeneratedScript {
  title: string;
  hook: string;
  script: string;
  description: string;
  editorNotes: string[];
  sources: string[];
}
