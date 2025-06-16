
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
      <CardContent className="p-6 sm:p-8 flex justify-center items-center min-h-[550px]"> {/* Increased min-height */}
        <div className="relative" style={{ width: '480px', height: '550px' }}> {/* Outer container for axes and matrix, height increased */}
          
          {/* Assertiveness Axis Elements */}
          <div className="absolute -left-12 top-[75px] -translate-y-1/2 text-xs font-semibold text-muted-foreground select-none">ASSERTIVE</div> {/* Aligned with center of top row boxes */}
          <div className="absolute -left-12 top-[375px] -translate-y-1/2 text-xs font-semibold text-muted-foreground select-none">UNASSERTIVE</div> {/* Aligned with center of bottom row boxes (300 + 150/2) */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 transform -rotate-90 whitespace-nowrap origin-center text-sm font-bold text-muted-foreground select-none">
            ASSERTIVENESS
          </div>
          <div className="absolute left-0 top-0 h-[450px] w-0.5 bg-foreground"></div> {/* Vertical Axis Line, height increased */}

          {/* Cooperativeness Axis Elements */}
          <div className="absolute -bottom-12 left-[100px] -translate-x-1/2 text-xs font-semibold text-muted-foreground select-none">UNCOOPERATIVE</div> {/* Centered under first column of boxes */}
          <div className="absolute -bottom-12 right-[100px] translate-x-1/2 text-xs font-semibold text-muted-foreground select-none">COOPERATIVE</div> {/* Centered under second column of boxes */}
          <div className="absolute -bottom-[68px] left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-bold text-muted-foreground select-none">
            COOPERATIVENESS
          </div>
          <div className="absolute bottom-0 left-0 w-[400px] h-0.5 bg-foreground"></div> {/* Horizontal Axis Line (relative to its new position) - This needs to be adjusted based on box container */}
          
          {/* Matrix Content Area (400px width, 450px height) */}
          <div className="absolute top-0 left-0 w-[400px] h-[450px]"> {/* Height increased */}
            {/* Top Row */}
            <div className="absolute top-0 left-0">
              <ModeBox modeKey="competing" />
            </div>
            <div className="absolute top-0 left-[200px]">
              <ModeBox modeKey="collaborating" />
            </div>

            {/* Middle Layer - Compromising */}
            <div className="absolute top-[150px] left-[100px]"> {/* Adjusted top */}
              <ModeBox modeKey="compromising" />
            </div>
            
            {/* Bottom Row */}
            <div className="absolute top-[300px] left-0"> {/* Adjusted top */}
              <ModeBox modeKey="avoiding" />
            </div>
            <div className="absolute top-[300px] left-[200px]"> {/* Adjusted top */}
              <ModeBox modeKey="accommodating" />
            </div>
          </div>
          {/* Adjust horizontal axis line to be at the bottom of the 450px box area */}
           <div className="absolute top-[450px] left-0 w-[400px] h-0.5 bg-foreground"></div>
        </div>
      </CardContent>
    </Card>
  );
}
