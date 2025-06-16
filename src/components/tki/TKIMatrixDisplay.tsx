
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
      colorVar,
      rawColor, // Store raw HSL string
      colorStyle: {
        borderColor: `hsl(var(${colorVar}))`,
        color: `hsl(var(${colorVar}))`,
      },
    };
  });

  const getMode = (key: TKIProfileKey) => tkiModeDetails.find(m => m.key === key)!;

  const ModeBox = ({ modeKey }: { modeKey: TKIProfileKey }) => {
    const mode = getMode(modeKey);
    const isDominant = mode.percentage === maxPercentage && maxPercentage > 0;
    // For HSL, to make it transparent, we use hsla(). Example: hsl(50 80% 50%) becomes hsla(50 80% 50% / 0.25)
    const dominantBgStyle = isDominant ? { backgroundColor: mode.rawColor.replace('hsl(', 'hsla(').replace(')', ', 0.25)') } : {};


    return (
      <div
        className={cn(
          "border-4 p-3 sm:p-4 flex flex-col items-center justify-center text-center h-full w-full", // Removed aspect-square, ensured h-full w-full
        )}
        style={{ ...mode.colorStyle, ...dominantBgStyle }}
      >
        <span className="text-[0.65rem] xs:text-xs sm:text-sm font-semibold" style={{ color: mode.colorStyle.color }}>
          {mode.label.toUpperCase()}
        </span>
        <span className="text-xl xs:text-2xl sm:text-3xl font-bold mt-1 text-foreground">{mode.percentage}%</span>
      </div>
    );
  };
  
  return (
    <Card className="w-full shadow-xl overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Seu Perfil TKI Visualizado</CardTitle>
        <CardDescription>
          Seu estilo de lidar com conflitos no modelo Thomas-Kilmann. Os valores indicam o percentual de cada modo em relação ao seu perfil total.
          O(s) modo(s) com maior percentual é(são) destacado(s).
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="relative max-w-lg mx-auto">
          {/* Assertiveness Axis Line & Labels */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-border -z-10"></div>
          <div className="absolute -left-6 xs:-left-8 sm:-left-12 top-0 bottom-0 flex flex-col justify-between items-center w-10 xs:w-12 sm:w-16 py-2 text-xs sm:text-sm font-medium text-muted-foreground select-none">
            <span className="transform -rotate-90 whitespace-nowrap origin-center -translate-y-1/2 relative top-[16.66%]">ASSERTIVO</span> {/* Adjusted for 3 rows */}
            <span className="transform -rotate-90 whitespace-nowrap origin-center translate-y-1/2 relative bottom-[16.66%]">NÃO ASSERTIVO</span> {/* Adjusted for 3 rows */}
          </div>
          
          {/* Cooperativeness Axis Line & Labels */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-border -z-10"></div>
          <div className="absolute -bottom-5 xs:-bottom-6 sm:-bottom-8 left-0 right-0 flex justify-between items-center h-10 text-xs sm:text-sm font-medium text-muted-foreground select-none px-2">
            <span className="whitespace-nowrap relative left-[16.66%] -translate-x-1/2">NÃO COOPERATIVO</span> {/* Adjusted for 3 columns */}
            <span className="whitespace-nowrap relative right-[16.66%] translate-x-1/2">COOPERATIVO</span> {/* Adjusted for 3 columns */}
          </div>

          {/* Main Grid for TKI modes - 3x3 cross shape */}
          <div className="grid grid-cols-3 grid-rows-3 h-72 sm:h-96"> {/* No gap, added fixed height */}
            {/* Row 1 */}
            <div /> {/* R1 C1 - Empty */}
            <div className="col-start-2 row-start-1"><ModeBox modeKey="competing" /></div> {/* R1 C2 */}
            <div /> {/* R1 C3 - Empty */}

            {/* Row 2 */}
            <div className="col-start-1 row-start-2"><ModeBox modeKey="avoiding" /></div> {/* R2 C1 */}
            <div className="col-start-2 row-start-2"><ModeBox modeKey="compromising" /></div> {/* R2 C2 */}
            <div className="col-start-3 row-start-2"><ModeBox modeKey="collaborating" /></div> {/* R2 C3 */}
            
            {/* Row 3 */}
            <div /> {/* R3 C1 - Empty */}
            <div className="col-start-2 row-start-3"><ModeBox modeKey="accommodating" /></div> {/* R3 C2 */}
            <div /> {/* R3 C3 - Empty */}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
