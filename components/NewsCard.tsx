'use client';

import { NewsItem } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

interface NewsCardProps {
  news: NewsItem;
  onGenerateScript: (news: NewsItem) => void;
}

export function NewsCard({ news, onGenerateScript }: NewsCardProps) {
  const publishedDate = new Date(news.publishedDate);
  const timeAgo = formatDistanceToNow(publishedDate, { addSuffix: true });

  return (
    <div className="rounded-lg border border-gray-800 bg-black p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="inline-block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
            {news.company}
          </span>
          <h3 className="text-lg font-semibold text-white leading-tight">
            {news.headline}
          </h3>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-4 leading-relaxed line-clamp-3">
        {news.summary}
      </p>

      <div className="flex flex-col gap-3 mb-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>📅</span>
          <span>{timeAgo}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>🔗</span>
          <span>{news.source}</span>
        </div>
      </div>

      <button
        onClick={() => onGenerateScript(news)}
        className="w-full py-2 px-4 bg-white text-black font-semibold rounded-md hover:bg-gray-100 transition-colors text-sm"
      >
        Generate Script
      </button>
    </div>
  );
}
