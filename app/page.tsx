'use client';
import { useEffect, useState } from 'react';
import { NewsItem, GeneratedScript } from '@/lib/types';
import { NewsCard } from '@/components/NewsCard';

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<NewsItem | null>(null);
  const [script, setScript] = useState<GeneratedScript | null>(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    import('@/lib/mock-news').then(m => {
      setNews(m.getMockNews());
      setLoading(false);
    });
  }, []);

  const handleGenerate = async (item: NewsItem) => {
    setSelected(item);
    setScript(null);
    setGenerating(true);
    setTimeout(() => {
      setScript({
        title: item.headline,
        hook: `Wait... did you see what ${item.company} just announced?`,
        script: `So ${item.company} just released something huge. ${item.summary}. This is going to change everything. What do you think?`,
        description: item.summary,
        editorNotes: ['Add company logo', 'Show key quote as text', 'Include transition effects', 'Add B-roll'],
        sources: [item.sourceUrl],
      });
      setGenerating(false);
    }, 500);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <header className="border-b border-gray-800 p-6">
        <h1 className="text-3xl font-bold">AI News Dashboard</h1>
        <p className="text-gray-400 text-sm">Generate viral scripts instantly</p>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {loading ? (
          <div className="text-center py-10">Loading...</div>
        ) : script && selected ? (
          <div className="max-w-2xl mx-auto">
            <button onClick={() => setScript(null)} className="text-blue-400 mb-4">← Back</button>
            <h2 className="text-2xl font-bold mb-4">{script.title}</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-gray-400 mb-2">HOOK</h3>
                <p className="bg-gray-900 p-4 rounded text-gray-300">{script.hook}</p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-400 mb-2">SCRIPT</h3>
                <p className="bg-gray-900 p-4 rounded text-gray-300 whitespace-pre-wrap">{script.script}</p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-400 mb-2">EDITOR NOTES</h3>
                <ul className="space-y-1">
                  {(script.editorNotes || []).map((n, i) => <li key={i} className="text-sm text-gray-300">• {n}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map(item => (
              <NewsCard key={item.id} news={item} onGenerate={() => handleGenerate(item)} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
