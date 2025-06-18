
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
    
    const rawColor = `hsl(var(${mode.chartColorVar}))`;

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
    // Use a lighter, more transparent version for the dominant box fill for better text contrast
    const dominantBgStyle = isDominant 
      ? { backgroundColor: mode.rawColor.replace('hsl(', 'hsla(').replace(')', ', 0.15)') } 
      : {};
    const textColorClass = isDominant ? 'text-white' : 'text-foreground';


    return (
      <div
        className={cn(
          "border-[6px] p-2 flex flex-col items-center justify-center text-center TKIMatrixDisplay__ModeBox",
          className,
          isDominant ? 'TKIMatrixDisplay__ModeBox--dominant' : ''
        )}
        style={{ borderColor: mode.rawColor, ...dominantBgStyle, width: '200px', height: '150px' }}
      >
        <span className={cn(
            "text-[10px] sm:text-xs font-semibold uppercase",
            isDominant ? 'text-white' : '' // Text color for label based on dominance
          )} 
          style={isDominant ? {} : { color: mode.rawColor }} // Explicit color for non-dominant for high contrast with white card
        >
          {mode.label}
        </span>
        <span className={cn(
            "text-lg sm:text-xl font-bold mt-1",
            textColorClass // Use determined text color for percentage
          )}
        >
          {mode.percentage}%
        </span>
      </div>
    );
  };
  
  return (
    <Card className="w-full shadow-xl overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Seu Perfil TKI Visualizado</CardTitle>
        <CardDescription>
          Seu estilo de lidar com conflitos no modelo Thomas-Kilmann. Os valores indicam o percentual de cada modo em relação ao seu perfil total.
          O(s) modo(s) com maior percentual é(são) destacado(s) com preenchimento e texto em branco.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 flex justify-center items-center min-h-[750px]">
        <div className="relative" style={{ width: 'calc(400px + 100px + 50px)', height: 'calc(450px + 100px + 50px + 50px)' }}>
          
          <div className="absolute top-[290px] left-[-47px] transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-sm font-bold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel">
            ASSERTIVENESS
          </div>
          <div className="absolute top-[calc(2.5rem+75px)] left-[3px] transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel">
            ASSERTIVE
          </div>
          <div className="absolute top-[calc(2.5rem+300px+75px)] left-[3px] transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel">
            UNASSERTIVE
          </div>
          <div className="absolute top-[calc(2.5rem+50px)] left-[calc(18px+50px)] h-[450px] w-0.5 bg-foreground TKIMatrixDisplay__AxisLine"></div>

          <div className="absolute bottom-[calc(1rem+50px)] left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-bold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel">
            COOPERATIVENESS
          </div>
          <div className="absolute bottom-[calc(3.5rem+50px)] left-[calc(3rem+20px+50px+100px)] -translate-x-1/2 text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel">
            UNCOOPERATIVE
          </div>
          <div className="absolute bottom-[calc(3.5rem+50px)] left-[calc(3rem+20px+50px+300px)] -translate-x-1/2 text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel">
            COOPERATIVE
          </div>
          <div className="absolute top-[calc(2.5rem+450px+50px)] left-[calc(3rem+20px+50px)] w-[400px] h-0.5 bg-foreground TKIMatrixDisplay__AxisLine"></div>
          
          <div className="absolute top-[calc(2.5rem+50px)] left-[calc(3rem+20px+50px)] w-[400px] h-[450px]">
            <div className="absolute top-0 left-0">
              <ModeBox modeKey="competing" />
            </div>
            <div className="absolute top-0 left-[200px]">
              <ModeBox modeKey="collaborating" />
            </div>

            <div className="absolute top-[150px] left-[100px]">
              <ModeBox modeKey="compromising" />
            </div>
            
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

