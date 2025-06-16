
'use client';

import type { TKIScores, TKIProfileKey } from '@/lib/tki-definitions';
import { TKI_MODES } from '@/lib/tki-definitions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface TKIMatrixDisplayProps {
  scores: TKIScores;
}

export function TKIMatrixDisplay({ scores }: TKIMatrixDisplayProps) {
  const totalAchievedScore = Object.values(scores).reduce((sum, score) => sum + score, 0);

  const tkiModeDetails = TKI_MODES.map(mode => {
    const score = scores[mode.key];
    const percentage = totalAchievedScore > 0 ? Math.round((score / totalAchievedScore) * 100) : 0;
    
    let colorVar = '';
    if (mode.key === 'competing') colorVar = '--chart-1';
    else if (mode.key === 'collaborating') colorVar = '--chart-2';
    else if (mode.key === 'compromising') colorVar = '--chart-3';
    else if (mode.key === 'avoiding') colorVar = '--chart-4';
    else if (mode.key === 'accommodating') colorVar = '--chart-5';

    return {
      ...mode,
      score,
      percentage,
      colorStyle: {
        borderColor: `hsl(var(${colorVar}))`,
        color: `hsl(var(${colorVar}))`,
      },
    };
  });

  const getMode = (key: TKIProfileKey) => tkiModeDetails.find(m => m.key === key)!;

  return (
    <Card className="w-full shadow-xl overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Seu Perfil TKI Visualizado</CardTitle>
        <CardDescription>
          Seu estilo de lidar com conflitos no modelo Thomas-Kilmann. Os valores indicam o percentual de cada modo em relação ao seu perfil total.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="relative max-w-xl mx-auto">
          {/* Assertiveness Labels */}
          <div className="absolute -left-5 xs:-left-6 sm:-left-8 md:-left-10 top-0 bottom-8 sm:bottom-10 flex flex-col justify-between items-center w-8 xs:w-10 sm:w-12 py-4 xs:py-6 sm:py-10 text-[0.6rem] xs:text-xs text-muted-foreground select-none">
            <span className="transform -rotate-90 whitespace-nowrap">ASSERTIVO</span>
            <span className="transform -rotate-90 whitespace-nowrap">NÃO ASSERTIVO</span>
          </div>
          
          {/* Cooperativeness Labels */}
          <div className="absolute -bottom-3 xs:-bottom-4 sm:-bottom-5 left-8 xs:left-10 sm:left-12 right-0 flex justify-between items-center h-8 xs:h-10 text-[0.6rem] xs:text-xs text-muted-foreground select-none pr-2 sm:pr-0">
            <span>NÃO COOPERATIVO</span>
            <span>COOPERATIVO</span>
          </div>

          {/* Main Grid for TKI modes */}
          <div className="grid grid-cols-2 gap-1 xs:gap-2 sm:gap-4 pl-5 xs:pl-6 sm:pl-10 pr-1 xs:pr-2 sm:pr-4 pt-1 xs:pt-2 sm:pt-4 pb-5 xs:pb-6 sm:pb-10">
            {/* Competing */}
            <div
              className="border-2 xs:border-4 p-2 sm:p-3 md:p-4 aspect-[3/2] flex flex-col items-center justify-center text-center"
              style={getMode('competing').colorStyle}
            >
              <span className="text-[0.6rem] xs:text-xs sm:text-sm font-semibold" style={{ color: getMode('competing').colorStyle.color }}>
                {getMode('competing').label.toUpperCase()}
              </span>
              <span className="text-lg xs:text-xl sm:text-2xl font-bold mt-1 text-foreground">{getMode('competing').percentage}%</span>
            </div>

            {/* Collaborating */}
            <div
              className="border-2 xs:border-4 p-2 sm:p-3 md:p-4 aspect-[3/2] flex flex-col items-center justify-center text-center"
              style={getMode('collaborating').colorStyle}
            >
              <span className="text-[0.6rem] xs:text-xs sm:text-sm font-semibold" style={{ color: getMode('collaborating').colorStyle.color }}>
                {getMode('collaborating').label.toUpperCase()}
              </span>
              <span className="text-lg xs:text-xl sm:text-2xl font-bold mt-1 text-foreground">{getMode('collaborating').percentage}%</span>
            </div>

            {/* Compromising */}
            <div className="col-span-2 flex justify-center my-1 xs:my-2 sm:my-0 md:my-0"> {/* Adjusted margin for smaller screens */}
              <div
                className="border-2 xs:border-4 p-2 sm:p-3 md:p-4 aspect-[4/3] w-[45%] xs:w-1/2 sm:w-[40%] md:w-1/3 flex flex-col items-center justify-center text-center" // Adjusted width
                style={getMode('compromising').colorStyle}
              >
                <span className="text-[0.6rem] xs:text-xs sm:text-sm font-semibold" style={{ color: getMode('compromising').colorStyle.color }}>
                  {getMode('compromising').label.toUpperCase()}
                </span>
                <span className="text-lg xs:text-xl sm:text-2xl font-bold mt-1 text-foreground">{getMode('compromising').percentage}%</span>
              </div>
            </div>

            {/* Avoiding */}
            <div
              className="border-2 xs:border-4 p-2 sm:p-3 md:p-4 aspect-[3/2] flex flex-col items-center justify-center text-center"
              style={getMode('avoiding').colorStyle}
            >
              <span className="text-[0.6rem] xs:text-xs sm:text-sm font-semibold" style={{ color: getMode('avoiding').colorStyle.color }}>
                {getMode('avoiding').label.toUpperCase()}
              </span>
              <span className="text-lg xs:text-xl sm:text-2xl font-bold mt-1 text-foreground">{getMode('avoiding').percentage}%</span>
            </div>

            {/* Accommodating */}
            <div
              className="border-2 xs:border-4 p-2 sm:p-3 md:p-4 aspect-[3/2] flex flex-col items-center justify-center text-center"
              style={getMode('accommodating').colorStyle}
            >
              <span className="text-[0.6rem] xs:text-xs sm:text-sm font-semibold" style={{ color: getMode('accommodating').colorStyle.color }}>
                {getMode('accommodating').label.toUpperCase()}
              </span>
              <span className="text-lg xs:text-xl sm:text-2xl font-bold mt-1 text-foreground">{getMode('accommodating').percentage}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
