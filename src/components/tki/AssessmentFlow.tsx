
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TKI_QUESTIONS, INITIAL_SCORES, type TKIScores, type TKIProfileKey } from '@/lib/tki-definitions';
import { TKIQuestionDisplay } from './TKIQuestionDisplay';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function AssessmentFlow() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<TKIScores>(INITIAL_SCORES);
  const [startTime, setStartTime] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const handleAnswer = (chosenScore: number) => {
    const currentQuestion = TKI_QUESTIONS[currentQuestionIndex];
    const modeToUpdate = currentQuestion.mode;

    const newScores = {
      ...scores,
      [modeToUpdate]: scores[modeToUpdate] + chosenScore,
    };
    
    setScores(newScores);

    if (currentQuestionIndex < TKI_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      // Assessment finished
      const endTime = Date.now();
      const duration = startTime ? Math.round((endTime - startTime) / 1000) : 0; // duration in seconds
      
      const finalQueryParams = new URLSearchParams();
      for (const key in newScores) {
        finalQueryParams.append(key, (newScores[key as TKIProfileKey]).toString());
      }
      finalQueryParams.append('duration', duration.toString());

      router.push(`/results?${finalQueryParams.toString()}`);
    }
  };

  const progressPercentage = ((currentQuestionIndex + 1) / TKI_QUESTIONS.length) * 100;

  if (TKI_QUESTIONS.length === 0) {
    return <p>Nenhuma questão de avaliação carregada.</p>;
  }

  const currentQuestion = TKI_QUESTIONS[currentQuestionIndex];

  return (
    <div className="flex flex-col items-center w-full space-y-8">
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
      />
    </div>
  );
}
