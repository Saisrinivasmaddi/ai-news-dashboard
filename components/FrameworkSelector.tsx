'use client';

import { Framework } from '@/lib/types';
import { useState } from 'react';

interface FrameworkSelectorProps {
  frameworks: Framework[];
  onSelect: (framework: Framework) => void;
  isLoading: boolean;
}

export function FrameworkSelector({
  frameworks,
  onSelect,
  isLoading,
}: FrameworkSelectorProps) {
  const [selectedFramework, setSelectedFramework] = useState<string | null>(null);

  const handleSelect = () => {
    if (selectedFramework) {
      const framework = frameworks.find(f => f.name === selectedFramework);
      if (framework) {
        onSelect(framework);
      }
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-4">Select Framework</h2>
      <div className="grid grid-cols-1 gap-3 mb-6">
        {frameworks.map(framework => (
          <button
            key={framework.name}
            onClick={() => setSelectedFramework(framework.name)}
            className={`text-left p-4 rounded-lg border-2 transition-all ${
              selectedFramework === framework.name
                ? 'border-white bg-gray-900'
                : 'border-gray-700 bg-black hover:border-gray-600'
            }`}
          >
            <div className="font-semibold text-white mb-1">{framework.name}</div>
            <div className="text-sm text-gray-400">{framework.description}</div>
            {framework.tone && (
              <div className="text-xs text-gray-500 mt-2">Tone: {framework.tone}</div>
            )}
          </button>
        ))}
      </div>

      <button
        onClick={handleSelect}
        disabled={!selectedFramework || isLoading}
        className="w-full py-3 px-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Generating...' : 'Generate Script'}
      </button>
    </div>
  );
}
