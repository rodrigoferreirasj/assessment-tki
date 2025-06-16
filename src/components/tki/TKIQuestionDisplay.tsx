'use client';

import type { TKIQuestion, TKIProfileKey } from '@/lib/tki-definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useState } from 'react';

interface TKIQuestionDisplayProps {
  question: TKIQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (chosenMode: TKIProfileKey) => void;
}

export function TKIQuestionDisplay({ question, questionNumber, totalQuestions, onAnswer }: TKIQuestionDisplayProps) {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(undefined);

  const handleSubmit = () => {
    if (selectedValue === 'A') {
      onAnswer(question.modeA);
    } else if (selectedValue === 'B') {
      onAnswer(question.modeB);
    }
  };

  return (
    <Card className="w-full max-w-2xl shadow-xl animate-fadeIn">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Questão {questionNumber} de {totalQuestions}</CardTitle>
        <CardDescription>Escolha a afirmação que melhor descreve seu comportamento habitual.</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup 
          value={selectedValue} 
          onValueChange={setSelectedValue}
          className="space-y-6"
        >
          <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-secondary/50 transition-colors">
            <RadioGroupItem value="A" id={`q${question.id}-a`} className="mt-1" />
            <Label htmlFor={`q${question.id}-a`} className="text-base leading-relaxed cursor-pointer">
              {question.statementA}
            </Label>
          </div>
          <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-secondary/50 transition-colors">
            <RadioGroupItem value="B" id={`q${question.id}-b`} className="mt-1" />
            <Label htmlFor={`q${question.id}-b`} className="text-base leading-relaxed cursor-pointer">
              {question.statementB}
            </Label>
          </div>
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

// Simple fade-in animation for Tailwind
// Add this to your globals.css or tailwind.config.js if you want to use it
/*
@layer utilities {
  .animate-fadeIn {
    animation: fadeIn 0.5s ease-in-out;
  }
  @keyframes fadeIn {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
}
*/
// For now, we'll rely on existing animation capabilities or skip complex ones.
// Shadcn components might have their own animations.
// Let's add this basic keyframe animation to tailwind.config.ts instead for organization.
// The prompt specified animations in `tailwind.config.ts` for accordion. Adding keyframes there for fadeIn.
