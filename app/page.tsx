'use client';

import { useState, useEffect } from 'react';
import { NewsItem, Framework, GeneratedScript } from '@/lib/types';
import { NewsCard } from '@/components/NewsCard';
import { Modal } from '@/components/Modal';
import { FrameworkSelector } from '@/components/FrameworkSelector';
import { ScriptOutput } from '@/components/ScriptOutput';

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [frameworks, setFrameworks] = useState<Framework[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [generatedScript, setGeneratedScript] = useState<GeneratedScript | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsRes, frameworksRes] = await Promise.all([
          fetch('/api/news'),
          fetch('/api/frameworks'),
        ]);

        const newsData = await newsRes.json();
        const frameworksData = await frameworksRes.json();

        setNews(newsData);
        setFrameworks(frameworksData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGenerateScript = (newsItem: NewsItem) => {
    setSelectedNews(newsItem);
    setGeneratedScript(null);
    setIsModalOpen(true);
  };

  const handleFrameworkSelect = async (framework: Framework) => {
    if (!selectedNews) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          newsItem: selectedNews,
          frameworkName: framework.name,
        }),
      });

      const script = await response.json();
      setGeneratedScript(script);
    } catch (error) {
      console.error('Error generating script:', error);
      alert('Failed to generate script. Check console for details.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNews(null);
    setGeneratedScript(null);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-2">AI News Dashboard</h1>
          <p className="text-gray-400 text-sm">
            Latest AI news • One-click script generation
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-gray-400">Loading news...</div>
          </div>
        ) : news.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400">No news available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map(newsItem => (
              <NewsCard
                key={newsItem.id}
                news={newsItem}
                onGenerateScript={handleGenerateScript}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        {generatedScript ? (
          <ScriptOutput
            script={generatedScript}
            company={selectedNews?.company}
            onClose={handleCloseModal}
          />
        ) : (
          <FrameworkSelector
            frameworks={frameworks}
            onSelect={handleFrameworkSelect}
            isLoading={isGenerating}
          />
        )}
      </Modal>
    </main>
  );
}
