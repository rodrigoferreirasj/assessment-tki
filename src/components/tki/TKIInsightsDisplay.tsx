'use client';

import { useEffect, useState } from 'react';
import { generateTKIInsights, type GenerateTKIInsightsOutput } from '@/ai/flows/generate-tki-insights';
import { type TKIScores, TKI_MODES, TKIProfileKey } from '@/lib/tki-definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ModeIcon } from './ModeDisplayIcons';

interface TKIInsightsDisplayProps {
  scores: TKIScores;
}

export function TKIInsightsDisplay({ scores }: TKIInsightsDisplayProps) {
  const [insights, setInsights] = useState<GenerateTKIInsightsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchInsights() {
      try {
        setIsLoading(true);
        setError(null);
        // Map scores to the format expected by the AI flow (already matching)
        const formattedScores = {
            competing: scores.competing,
            collaborating: scores.collaborating,
            compromising: scores.compromising,
            avoiding: scores.avoiding,
            accommodating: scores.accommodating,
        };
        const result = await generateTKIInsights(formattedScores);
        setInsights(result);
      } catch (e) {
        console.error("Failed to generate TKI insights:", e);
        setError("Não foi possível gerar os insights. Tente novamente mais tarde.");
        toast({
          title: "Erro ao Gerar Insights",
          description: "Houve um problema ao contatar o serviço de IA. Por favor, tente novamente.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchInsights();
  }, [scores, toast]);

  return (
    <Card className="w-full shadow-xl mt-8">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary flex items-center">
          <Sparkles className="mr-2 h-6 w-6"/>
          Insights Personalizados
        </CardTitle>
        <CardDescription>
          Entenda o que seu perfil TKI significa na prática. (Insights gerados por IA em Inglês)
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center min-h-[200px] space-x-2 text-foreground/70">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-lg">Gerando seus insights...</p>
          </div>
        )}
        {error && !isLoading && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Erro</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {insights && !isLoading && !error && (
          <div className="space-y-4">
            <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert p-4 bg-secondary/30 rounded-lg shadow">
              <h3 className="font-semibold text-lg text-primary">Análise do Perfil:</h3>
              <p className="text-foreground/90 whitespace-pre-line">{insights.insights}</p>
            </div>
          </div>
        )}
        <div className="mt-6 space-y-4">
            <h4 className="text-lg font-semibold text-foreground/90">Entendendo os Modos TKI:</h4>
            {TKI_MODES.map(mode => (
                 <Card key={mode.key} className="bg-card/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-md flex items-center gap-2">
                            <ModeIcon modeKey={mode.key} className="h-5 w-5" />
                            {mode.label} (Sua Pontuação: {scores[mode.key]})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/80">{mode.description}</p>
                    </CardContent>
                 </Card>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
