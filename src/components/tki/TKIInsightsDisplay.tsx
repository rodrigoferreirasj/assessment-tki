
'use client';

import { type TKIScores, TKI_MODES, type TKIMode } from '@/lib/tki-definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Info, ChevronRight } from 'lucide-react';
import { ModeIcon, getModeDetails } from './ModeDisplayIcons'; 
import { cn } from '@/lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface TKIInsightsDisplayProps {
  scores: TKIScores;
}

export function TKIInsightsDisplay({ scores }: TKIInsightsDisplayProps) {
  const rawScoresValues = Object.values(scores);
  const maxRawScore = Math.max(...rawScoresValues);
  // Calculate total sum of scores for percentage calculation
  // Each mode now has 10 questions, max score per mode is 50 (10*5). Max total score is 250.
  // The percentage should be relative to the maximum possible score for that mode (50),
  // or relative to the sum of all achieved scores if we want to show its proportion of the user's total responses.
  // The prompt mentioned "percentuais do total" which implies sum of achieved scores.
  const totalAchievedScore = rawScoresValues.reduce((sum, score) => sum + score, 0);
  
  const dominantModes = TKI_MODES.filter(mode => scores[mode.key] === maxRawScore && maxRawScore > 0);

  const ModeDetailsSection = ({ mode, isDominant }: { mode: TKIMode, isDominant?: boolean }) => {
    const percentage = totalAchievedScore > 0 ? Math.round((scores[mode.key] / totalAchievedScore) * 100) : 0;
    const scoreSuffix = isDominant ? `(Pontuação Bruta: ${scores[mode.key]})` : `(Seu Percentual da Pontuação Total: ${percentage}%)`;
    
    return (
      <>
        {isDominant && <CardDescription>Seu Percentual da Pontuação Total: {percentage}% {scoreSuffix}</CardDescription>}
        <div className="space-y-3 text-sm mt-3">
          <div>
            <h4 className={cn("font-semibold", mode.colorClass)}>Lema:</h4>
            <p className="text-foreground/80 italic">"{mode.lema}"</p>
          </div>
          <div>
            <h4 className={cn("font-semibold", mode.colorClass)}>Descrição:</h4>
            <p className="text-foreground/80">{mode.description}</p>
          </div>
          <div>
            <h4 className={cn("font-semibold", mode.colorClass)}>Quando é útil:</h4>
            <p className="text-foreground/80">{mode.quandoUtil}</p>
          </div>
          <div>
            <h4 className={cn("font-semibold", mode.colorClass)}>Quando pode ser prejudicial:</h4>
            <p className="text-foreground/80">{mode.quandoPrejudicial}</p>
          </div>
        </div>
      </>
    );
  };


  return (
    <Card className="w-full shadow-xl mt-8">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary flex items-center">
          <Sparkles className="mr-2 h-6 w-6"/>
          Seu(s) Estilo(s) Dominante(s) de Conflito
        </CardTitle>
        <CardDescription>
          Com base em suas respostas, este(s) é(são) o(s) seu(s) estilo(s) predominante(s) de lidar com conflitos, conforme o Inventário de Estilos de Conflito (IEC-50).
        </CardDescription>
      </CardHeader>
      <CardContent>
        {dominantModes.length > 0 ? (
          dominantModes.map(mode => {
            const modeDetails = getModeDetails(mode.key); 
            if (!modeDetails) return null;
            return (
              <Card key={mode.key} className="mb-6 shadow-md bg-card/80">
                <CardHeader>
                  <CardTitle className={cn("text-xl flex items-center gap-2", modeDetails.colorClass)}>
                    <ModeIcon modeKey={mode.key} className="h-6 w-6" /> 
                    {modeDetails.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ModeDetailsSection mode={modeDetails} isDominant={true} />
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
                Entendendo Todos os Estilos de Conflito (IEC-50)
            </h3>
            <p className="text-sm text-foreground/70 mb-6">
              Cada pessoa utiliza uma combinação de todos os cinco estilos de conflito. Conhecer todos eles pode ajudá-lo a escolher o modo mais apropriado para diferentes situações. Abaixo estão as descrições de cada estilo e seu percentual nesta avaliação:
            </p>
            <Accordion type="single" collapsible className="w-full">
              {TKI_MODES.map(mode => {
                 const modeDetails = getModeDetails(mode.key);
                 if (!modeDetails) return null;
                 const percentage = totalAchievedScore > 0 ? Math.round((scores[mode.key] / totalAchievedScore) * 100) : 0;
                 return (
                   <AccordionItem value={mode.key} key={mode.key}>
                    <AccordionTrigger className={cn("hover:no-underline text-left group", modeDetails.colorClass)}>
                        <div className="flex items-center gap-2 w-full">
                            <ModeIcon modeKey={mode.key} className="h-5 w-5" />
                            <span className="flex-grow font-semibold">{mode.label} (Seu Percentual: {percentage}%)</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pl-1">
                        <ModeDetailsSection mode={modeDetails} />
                    </AccordionContent>
                   </AccordionItem>
                 );
              })}
            </Accordion>
        </div>
      </CardContent>
    </Card>
  );
}
