import { useState } from 'react';
import { Languages, Clipboard, Trash2, ArrowRight, Loader2, Info } from 'lucide-react';

function App() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });

      if (!response.ok) {
        throw new Error('Translation failed. Please try again.');
      }

      const data = await response.json();
      setTranslatedText(data.translated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(translatedText);
  };

  const clearAll = () => {
    setInputText('');
    setTranslatedText('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>

      <header className="mb-12 text-center animate-fade-in">
        <div className="flex items-center justify-center mb-4">
          <div className="relative">
            <Languages className="w-12 h-12 text-indigo-400" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-violet-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
          Kannada <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">to</span> English
        </h1>
        <p className="text-slate-400 text-lg">Instant, precise, and beautiful translation</p>
      </header>

      <main className="w-full max-w-4xl glass-card rounded-3xl overflow-hidden animate-slide-up shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800/50">
          {/* Input Side */}
          <div className="p-8 flex flex-col h-[400px]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Kannada</span>
              <button 
                onClick={clearAll}
                className="text-slate-500 hover:text-white transition-colors p-2 rounded-full hover:bg-slate-800"
                title="Clear"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              className="flex-1 bg-transparent text-white text-xl resize-none focus:outline-none placeholder:text-slate-600 custom-scrollbar"
              placeholder="ಇಲ್ಲಿ ಕನ್ನಡದಲ್ಲಿ ಬರೆಯಿರಿ..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              lang="kn"
            />
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-slate-600">{inputText.length} characters</span>
              <button
                onClick={handleTranslate}
                disabled={loading || !inputText.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-6 py-2 rounded-full flex items-center gap-2 font-medium transition-all transform active:scale-95 shadow-lg shadow-indigo-900/20"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                Translate
              </button>
            </div>
          </div>

          {/* Output Side */}
          <div className="p-8 flex flex-col h-[400px] bg-slate-900/30">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">English</span>
              {translatedText && (
                <button 
                  onClick={copyToClipboard}
                  className="text-slate-500 hover:text-white transition-colors p-2 rounded-full hover:bg-slate-800"
                  title="Copy"
                >
                  <Clipboard className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex-1 bg-transparent text-white text-xl overflow-y-auto custom-scrollbar">
              {error ? (
                <div className="flex items-start gap-2 text-rose-400 text-base">
                  <Info className="w-5 h-5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              ) : (
                <span className={translatedText ? 'text-white' : 'text-slate-600'}>
                  {translatedText || 'Translation will appear here...'}
                </span>
              )}
            </div>
            <div className="mt-4 flex items-center justify-end">
              <span className="text-[10px] text-slate-700 uppercase tracking-tighter">Powered by Google Translate Wrapper</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-slate-600 text-sm flex items-center gap-2">
        <span>© 2024 Kannada-English Bridge</span>
        <span className="w-1 h-1 bg-slate-800 rounded-full"></span>
        <button className="hover:text-slate-400 transition-colors">Privacy</button>
      </footer>
    </div>
  );
}

export default App;
