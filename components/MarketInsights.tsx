
import React, { useState } from 'react';
import { getMarketInsights } from '../services/geminiService';
import { GroundingChunk } from '../types';
import Card from './common/Card';
import Spinner from './common/Spinner';
import Icon from './common/Icon';

const MarketInsights: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSearch = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError('');
    setAnalysis('');
    setSources([]);

    try {
      const result = await getMarketInsights(topic);
      setAnalysis(result.analysis);
      setSources(result.sources);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Basic markdown-to-html for bolding
  const formattedAnalysis = analysis.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>');

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Market & Company Insights</h2>
      <Card>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter a company, stock ticker, or market trend (e.g., 'Apple Inc.', 'TSLA', 'Future of AI stocks')"
              className="flex-grow bg-gray-700 border-gray-600 rounded-md shadow-sm text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500 p-3"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-500 flex items-center justify-center"
            >
              {loading ? <Spinner /> : <><Icon name="search" className="h-5 w-5 mr-2" />Analyze</>}
            </button>
          </div>
        </div>
      </Card>

      <div className="mt-8">
        {loading && (
          <div className="flex justify-center items-center h-40">
            <Spinner size="lg" />
          </div>
        )}
        {error && <p className="text-red-400 text-center bg-red-900/50 p-4 rounded-lg"><Icon name="error" className="inline-block mr-2 h-5 w-5"/>{error}</p>}
        {analysis && (
          <Card>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-4">Analysis for: <span className="text-blue-400">{topic}</span></h3>
              <div
                className="prose prose-invert prose-p:text-gray-300 prose-li:text-gray-300 space-y-4"
                dangerouslySetInnerHTML={{ __html: formattedAnalysis.replace(/\n/g, '<br />') }}
              />
              {sources.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-700">
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center"><Icon name="link" className="h-5 w-5 mr-2"/>Sources</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    {sources.map((source, index) => (
                      <li key={index}>
                        <a
                          href={source.web.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 hover:underline"
                        >
                          {source.web.title || source.web.uri}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MarketInsights;
