'use client';

import { GeneratedScript } from '@/lib/types';

interface ScriptOutputProps {
  script: GeneratedScript;
  onClose: () => void;
}

export function ScriptOutput({ script, onClose }: ScriptOutputProps) {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">{script.title}</h2>

      <div className="space-y-6">
        <section>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Hook (0–3 seconds)
          </h3>
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800 text-white">
            {script.hook}
          </div>
          <button
            onClick={() => handleCopy(script.hook)}
            className="mt-2 text-xs text-gray-400 hover:text-white transition-colors"
          >
            Copy hook
          </button>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Script
          </h3>
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800 text-white whitespace-pre-wrap text-sm leading-relaxed">
            {script.script}
          </div>
          <button
            onClick={() => handleCopy(script.script)}
            className="mt-2 text-xs text-gray-400 hover:text-white transition-colors"
          >
            Copy script
          </button>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Description
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">{script.description}</p>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Editor Notes
          </h3>
          <ul className="space-y-2">
            {script.editorNotes.map((note, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-gray-300">
                <span className="text-gray-600 flex-shrink-0">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Sources
          </h3>
          <div className="space-y-1">
            {script.sources.map((source, idx) => (
              <a
                key={idx}
                href={source}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-400 hover:text-blue-300 break-all"
              >
                {source}
              </a>
            ))}
          </div>
        </section>
      </div>

      <button
        onClick={onClose}
        className="w-full mt-8 py-3 px-4 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors"
      >
        Close
      </button>
    </div>
  );
}
