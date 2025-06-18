
'use client';

import type { TKIQuestion } from '@/lib/tki-definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TKIQuestionDisplayProps {
  question: TKIQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (chosenScore: number) => void;
  onGoBack?: () => void;
  isFirstQuestion: boolean;
  initialSelectedValue: number | null; // Can be null if not answered yet
}

const scoreOptions = [
  { value: 1, label: "Nunca ou Raramente" },
  { value: 2, label: "Ocasionalmente" },
  { value: 3, label: "Frequentemente" },
  { value: 4, label: "Geralmente" },
  { value: 5, label: "Sempre ou Quase Sempre" },
];

export function TKIQuestionDisplay({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer,
  onGoBack,
  isFirstQuestion,
  initialSelectedValue 
}: TKIQuestionDisplayProps) {
  const [selectedValue, setSelectedValue] = useState<number | null>(initialSelectedValue ?? 3);

  useEffect(() => {
    setSelectedValue(initialSelectedValue ?? 3); // Default to 3 if no previous answer or if question changes
  }, [question.id, initialSelectedValue]);

  const handleSelectScore = (score: number) => {
    setSelectedValue(score);
  };

  const handleSubmit = () => {
    if (selectedValue !== null) {
      onAnswer(selectedValue);
    }
    // Consider adding a visual cue if selectedValue is null, though it defaults to 3.
  };

  return (
    <Card className="w-full max-w-2xl shadow-xl animate-fadeIn">
      <CardHeader>
        <CardTitle className="font-headline text-lg text-foreground/80">Questão {questionNumber} de {totalQuestions}</CardTitle>
        <CardDescription className="text-xl font-semibold text-primary pt-2 !mt-1">
          {question.statement}
        </CardDescription>
        <p className="text-sm text-muted-foreground pt-2 italic">
          {question.example}
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-sm text-muted-foreground text-center mb-1">
          Selecione a frequência que melhor descreve sua atitude:
        </div>
        <div className="grid grid-cols-5 gap-2"> {/* Changed from grid-cols-1 sm:grid-cols-5 */}
          {scoreOptions.map((option) => (
            <Button
              key={option.value}
              variant={selectedValue === option.value ? "default" : "outline"}
              onClick={() => handleSelectScore(option.value)}
              className={cn(
                "w-full h-auto py-3 px-2 text-xs sm:text-sm leading-tight text-center justify-center flex flex-col",
                selectedValue === option.value ? "ring-2 ring-primary ring-offset-2" : ""
              )}
            >
              <span className="font-semibold text-base block mb-1">{option.value}</span>
              {option.label}
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6">
        <Button 
            onClick={onGoBack} 
            variant="outline"
            disabled={isFirstQuestion}
            className="w-full sm:w-auto"
            aria-label="Voltar à Questão Anterior"
          >
            Voltar à Questão Anterior
          </Button>
        <Button 
          onClick={handleSubmit} 
          className="w-full sm:w-auto text-lg py-3 shadow-md hover:shadow-lg transition-all duration-300"
          aria-label={questionNumber === totalQuestions ? "Finalizar Avaliação" : "Próxima Questão"}
          disabled={selectedValue === null}
        >
          {questionNumber === totalQuestions ? "Finalizar Avaliação" : "Próxima Questão"}
        </Button>
      </CardFooter>
    </Card>
  );
}

    
