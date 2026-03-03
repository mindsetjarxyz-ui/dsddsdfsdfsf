import { useState } from 'react';
import { Copy, Download } from 'lucide-react';

interface Props {
  result: string;
  error: string;
  isLoading: boolean;
  isImage?: boolean;
}

export default function ResultDisplay({ result, error, isLoading, isImage }: Props) {
  const [copied, setCopied] = useState(false);

  const copyResult = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!result && !error && !isLoading) return null;

  return (
    <div className="bg-slate-900 rounded-lg p-6 border border-slate-700 space-y-4">
      {isLoading && <div className="text-center"><span className="animate-spin inline-block">⟳</span> Generating...</div>}
      {error && <div className="bg-red-500/10 border border-red-500/30 rounded p-4"><p className="text-red-400">{error}</p></div>}
      {result && !isLoading && (
        <div className="space-y-4">
          {isImage ? <img src={result} alt="Generated" className="max-w-full rounded-lg" /> : <div className="text-slate-200 whitespace-pre-wrap">{result}</div>}
          <div className="flex gap-2">
            <button onClick={copyResult} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm">
              <Copy size={16} /> {copied ? 'Copied!' : 'Copy'}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm">
              <Download size={16} /> Download
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
