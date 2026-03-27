/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, TrendingUp, FileText, Loader2, ArrowRight, Globe, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateTrendReport } from './services/geminiService';
import { cn } from './lib/utils';

export default function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim() && !report) {
      // Default search if empty
    }
    
    setLoading(true);
    setError(null);
    setStatus('Initializing search grounding...');
    
    try {
      setStatus('Searching the web for latest trends...');
      const result = await generateTrendReport(query || "general social media trends");
      setReport(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the report. Please try again.');
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-black p-6 flex justify-between items-end">
        <div>
          <h1 className="font-serif italic text-5xl tracking-tighter">TrendPulse AI</h1>
          <p className="font-mono text-[10px] uppercase tracking-widest opacity-50 mt-2">
            Real-time Social Intelligence Engine // v1.0.4
          </p>
        </div>
        <div className="hidden md:block text-right">
          <p className="font-mono text-[10px] uppercase tracking-widest opacity-50">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar / Controls */}
        <aside className="w-full md:w-80 border-b md:border-b-0 md:border-r border-black p-6 space-y-8">
          <section>
            <label className="font-serif italic text-xs uppercase tracking-wider opacity-60 block mb-4">
              01 / Analysis Parameters
            </label>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. AI in design, Gen Z fashion..."
                  className="w-full bg-transparent border-b border-black py-2 pr-8 focus:outline-none focus:border-black/40 font-sans placeholder:opacity-30"
                />
                <Search className="absolute right-0 top-2.5 w-4 h-4 opacity-40" />
              </div>
              <button
                disabled={loading}
                className={cn(
                  "w-full py-3 px-4 border border-black flex items-center justify-between group transition-all duration-200",
                  loading ? "bg-black/10 cursor-not-allowed" : "hover:bg-black hover:text-[#E4E3E0]"
                )}
              >
                <span className="font-mono text-xs uppercase font-bold tracking-widest">
                  {loading ? 'Processing' : 'Generate Report'}
                </span>
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </form>
          </section>

          <section className="space-y-4">
            <label className="font-serif italic text-xs uppercase tracking-wider opacity-60 block">
              02 / System Status
            </label>
            <div className="font-mono text-[10px] space-y-2">
              <div className="flex justify-between border-b border-black/10 pb-1">
                <span>Network</span>
                <span className="text-green-600">ONLINE</span>
              </div>
              <div className="flex justify-between border-b border-black/10 pb-1">
                <span>Grounding</span>
                <span className="text-green-600">ACTIVE</span>
              </div>
              <div className="flex justify-between border-b border-black/10 pb-1">
                <span>Model</span>
                <span>GEMINI-3-FLASH</span>
              </div>
            </div>
          </section>

          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 border border-dashed border-black/40 bg-black/5"
            >
              <p className="font-mono text-[10px] uppercase animate-pulse">
                {status}
              </p>
            </motion.div>
          )}

          {error && (
            <div className="p-4 border border-red-500 bg-red-50 text-red-700 flex gap-3 items-start">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs font-sans leading-tight">{error}</p>
            </div>
          )}
        </aside>

        {/* Content Area */}
        <section className="flex-1 relative overflow-hidden bg-white/30">
          <AnimatePresence mode="wait">
            {!report && !loading ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-12 text-center"
              >
                <div className="w-24 h-24 border border-black/10 rounded-full flex items-center justify-center mb-8">
                  <TrendingUp className="w-10 h-10 opacity-20" />
                </div>
                <h2 className="font-serif italic text-3xl mb-4">Ready for Analysis</h2>
                <p className="max-w-md text-sm opacity-60 leading-relaxed">
                  Enter a topic to generate a real-time intelligence report. 
                  Our engine will scan current social trends, news, and discussions 
                  to provide a synthesized outlook.
                </p>
              </motion.div>
            ) : loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-12"
              >
                <div className="relative w-32 h-32">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border border-dashed border-black/20 rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin opacity-40" />
                  </div>
                </div>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">
                  Synthesizing Intelligence...
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="report"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full overflow-y-auto p-8 md:p-16"
              >
                <div className="max-w-3xl mx-auto">
                  <div className="flex items-center gap-2 mb-12 opacity-40">
                    <FileText className="w-4 h-4" />
                    <span className="font-mono text-[10px] uppercase tracking-widest">Intelligence Report // Generated {new Date().toLocaleTimeString()}</span>
                  </div>
                  
                  <div className="markdown-body">
                    <ReactMarkdown>{report}</ReactMarkdown>
                  </div>

                  <div className="mt-20 pt-8 border-t border-black/10 flex justify-between items-center">
                    <p className="font-mono text-[9px] uppercase opacity-40">
                      End of Report // TrendPulse AI
                    </p>
                    <button 
                      onClick={() => window.print()}
                      className="font-mono text-[9px] uppercase hover:underline cursor-pointer"
                    >
                      Export to PDF
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black p-4 flex justify-between items-center bg-black text-[#E4E3E0]">
        <div className="flex gap-6">
          <span className="font-mono text-[9px] uppercase tracking-widest flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            Live Feed
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest opacity-50">
            Scanning 4.2M+ Data Points
          </span>
        </div>
        <div className="flex gap-4">
          <Globe className="w-3 h-3 opacity-50" />
          <TrendingUp className="w-3 h-3 opacity-50" />
        </div>
      </footer>
    </div>
  );
}

