import React, { useState, useEffect, useMemo } from 'react';
import { RongoaPreparation } from '../types';
import { Droplets, Wind, TestTube, Leaf, FlaskConical, Activity, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ExtractionEfficiencyGraphProps {
  preparations: RongoaPreparation[];
}

type PrepType = RongoaPreparation['preparationType'];

const EFFICIENCY_DATA: Record<PrepType, { volatiles: number; water: number; lipids: number; color: string; icon: React.ElementType; description: string }> = {
  'Infusion (Waikawa)': { 
    volatiles: 40, water: 95, lipids: 15, 
    color: '#00F0FF', icon: Droplets, 
    description: 'Rapid extraction of hydrophilic compounds (tannins, glycosides). Mild heat preserves some terpenes but loses highly volatile fractions.' 
  },
  'Poultice (Kōpū)': { 
    volatiles: 60, water: 70, lipids: 50, 
    color: '#00FF87', icon: Leaf, 
    description: 'Raw maceration preserves enzymatic integrity. Ideal for direct transdermal transfer of heavy alkaloids and mucilage.' 
  },
  'Steam Vapor (Tawhiu)': { 
    volatiles: 100, water: 30, lipids: 5, 
    color: '#D4AF37', icon: Wind, 
    description: 'Thermal kinetic release of low-molecular-weight monoterpenes and volatile aromatic oils directly to mucosal tissue.' 
  },
  'Topical Balm / Oil': { 
    volatiles: 50, water: 5, lipids: 100, 
    color: '#FF007A', icon: TestTube, 
    description: 'Lipophilic solvent draws out heavy resins, diterpenes, waxes, and structurally dense compounds that repel water.' 
  },
  'Chew / Decoction': { 
    volatiles: 20, water: 90, lipids: 40, 
    color: '#FFD700', icon: FlaskConical, 
    description: 'Aggressive mechanical and thermal breakdown extracts deep structural alkaloids, dense saponins, and robust starches.' 
  },
  'Gargle (Wāhakawa)': { 
    volatiles: 40, water: 85, lipids: 10, 
    color: '#39FF14', icon: Activity, 
    description: 'Targeted mucosal extraction delivering astringent tannins and soothing polysaccharides directly to inflamed epithelial cells.' 
  }
};

export const ExtractionEfficiencyGraph: React.FC<ExtractionEfficiencyGraphProps> = ({ preparations }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset if preparations change
  useEffect(() => {
    setActiveIndex(0);
  }, [preparations]);

  if (!preparations || preparations.length === 0) return null;

  const activePrep = preparations[activeIndex];
  const metrics = EFFICIENCY_DATA[activePrep.preparationType] || EFFICIENCY_DATA['Infusion (Waikawa)'];
  const Icon = metrics.icon;

  const chartData = useMemo(() => [
    { name: 'Volatiles', value: metrics.volatiles, color: '#00F0FF' },
    { name: 'Hydrophilic', value: metrics.water, color: '#00FF87' },
    { name: 'Lipophilic', value: metrics.lipids, color: '#D4AF37' }
  ], [metrics]);

  return (
    <div className="bg-[#050806]/80 border border-[#00FF87]/20 rounded-xl p-5 mb-6 shadow-inner relative overflow-hidden">
      
      {/* Background Glow */}
      <div 
        className="absolute -top-10 -right-10 w-32 h-32 blur-3xl opacity-10 pointer-events-none transition-colors duration-700" 
        style={{ backgroundColor: metrics.color }} 
      />

      <div className="flex items-center gap-2 mb-4 text-[#00FF87]">
        <BarChart3 className="w-4 h-4" />
        <h4 className="text-xs font-bold font-mono uppercase tracking-widest">
          Chemical Extraction Efficiency
        </h4>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
        {preparations.map((prep, i) => {
          const isActive = i === activeIndex;
          const prepMetrics = EFFICIENCY_DATA[prep.preparationType];
          const PrepIcon = prepMetrics?.icon || FlaskConical;
          
          return (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-[#0D1F17] text-white border-white/30 shadow-md'
                  : 'bg-transparent text-gray-400 border-white/5 hover:border-white/15 hover:text-gray-200'
              }`}
              style={{
                borderColor: isActive ? prepMetrics?.color : undefined,
                boxShadow: isActive ? `0 0 10px ${prepMetrics?.color}40` : undefined,
              }}
            >
              <PrepIcon className="w-3.5 h-3.5" style={{ color: isActive ? prepMetrics?.color : undefined }} />
              <span>{prep.preparationType}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center relative z-10">
        
        {/* Recharts Bar Chart */}
        <div className="h-40 w-full bg-[#070A08]/50 rounded-xl p-2 border border-white/5">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={chartData} 
              layout="vertical" 
              margin={{ top: 5, right: 20, left: -15, bottom: 5 }}
            >
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={85} 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#9CA3AF', fontSize: 10, fontFamily: 'monospace' }} 
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                contentStyle={{ 
                  backgroundColor: '#070A08', 
                  borderColor: 'rgba(255,255,255,0.1)', 
                  color: '#fff', 
                  fontSize: '11px', 
                  fontFamily: 'monospace' 
                }}
                formatter={(value: number) => [`${value}%`, 'Efficiency']}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Info Box */}
        <div className="p-4 rounded-xl bg-[#070A08] border border-white/5 flex flex-col justify-center h-full">
          <div className="flex items-center gap-2 mb-2">
            <Icon className="w-4 h-4" style={{ color: metrics.color }} />
            <span className="text-xs font-bold font-mono text-white tracking-wide">
              {activePrep.preparationType} Profile
            </span>
          </div>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            {metrics.description}
          </p>
        </div>

      </div>
    </div>
  );
};
