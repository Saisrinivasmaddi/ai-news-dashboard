import { NewsItem } from './types';

export const mockNews: NewsItem[] = [
  {
    id: '1',
    company: 'OpenAI',
    headline: 'GPT-5 Beta Now Available to API Users',
    summary: 'OpenAI releases GPT-5 to all API tier users, featuring improved reasoning, multimodal capabilities, and 40% faster inference.',
    publishedDate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    source: 'OpenAI Blog',
    sourceUrl: 'https://openai.com/blog',
    content: 'OpenAI has announced the general availability of GPT-5 to all API users. This release includes significant improvements in reasoning capabilities, better multimodal understanding, and 40% faster response times compared to the previous version.',
  },
  {
    id: '2',
    company: 'Anthropic',
    headline: 'Claude 4 Achieves New Benchmark in Long-Context Understanding',
    summary: 'Claude 4 processes 500K tokens, demonstrating unprecedented ability to handle long documents and complex reasoning tasks.',
    publishedDate: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    source: 'Anthropic Blog',
    sourceUrl: 'https://anthropic.com/blog',
    content: 'Anthropic releases Claude 4 with extended context windows up to 500,000 tokens, enabling new use cases for document analysis and complex reasoning.',
  },
  {
    id: '3',
    company: 'Google',
    headline: 'Gemini Ultra Now Open-Source - Licensing Model Shifted',
    summary: 'Google shifts Gemini Ultra to open-source, making advanced AI accessible to developers worldwide.',
    publishedDate: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    source: 'Google AI Blog',
    sourceUrl: 'https://ai.google.dev',
    content: 'In a surprising move, Google announces Gemini Ultra will be available under an open-source license, allowing developers to deploy and fine-tune the model.',
  },
  {
    id: '4',
    company: 'Meta',
    headline: 'LLaMA 3.5 Beats GPT-4 in New Benchmarks',
    summary: 'Meta releases LLaMA 3.5, achieving best-in-class performance on multiple standardized AI benchmarks.',
    publishedDate: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    source: 'Meta AI Blog',
    sourceUrl: 'https://ai.meta.com',
    content: 'Meta releases LLaMA 3.5, demonstrating performance improvements across reasoning, coding, and multimodal tasks.',
  },
  {
    id: '5',
    company: 'xAI',
    headline: 'Grok Goes Multimodal, Matches GPT-4V Capabilities',
    summary: 'xAI upgrades Grok with vision capabilities, enabling image understanding and analysis at scale.',
    publishedDate: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    source: 'xAI Announcements',
    sourceUrl: 'https://x.ai',
    content: 'xAI announces Grok now supports vision capabilities, matching the multimodal performance of competing models.',
  },
  {
    id: '6',
    company: 'Stability AI',
    headline: 'Stable Diffusion 4 Released - 10x Faster Generation',
    summary: 'New image generation model achieves high-quality results in 2-3 seconds, making real-time creation possible.',
    publishedDate: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    source: 'Stability AI Blog',
    sourceUrl: 'https://stability.ai',
    content: 'Stability releases Stable Diffusion 4 with dramatically improved speed and quality for image generation.',
  },
];

export function getMockNews(): NewsItem[] {
  return mockNews.sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );
}
