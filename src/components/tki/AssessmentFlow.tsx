
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TKI_QUESTIONS, INITIAL_SCORES, type TKIScores, TKI_MODES, type TKIProfileKey } from '@/lib/tki-definitions';
import { TKIQuestionDisplay } from './TKIQuestionDisplay';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function AssessmentFlow() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const router = useRouter();

  // Initialize individualAnswers with null or a value indicating "not answered"
  const [individualAnswers, setIndividualAnswers] = useState<(number | null)[]>(
    Array(TKI_QUESTIONS.length).fill(null)
  );

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const handleAnswer = (chosenScore: number) => {
    const newAnswers = [...individualAnswers];
    newAnswers[currentQuestionIndex] = chosenScore;
    setIndividualAnswers(newAnswers);

    if (currentQuestionIndex < TKI_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      // Assessment finished
      const endTime = Date.now();
      const duration = startTime ? Math.round((endTime - startTime) / 1000) : 0; // duration in seconds
      
      // Calculate final scores based on all individual answers
      const finalScores: TKIScores = TKI_MODES.reduce((acc, mode) => {
        acc[mode.key] = 0;
        return acc;
      }, {} as TKIScores);

      TKI_QUESTIONS.forEach((q, index) => {
        const answerValue = newAnswers[index];
        if (answerValue !== null) { // Only count answered questions
          finalScores[q.mode] += answerValue;
        }
      });
      
      const finalQueryParams = new URLSearchParams();
      for (const key in finalScores) {
        finalQueryParams.append(key, (finalScores[key as TKIProfileKey]).toString());
      }
      finalQueryParams.append('duration', duration.toString());

      router.push(`/results?${finalQueryParams.toString()}`);
    }
  };

  const handleGoBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prevIndex => prevIndex - 1);
    }
  };

  const progressPercentage = ((currentQuestionIndex + 1) / TKI_QUESTIONS.length) * 100;

  if (TKI_QUESTIONS.length === 0) {
    return <p>Nenhuma questão de avaliação carregada.</p>;
  }

  const currentQuestion = TKI_QUESTIONS[currentQuestionIndex];

  return (
    <div className="flex flex-col items-center w-full space-y-8">
      {currentQuestionIndex === 0 && (
         <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary">Inventário de Estilos de Conflito (IEC-50)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-foreground/80">
            <p>Este questionário foi desenhado para ajudar você a entender como reage em situações de conflito. Pense em como você se comporta tipicamente em situações de desacordo, seja no trabalho, em casa ou com amigos.</p>
            <p>Para cada uma das 50 afirmações abaixo, avalie com que frequência ela descreve sua atitude, usando a seguinte escala:</p>
            <ul className="list-disc list-inside pl-4 space-y-1">
              <li><span className="font-semibold">1 = Nunca ou Raramente</span></li>
              <li><span className="font-semibold">2 = Ocasionalmente</span></li>
              <li><span className="font-semibold">3 = Frequentemente</span></li>
              <li><span className="font-semibold">4 = Geralmente</span></li>
              <li><span className="font-semibold">5 = Sempre ou Quase Sempre</span></li>
            </ul>
            <p className="pt-2">Não há respostas "certas" ou "erradas". A honestidade é a chave para um resultado útil.</p>
          </CardContent>
        </Card>
      )}

      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-2">
          <Button variant="ghost" size="sm" onClick={() => router.push('/')} className="text-foreground/70 hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar ao Início
          </Button>
          <span className="text-sm text-foreground/70">Progresso</span>
        </div>
        <Progress value={progressPercentage} aria-label={`${Math.round(progressPercentage)}% completo`} className="w-full h-3 shadow-inner" />
      </div>
      <TKIQuestionDisplay
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={TKI_QUESTIONS.length}
        onAnswer={handleAnswer}
        onGoBack={handleGoBack}
        isFirstQuestion={currentQuestionIndex === 0}
        initialSelectedValue={individualAnswers[currentQuestionIndex]}
      />
    </div>
  );
}

    