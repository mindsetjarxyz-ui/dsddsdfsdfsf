import { useState } from 'react';
import { generateText } from '@/services/api';
import { wordLimitOptions } from '@/data/tools';
import ResultDisplay from '@/components/ResultDisplay';

export default function EssayWriter() {
  const [topic, setTopic] = useState('');
  const [wordLimit, setWordLimit] = useState('500');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic) { setError('Enter topic'); return; }
    setIsLoading(true);
    setError('');
    setResult('');
    const response = await generateText(`Write a ${wordLimit} word essay about: ${topic}`);
    setIsLoading(false);
    if (response.success) setResult(response.output);
    else setError(response.error || 'Failed');
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 rounded-lg p-6 border border-slate-700">
        <div className="space-y-4">
          <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter topic..." className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
          <select value={wordLimit} onChange={(e) => setWordLimit(e.target.value)} className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white">
            {wordLimitOptions.essay.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <button onClick={handleGenerate} disabled={isLoading} className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold py-2 rounded-lg">
            {isLoading ? 'Generating...' : 'Generate Essay'}
          </button>
        </div>
      </div>
      <ResultDisplay result={result} error={error} isLoading={isLoading} />
    </div>
  );
}
