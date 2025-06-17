
'use client';

import type { TKIQuestion } from '@/lib/tki-definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from 'react';

interface TKIQuestionDisplayProps {
  question: TKIQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (chosenScore: number) => void;
}

const scoreOptions = [
  { value: 1, label: "Nunca ou Raramente" },
  { value: 2, label: "Ocasionalmente" },
  { value: 3, label: "Frequentemente" },
  { value: 4, label: "Geralmente" },
  { value: 5, label: "Sempre ou Quase Sempre" },
];

export function TKIQuestionDisplay({ question, questionNumber, totalQuestions, onAnswer }: TKIQuestionDisplayProps) {
  const [selectedValue, setSelectedValue] = useState<number>(3); // Default to 'Frequentemente'

  // Reset slider to default when question changes
  useEffect(() => {
    setSelectedValue(3);
  }, [question.id]);

  const handleSubmit = () => {
    onAnswer(selectedValue);
  };

  const getCurrentScoreLabel = () => {
    const option = scoreOptions.find(opt => opt.value === selectedValue);
    return option ? option.label : "Frequentemente";
  };

  return (
    <Card className="w-full max-w-2xl shadow-xl animate-fadeIn">
      <CardHeader>
        <CardTitle className="font-headline text-lg text-foreground/80">Questão {questionNumber} de {totalQuestions}</CardTitle>
        <CardDescription className="text-xl font-semibold text-primary pt-2 !mt-1">
          {question.statement}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 pt-4">
          <Label htmlFor={`q${question.id}-slider`} className="text-sm text-muted-foreground mb-2 block text-center">
            Arraste o círculo e selecione sua resposta:
          </Label>
          <Slider
            id={`q${question.id}-slider`}
            min={1}
            max={5}
            step={1}
            value={[selectedValue]}
            onValueChange={(values) => setSelectedValue(values[0])}
            className="w-full"
            aria-label="Escolha a frequência"
          />
          <div className="text-center text-lg font-medium text-primary mt-2" aria-live="polite">
            {getCurrentScoreLabel()}
          </div>
        </div>
        <Button 
          onClick={handleSubmit} 
          className="w-full mt-10 text-lg py-6 shadow-md hover:shadow-lg transition-all duration-300"
          aria-label={questionNumber === totalQuestions ? "Finalizar Avaliação" : "Próxima Questão"}
        >
          {questionNumber === totalQuestions ? "Finalizar Avaliação" : "Próxima Questão"}
        </Button>
      </CardContent>
    </Card>
  );
}
