'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TKI_MODES, type TKIScores, TKIProfileKey } from '@/lib/tki-definitions';
import { useTheme } from 'next-themes'; // if using next-themes for dark mode
import { useEffect, useState } from 'react';

interface TKIResultsChartProps {
  scores: TKIScores;
}

// Helper to get resolved CSS variable values
const getCssVarValue = (varName: string) => {
    if (typeof window === 'undefined') return '#000000'; // Default for SSR
    return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
};


export function TKIResultsChart({ scores }: TKIResultsChartProps) {
  const [chartColors, setChartColors] = useState({
    competing: 'hsl(var(--chart-1))',
    collaborating: 'hsl(var(--chart-2))',
    compromising: 'hsl(var(--chart-3))',
    avoiding: 'hsl(var(--chart-4))',
    accommodating: 'hsl(var(--chart-5))',
  });
  
  // The theme might not be immediately available on client, so use effect.
  // This is only needed if chart colors depend on light/dark mode explicitly beyond CSS variables.
  // Recharts typically needs direct hex/rgb values, so resolving CSS vars is good.
  useEffect(() => {
    // Ensure this runs client-side
    setChartColors({
      competing: getCssVarValue('--chart-1'),
      collaborating: getCssVarValue('--chart-2'),
      compromising: getCssVarValue('--chart-3'),
      avoiding: getCssVarValue('--chart-4'),
      accommodating: getCssVarValue('--chart-5'),
    });
  }, []);


  const data = TKI_MODES.map(mode => ({
    name: mode.label,
    value: scores[mode.key],
    fill: chartColors[mode.key as TKIProfileKey], 
  }));

  // Find the highest score to highlight
  const maxScore = Math.max(...Object.values(scores));
  const dominantModes = TKI_MODES.filter(mode => scores[mode.key] === maxScore);

  return (
    <Card className="w-full shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Seu Perfil TKI</CardTitle>
        {dominantModes.length > 0 && (
           <CardDescription>
             Seu(s) estilo(s) predominante(s): {dominantModes.map(m => m.label).join(', ')}.
           </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <div className="h-[300px] md:h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} 
                interval={0}
                angle={-15}
                textAnchor="end"
                height={50}
              />
              <YAxis 
                allowDecimals={false} 
                tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} 
                domain={[0, Math.max(10, maxScore + 2)]} // Ensure Y axis accommodates scores
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                itemStyle={{ color: 'hsl(var(--popover-foreground))' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="value" name="Pontuação" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
