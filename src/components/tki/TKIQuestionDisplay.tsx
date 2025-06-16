
'use client';

import type { TKIQuestion } from '@/lib/tki-definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useState } from 'react';

interface TKIQuestionDisplayProps {
  question: TKIQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (chosenScore: number) => void;
}

const scoreOptions = [
  { value: 1, label: "1 = Nunca" },
  { value: 2, label: "2 = Raramente" },
  { value: 3, label: "3 = Às vezes" },
  { value: 4, label: "4 = Com frequência" },
  { value: 5, label: "5 = Habitualmente" },
];

export function TKIQuestionDisplay({ question, questionNumber, totalQuestions, onAnswer }: TKIQuestionDisplayProps) {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(undefined);

  const handleSubmit = () => {
    if (selectedValue) {
      onAnswer(parseInt(selectedValue, 10));
      setSelectedValue(undefined); // Reset for next question if any
    }
  };

  return (
    <Card className="w-full max-w-2xl shadow-xl animate-fadeIn">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Questão {questionNumber} de {totalQuestions}</CardTitle>
        <CardDescription>{question.statement}</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup 
          value={selectedValue} 
          onValueChange={setSelectedValue}
          className="space-y-3"
          aria-label="Escolha a frequência"
        >
          <p className="text-sm text-muted-foreground mb-3">Com que frequência você se comporta dessa maneira?</p>
          {scoreOptions.map(option => (
            <div key={option.value} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-secondary/50 transition-colors">
              <RadioGroupItem value={option.value.toString()} id={`q${question.id}-opt${option.value}`} />
              <Label htmlFor={`q${question.id}-opt${option.value}`} className="text-base leading-relaxed cursor-pointer flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
        <Button 
          onClick={handleSubmit} 
          disabled={!selectedValue} 
          className="w-full mt-8 text-lg py-6 shadow-md hover:shadow-lg transition-all duration-300"
          aria-label={questionNumber === totalQuestions ? "Finalizar Avaliação" : "Próxima Questão"}
        >
          {questionNumber === totalQuestions ? "Finalizar Avaliação" : "Próxima Questão"}
        </Button>
      </CardContent>
    </Card>
  );
}
