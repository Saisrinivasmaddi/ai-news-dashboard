import { NewsItem } from './types';

export const mockNews: NewsItem[] = [
  {
    id: '1',
    company: 'OpenAI',
    headline: 'GPT-5 Released - New Capabilities',
    summary: 'OpenAI releases GPT-5 with improved reasoning and 40% faster inference.',
    publishedDate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    source: 'OpenAI Blog',
    sourceUrl: 'https://openai.com/blog',
  },
  {
    id: '2',
    company: 'Anthropic',
    headline: 'Claude 4 - 500K Context Window',
    summary: 'Claude 4 now handles 500,000 tokens for long document analysis.',
    publishedDate: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    source: 'Anthropic Blog',
    sourceUrl: 'https://anthropic.com/blog',
  },
  {
    id: '3',
    company: 'Google',
    headline: 'Gemini Ultra - Open Source Release',
    summary: 'Google releases Gemini Ultra under open-source license.',
    publishedDate: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    source: 'Google AI',
    sourceUrl: 'https://ai.google.dev',
  },
];

export function getMockNews(): NewsItem[] {
  return mockNews.sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );
}
