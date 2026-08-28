import React, { useMemo } from 'react';
import { BotanicalSpecimen } from '../types';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip, Legend 
} from 'recharts';
import { Activity } from 'lucide-react';

interface RadarProfileChartProps {
  specimen: BotanicalSpecimen;
}

export const RadarProfileChart: React.FC<RadarProfileChartProps> = ({ specimen }) => {
  const radarData = useMemo(() => {
    // We deterministically generate profile metrics based on the specimen's properties
    const hasCategory = (cat: string) => specimen.medicinalCategories.includes(cat as any) ? 100 : 30;
    
    // Potency and Resonance factors derived from data
    const freqFactor = Math.min((specimen.harmonicResonance.frequencyHz / 852) * 100, 100);
    const weightFactor = specimen.molecularWeight ? Math.min((parseFloat(specimen.molecularWeight) / 500) * 100, 100) : 50;

    return [
      { subject: 'Antimicrobial', value: hasCategory('Antimicrobial'), fullMark: 100 },
      { subject: 'Anti-inflammatory', value: hasCategory('Anti-inflammatory'), fullMark: 100 },
      { subject: 'Analgesic', value: hasCategory('Analgesic'), fullMark: 100 },
      { subject: 'Skin Healing', value: hasCategory('Skin Healing'), fullMark: 100 },
      { subject: 'Resonance freq.', value: freqFactor, fullMark: 100 },
      { subject: 'Molecular Weight', value: weightFactor, fullMark: 100 },
    ];
  }, [specimen]);

  const customColor = specimen.accentColor || '#00FF87';

  return (
    <div className="bg-[#070A08]/90 border border-white/10 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#0D1F17] text-white border border-white/10">
            <Activity className="w-4 h-4" />
          </span>
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
            HARMONIC RESONANCE & MEDICINAL POTENCY PROFILE
          </h3>
        </div>
      </div>

      <div className="h-72 w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontFamily: 'monospace' }} 
            />
            <PolarRadiusAxis 
              angle={30} 
              domain={[0, 100]} 
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
              axisLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#070A08', 
                borderColor: 'rgba(255,255,255,0.1)', 
                color: '#fff', 
                fontFamily: 'monospace', 
                fontSize: '12px' 
              }} 
            />
            <Radar
              name={specimen.maoriNameWithMacron}
              dataKey="value"
              stroke={customColor}
              fill={customColor}
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
