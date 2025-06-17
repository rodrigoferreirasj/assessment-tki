
'use client';

import { type TKIScores, TKI_MODES, type TKIMode } from '@/lib/tki-definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Info } from 'lucide-react';
import { ModeIcon, getModeDetails } from './ModeDisplayIcons'; 
import { cn } from '@/lib/utils';

interface TKIInsightsDisplayProps {
  scores: TKIScores;
}

export function TKIInsightsDisplay({ scores }: TKIInsightsDisplayProps) {
  const rawScoresValues = Object.values(scores);
  const maxRawScore = Math.max(...rawScoresValues);
  const totalAchievedScore = rawScoresValues.reduce((sum, score) => sum + score, 0);
  
  const dominantModes = TKI_MODES.filter(mode => scores[mode.key] === maxRawScore && maxRawScore > 0);

  return (
    <Card className="w-full shadow-xl mt-8">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary flex items-center">
          <Sparkles className="mr-2 h-6 w-6"/>
          Seu(s) Estilo(s) Dominante(s)
        </CardTitle>
        <CardDescription>
          Com base em suas respostas, este(s) é(são) o(s) seu(s) estilo(s) predominante(s) de lidar com conflitos.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {dominantModes.length > 0 ? (
          dominantModes.map(mode => {
            const modeDetails = getModeDetails(mode.key); 
            const percentage = totalAchievedScore > 0 ? Math.round((scores[mode.key] / totalAchievedScore) * 100) : 0;
            return (
              <Card key={mode.key} className="mb-6 shadow-md bg-card/80">
                <CardHeader>
                  <CardTitle className={cn("text-xl flex items-center gap-2", modeDetails?.colorClass)}>
                    <ModeIcon modeKey={mode.key} className="h-6 w-6" /> 
                    {mode.label}
                  </CardTitle>
                  <CardDescription>Seu Percentual: {percentage}% (Pontuação Bruta: {scores[mode.key]})</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className={cn("font-semibold", modeDetails?.colorClass)}>Objetivo:</h4>
                    <p className="text-foreground/80">{mode.objetivo}</p>
                  </div>
                  <div>
                    <h4 className={cn("font-semibold", modeDetails?.colorClass)}>Postura:</h4>
                    <p className="text-foreground/80">{mode.postura}</p>
                  </div>
                  <div>
                    <h4 className={cn("font-semibold", modeDetails?.colorClass)}>Tipo de Raciocínio:</h4>
                    <p className="text-foreground/80">{mode.tipoRaciocinio}</p>
                  </div>
                  <div>
                    <h4 className={cn("font-semibold", modeDetails?.colorClass)}>Resultado Típico:</h4>
                    <p className="text-foreground/80">{mode.resultado}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Alert variant="default" className="mt-4">
            <Info className="h-4 w-4" />
            <AlertTitle>Nenhum estilo dominante</AlertTitle>
            <AlertDescription>Não foi possível determinar um estilo dominante com base nas suas respostas ou todas as pontuações foram zero.</AlertDescription>
          </Alert>
        )}

        <div className="mt-10 pt-6 border-t border-border/50">
            <h3 className="text-xl font-semibold text-foreground/90 mb-4 flex items-center">
                <Info className="mr-2 h-5 w-5 text-primary"/>
                Entendendo Todos os Modos TKI
            </h3>
            <p className="text-sm text-foreground/70 mb-6">
              Cada pessoa utiliza uma combinação de todos os cinco modos de conflito. Conhecer todos eles pode ajudá-lo a escolher o modo mais apropriado para diferentes situações. Abaixo estão as descrições de cada modo e seu percentual nesta avaliação:
            </p>
            <div className="space-y-4">
              {TKI_MODES.map(mode => {
                 const modeDetails = getModeDetails(mode.key);
                 const percentage = totalAchievedScore > 0 ? Math.round((scores[mode.key] / totalAchievedScore) * 100) : 0;
                 return (
                   <Card key={mode.key} className="bg-card/50">
                      <CardHeader className="pb-2">
                          <CardTitle className={cn("text-md flex items-center gap-2", modeDetails?.colorClass)}>
                              <ModeIcon modeKey={mode.key} className="h-5 w-5" />
                              {mode.label} (Seu Percentual: {percentage}%)
                          </CardTitle>
                      </CardHeader>
                      <CardContent>
                          <p className="text-sm text-foreground/80">{mode.description}</p>
                      </CardContent>
                   </Card>
                 );
              })}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
