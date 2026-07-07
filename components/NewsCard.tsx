'use client';
import { NewsItem } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

export function NewsCard({ news, onGenerate }: { news: NewsItem; onGenerate: () => void }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-gray-700">
      <div className="text-xs font-bold text-gray-400 mb-2">{news.company}</div>
      <h3 className="text-lg font-bold text-white mb-3">{news.headline}</h3>
      <p className="text-sm text-gray-300 mb-4">{news.summary}</p>
      <div className="text-xs text-gray-500 mb-4">
        📅 {formatDistanceToNow(new Date(news.publishedDate), { addSuffix: true })}
      </div>
      <button
        onClick={onGenerate}
        className="w-full bg-white text-black font-bold py-2 rounded hover:bg-gray-200"
      >
        Generate Script
      </button>
    </div>
  );
}
