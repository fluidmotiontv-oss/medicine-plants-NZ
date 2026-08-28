import React, { useState, useEffect } from 'react';
import { BotanicalSpecimen } from '../types';
import { Zap, Volume2, VolumeX, Activity, Compass, Flame, Droplets, Mountain, Wind } from 'lucide-react';

interface HarmonicResonanceVisualizerProps {
  specimen: BotanicalSpecimen;
}

export const HarmonicResonanceVisualizer: React.FC<HarmonicResonanceVisualizerProps> = ({ specimen }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);

  const { frequencyHz, frequencyTitle, description, spectralPeaks, elementalAffinity, vibrationalNote } =
    specimen.harmonicResonance;

  const toggleSound = () => {
    if (isPlaying) {
      if (oscillator) {
        oscillator.stop();
        oscillator.disconnect();
      }
      setIsPlaying(false);
    } else {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(frequencyHz, ctx.currentTime);

        // Gentle soft attack and low volume for meditative bio-geometric lab ambient
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        setAudioCtx(ctx);
        setOscillator(osc);
        setIsPlaying(true);
      } catch (e) {
        console.error('AudioContext error:', e);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (oscillator) {
        try {
          oscillator.stop();
          oscillator.disconnect();
        } catch (_) {}
      }
      if (audioCtx) {
        try {
          audioCtx.close();
        } catch (_) {}
      }
    };
  }, [specimen.id]);

  const getElementalIcon = (affinity: string) => {
    if (affinity.includes('Ahi')) return <Flame className="w-4 h-4 text-amber-400" />;
    if (affinity.includes('Wai')) return <Droplets className="w-4 h-4 text-cyan-400" />;
    if (affinity.includes('Whenua')) return <Mountain className="w-4 h-4 text-emerald-400" />;
    return <Wind className="w-4 h-4 text-sky-300" />;
  };

  return (
    <div className="bg-[#070A08]/90 border border-[#D4AF37]/30 rounded-2xl p-5 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#0D1F17] text-[#D4AF37] border border-[#D4AF37]/30">
            <Zap className="w-4 h-4" />
          </span>
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
            HARMONIC RESONANCE & SPECTRAL FREQUENCY
          </h3>
        </div>

        <button
          onClick={toggleSound}
          className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition-all flex items-center gap-2 ${
            isPlaying
              ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)]'
              : 'bg-[#0D1F17] text-[#D4AF37] border-[#D4AF37]/40 hover:border-[#D4AF37]'
          }`}
        >
          {isPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>{isPlaying ? 'Mute Tone' : `Play ${frequencyHz}Hz Tone`}</span>
        </button>
      </div>

      {/* Main Frequency Display */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-[#0D1F17] via-[#070A08] to-[#0D1F17] border border-[#D4AF37]/40 mb-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div>
          <div className="text-2xl font-bold text-[#D4AF37] font-mono tracking-wider flex items-center gap-2">
            <span>{frequencyTitle}</span>
          </div>
          <p className="text-xs text-gray-300 font-sans mt-1 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Elemental Affinity Badge */}
        <div className="px-4 py-2.5 rounded-xl bg-[#070A08] border border-white/10 flex items-center gap-2 font-mono text-xs shrink-0">
          {getElementalIcon(elementalAffinity)}
          <div>
            <div className="text-[10px] text-gray-400">Elemental Affinity</div>
            <div className="text-white font-bold">{elementalAffinity}</div>
          </div>
        </div>

      </div>

      {/* Live Audio Sine Wave Visualizer Simulation */}
      <div className="my-4 bg-[#050806] p-3 rounded-xl border border-white/5 relative overflow-hidden">
        <div className="text-[10px] text-gray-400 font-mono uppercase mb-1 flex items-center justify-between">
          <span>Vibrational Wave Matrix</span>
          <span className="text-[#D4AF37]">{vibrationalNote}</span>
        </div>
        <div className="h-12 flex items-center justify-center gap-1">
          {Array.from({ length: 32 }).map((_, i) => {
            const height = isPlaying
              ? Math.sin(i * 0.4 + Date.now() * 0.005) * 18 + 22
              : Math.sin(i * 0.3) * 10 + 14;
            return (
              <div
                key={i}
                className="w-1.5 rounded-full bg-gradient-to-t from-[#D4AF37]/30 to-[#D4AF37] transition-all duration-150"
                style={{ height: `${height}px` }}
              />
            );
          })}
        </div>
      </div>

      {/* Spectral Peaks Table */}
      <div>
        <h4 className="text-xs font-bold text-gray-300 font-mono uppercase mb-2 flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>Infrared & NMR Spectral Peak Signature (cm⁻¹)</span>
        </h4>
        <div className="space-y-2">
          {spectralPeaks.map((peak, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-[#0D1F17]/80 border border-white/5 flex items-center justify-between font-mono text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 font-bold">
                  {peak.waveNumberCm1} cm⁻¹
                </span>
                <span className="text-gray-200">{peak.bandType}</span>
              </div>
              <span className="text-xs text-[#D4AF37] font-semibold">{peak.intensity}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
