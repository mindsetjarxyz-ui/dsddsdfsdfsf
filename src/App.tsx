import { useState, useMemo } from 'react';
import { Menu, ArrowLeft } from 'lucide-react';
import { Tool } from '@/types';
import { tools, categories } from '@/data/tools';

export default function App() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredTools = useMemo(() => {
    if (!searchQuery) return tools;
    return tools.filter(tool =>
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="flex h-screen bg-slate-950">
      <aside className={`fixed left-0 top-0 h-full w-64 bg-slate-900 border-r border-slate-700 flex flex-col z-40 transition-transform lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">✨</div>
            <span className="font-bold text-white">Cutverse AI</span>
          </div>
          <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {Object.entries(categories).map(([key, label]) => {
            const categoryTools = tools.filter(t => t.category === key && filteredTools.includes(t));
            if (categoryTools.length === 0) return null;
            return (
              <div key={key} className="mb-4">
                <h3 className="text-xs font-semibold text-slate-400 uppercase mb-2">{label}</h3>
                {categoryTools.map(tool => (
                  <button key={tool.id} onClick={() => { setSelectedTool(tool); setSidebarOpen(false); }} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors mb-1 ${selectedTool?.id === tool.id ? 'bg-blue-500/20 text-blue-400' : 'text-slate-300 hover:bg-slate-800'}`}>
                    <span className="mr-2">{tool.icon}</span>{tool.title}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-slate-900 border-b border-slate-700 px-6 py-4 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-slate-400">
            <Menu size={24} />
          </button>
          {selectedTool && <button onClick={() => setSelectedTool(null)} className="text-slate-400"><ArrowLeft size={24} /></button>}
          <h1 className="text-xl font-semibold text-white flex-1">{selectedTool?.title || 'Cutverse AI'}</h1>
        </header>

        {selectedTool ? (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto">
              <p className="text-slate-400">Tool loading...</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6">
            {filteredTools.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-semibold text-white">No tools found</h2>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map(tool => (
                  <button key={tool.id} onClick={() => setSelectedTool(tool)} className="bg-slate-900 border border-slate-700 rounded-lg p-6 text-left hover:border-blue-500 hover:bg-slate-800/50 transition-all hover:-translate-y-1">
                    <div className="text-4xl mb-3">{tool.icon}</div>
                    <h3 className="text-lg font-semibold text-white mb-2">{tool.title}</h3>
                    <p className="text-sm text-slate-400">{tool.description}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
