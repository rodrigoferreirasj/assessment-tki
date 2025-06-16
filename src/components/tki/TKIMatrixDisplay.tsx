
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
      <CardContent className="p-6 sm:p-8 flex justify-center items-center min-h-[600px]">
        {/* Container for the entire chart including axes and labels */}
        {/* Increased width to w-[520px] (400 for boxes + 120 for side labels) */}
        {/* Increased height to h-[580px] (450 for boxes + 130 for top/bottom labels) */}
        <div className="relative" style={{ width: '520px', height: '580px' }}>
          
          {/* Assertiveness Axis Elements */}
          {/* Main Assertiveness Label - Moved further left */}
          <div className="absolute top-1/2 left-[5px] transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-sm font-bold text-muted-foreground select-none">
            ASSERTIVENESS
          </div>
          {/* Assertive Tick Label - Rotated and positioned */}
          <div className="absolute top-[calc(2.5rem+75px)] left-[40px] transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-xs font-semibold text-muted-foreground select-none">
            ASSERTIVE
          </div>
          {/* Unassertive Tick Label - Rotated and positioned */}
          <div className="absolute top-[calc(2.5rem+300px+75px)] left-[40px] transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-xs font-semibold text-muted-foreground select-none">
            UNASSERTIVE
          </div>
          {/* Vertical Axis Line - Positioned to the left of boxes area */}
          <div className="absolute top-[2.5rem] left-[calc(3rem+20px)] h-[450px] w-0.5 bg-foreground"></div> {/* 3rem from CardContent padding + 20px further for labels */}

          {/* Cooperativeness Axis Elements */}
          {/* Main Cooperativeness Label - Moved slightly up */}
          <div className="absolute bottom-[1rem] left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-bold text-muted-foreground select-none">
            COOPERATIVENESS
          </div>
           {/* Uncooperative Tick Label - Centered under first column, moved up */}
          <div className="absolute bottom-[3.5rem] left-[calc(3rem+20px+100px)] -translate-x-1/2 text-xs font-semibold text-muted-foreground select-none">
            UNCOOPERATIVE
          </div>
          {/* Cooperative Tick Label - Centered under second column, moved up */}
          <div className="absolute bottom-[3.5rem] left-[calc(3rem+20px+300px)] -translate-x-1/2 text-xs font-semibold text-muted-foreground select-none">
            COOPERATIVE
          </div>
          {/* Horizontal Axis Line - Positioned below boxes area, moved slightly up */}
          <div className="absolute top-[calc(2.5rem+450px)] left-[calc(3rem+20px)] w-[400px] h-0.5 bg-foreground"></div>
          
          {/* Matrix Content Area (400px width, 450px height for boxes) */}
          {/* Shifted right by 3rem + 20px to accommodate left axis labels */}
          {/* Shifted down by 2.5rem to accommodate potential top elements or give breathing room */}
          <div className="absolute top-[2.5rem] left-[calc(3rem+20px)] w-[400px] h-[450px]">
            {/* Top Row */}
            <div className="absolute top-0 left-0">
              <ModeBox modeKey="competing" />
            </div>
            <div className="absolute top-0 left-[200px]">
              <ModeBox modeKey="collaborating" />
            </div>

            {/* Middle Layer - Compromising */}
            <div className="absolute top-[150px] left-[100px]">
              <ModeBox modeKey="compromising" />
            </div>
            
            {/* Bottom Row */}
            <div className="absolute top-[300px] left-0">
              <ModeBox modeKey="avoiding" />
            </div>
            <div className="absolute top-[300px] left-[200px]">
              <ModeBox modeKey="accommodating" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

    