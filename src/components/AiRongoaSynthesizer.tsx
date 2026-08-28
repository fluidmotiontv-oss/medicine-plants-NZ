import React, { useState } from 'react';
import { BotanicalSpecimen } from '../types';
import { BrainCircuit, Sparkles, Send, Loader2, X, Atom, BookOpen } from 'lucide-react';

interface AiRongoaSynthesizerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSpecimen: BotanicalSpecimen;
}

const SAMPLE_PROMPTS = [
  "How does Kawakawa's Myristicin compare to Horopito's Polygodial for anti-inflammatory action?",
  "What native Aotearoa plant preparations provide the strongest topical antibacterial barrier for wounds?",
  "Explain the chemical synergy between Mānuka β-Triketones and Tōtara Totarol.",
  "What is the tikanga protocol for harvesting inner bark safely without harming the tree's health?"
];

export const AiRongoaSynthesizer: React.FC<AiRongoaSynthesizerProps> = ({
  isOpen,
  onClose,
  selectedSpecimen,
}) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAnalyze = async (queryToRun?: string) => {
    const textToSubmit = queryToRun || prompt;
    if (!textToSubmit.trim()) return;

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSubmit,
          plantContext: selectedSpecimen,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze request');
      }

      setResponse(data.text);
    } catch (err: any) {
      console.error('AI Synthesizer error:', err);
      setError(err.message || 'An error occurred during synthesis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#070A08] border border-[#00FF87]/40 w-full max-w-2xl rounded-2xl p-6 shadow-[0_0_40px_rgba(0,255,135,0.25)] flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#0D1F17] border border-[#00FF87]/40 text-[#00FF87]">
              <BrainCircuit className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                AI BOTANICAL SYNTHESIZER & RONGOĀ CHEMIST
              </h3>
              <p className="text-xs text-[#00F0FF] font-mono">
                Context Specimen: <span className="text-white font-semibold">{selectedSpecimen.maoriNameWithMacron} ({selectedSpecimen.botanicalName})</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 text-xs font-mono">
          
          {/* Preset Prompts */}
          <div>
            <div className="text-gray-400 text-[10px] uppercase mb-2">Quick Synthesis Queries</div>
            <div className="grid grid-cols-1 gap-2">
              {SAMPLE_PROMPTS.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPrompt(sample);
                    handleAnalyze(sample);
                  }}
                  className="p-2.5 rounded-xl bg-[#0D1F17]/70 border border-white/5 hover:border-[#00FF87]/40 text-left text-gray-300 hover:text-white transition-all hover:bg-[#0D1F17]"
                >
                  <span className="text-[#00FF87] font-bold mr-1.5">⚡</span>
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* AI Response Box */}
          {loading && (
            <div className="p-6 rounded-xl bg-[#0D1F17] border border-[#00FF87]/30 flex flex-col items-center justify-center text-center gap-3">
              <Loader2 className="w-8 h-8 text-[#00FF87] animate-spin" />
              <span className="text-sm font-semibold text-[#00FF87] animate-pulse">
                Analyzing organic chemistry pathways & traditional rongoā wisdom...
              </span>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300">
              <span className="font-bold block mb-1">Synthesis Error</span>
              {error}
            </div>
          )}

          {response && !loading && (
            <div className="p-5 rounded-xl bg-[#050806] border border-[#00FF87]/30 text-gray-200 space-y-3 leading-relaxed whitespace-pre-wrap font-sans text-sm">
              <div className="flex items-center gap-2 text-[#00FF87] font-mono text-xs font-bold border-b border-white/10 pb-2">
                <Sparkles className="w-4 h-4 text-[#00FF87]" />
                <span>Rongoā Pharmacognosy Report</span>
              </div>
              <div>{response}</div>
            </div>
          )}

        </div>

        {/* Input Bar */}
        <div className="pt-4 border-t border-white/10 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAnalyze();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Ask about ${selectedSpecimen.maoriNameWithMacron}'s chemical action, rongoā preparation, or synergy...`}
              className="flex-1 px-4 py-3 rounded-xl bg-[#050806] border border-[#00FF87]/30 text-white placeholder-gray-500 text-xs font-mono focus:outline-none focus:border-[#00FF87]"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#0D1F17] to-[#00FF87]/30 border border-[#00FF87] text-[#00FF87] font-mono font-bold text-xs flex items-center gap-2 hover:bg-[#00FF87]/20 disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(0,255,135,0.2)]"
            >
              <span>Analyze</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
