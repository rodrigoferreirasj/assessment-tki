
'use client';

import type { TKIScores, TKIProfileKey } from '@/lib/tki-definitions';
import { TKI_MODES } from '@/lib/tki-definitions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface TKIMatrixDisplayProps {
  scores: TKIScores;
}

export function TKIMatrixDisplay({ scores }: TKIMatrixDisplayProps) {
  const totalAchievedScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
  
  let maxPercentage = 0;
  const tkiModeDetails = TKI_MODES.map(mode => {
    const score = scores[mode.key];
    const percentage = totalAchievedScore > 0 ? Math.round((score / totalAchievedScore) * 100) : 0;
    if (percentage > maxPercentage) {
      maxPercentage = percentage;
    }
    
    let colorVar = '';
    let rawColor = '';
    if (mode.key === 'competing') { colorVar = '--chart-1'; rawColor = 'hsl(var(--chart-1))'; }
    else if (mode.key === 'collaborating') { colorVar = '--chart-2'; rawColor = 'hsl(var(--chart-2))'; }
    else if (mode.key === 'compromising') { colorVar = '--chart-3'; rawColor = 'hsl(var(--chart-3))'; }
    else if (mode.key === 'avoiding') { colorVar = '--chart-4'; rawColor = 'hsl(var(--chart-4))'; }
    else if (mode.key === 'accommodating') { colorVar = '--chart-5'; rawColor = 'hsl(var(--chart-5))'; }

    return {
      ...mode,
      score,
      percentage,
      rawColor,
    };
  });

  const getMode = (key: TKIProfileKey) => tkiModeDetails.find(m => m.key === key)!;

  const ModeBox = ({ modeKey, className }: { modeKey: TKIProfileKey; className?: string }) => {
    const mode = getMode(modeKey);
    const isDominant = mode.percentage === maxPercentage && maxPercentage > 0;
    const dominantBgStyle = isDominant ? { backgroundColor: mode.rawColor.replace('hsl(', 'hsla(').replace(')', ', 0.15)') } : {};

    return (
      <div
        className={cn(
          "border-[6px] p-2 flex flex-col items-center justify-center text-center",
          className
        )}
        style={{ borderColor: mode.rawColor, ...dominantBgStyle, width: '200px', height: '150px' }}
      >
        <span className="text-[10px] sm:text-xs font-semibold uppercase" style={{ color: mode.rawColor }}>
          {mode.label}
        </span>
        <span className="text-lg sm:text-xl font-bold mt-1 text-foreground">{mode.percentage}%</span>
      </div>
    );
  };
  
  return (
    <Card className="w-full shadow-xl overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Seu Perfil TKI Visualizado</CardTitle>
        <CardDescription>
          Seu estilo de lidar com conflitos no modelo Thomas-Kilmann. Os valores indicam o percentual de cada modo em relação ao seu perfil total.
          O(s) modo(s) com maior percentual é(são) destacado(s) com preenchimento.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 flex justify-center items-center min-h-[450px]">
        <div className="relative" style={{ width: '480px', height: '380px' }}> {/* Outer container for axes and matrix */}
          
          {/* Assertiveness Axis Elements */}
          <div className="absolute -left-12 top-[calc(150px/2)] -translate-y-1/2 text-xs font-semibold text-muted-foreground select-none">ASSERTIVE</div>
          <div className="absolute -left-12 bottom-[calc(150px/2)] translate-y-1/2 text-xs font-semibold text-muted-foreground select-none">UNASSERTIVE</div>
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 transform -rotate-90 whitespace-nowrap origin-center text-sm font-bold text-muted-foreground select-none">
            ASSERTIVENESS
          </div>
          <div className="absolute left-0 top-0 h-[300px] w-0.5 bg-foreground"></div> {/* Vertical Axis Line */}

          {/* Cooperativeness Axis Elements */}
          <div className="absolute -bottom-12 left-[calc(200px/2)] -translate-x-1/2 text-xs font-semibold text-muted-foreground select-none">UNCOOPERATIVE</div>
          <div className="absolute -bottom-12 right-[calc(200px/2)] translate-x-1/2 text-xs font-semibold text-muted-foreground select-none">COOPERATIVE</div>
          <div className="absolute -bottom-[68px] left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-bold text-muted-foreground select-none">
            COOPERATIVENESS
          </div>
          <div className="absolute bottom-0 left-0 w-[400px] h-0.5 bg-foreground"></div> {/* Horizontal Axis Line */}
          
          {/* Matrix Content Area (400px width, 300px height) */}
          <div className="absolute top-0 left-0 w-[400px] h-[300px]">
            {/* Top Row */}
            <div className="absolute top-0 left-0">
              <ModeBox modeKey="competing" />
            </div>
            <div className="absolute top-0 left-[200px]">
              <ModeBox modeKey="collaborating" />
            </div>

            {/* Bottom Row */}
            <div className="absolute top-[150px] left-0">
              <ModeBox modeKey="avoiding" />
            </div>
            <div className="absolute top-[150px] left-[200px]">
              <ModeBox modeKey="accommodating" />
            </div>
            
            {/* Center Box (Compromising) */}
            <div className="absolute top-[75px] left-[100px]">
              <ModeBox modeKey="compromising" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
