import type { LucideProps } from 'lucide-react';
import { Sword, Users, Scale, ShieldOff, HelpingHand, Target, UsersRound, GitMerge, Accessibility, Orbit } from 'lucide-react';

export type TKIProfileKey = 'competing' | 'collaborating' | 'compromising' | 'avoiding' | 'accommodating';

export interface TKIQuestion {
  id: number;
  statementA: string;
  statementB: string;
  modeA: TKIProfileKey;
  modeB: TKIProfileKey;
}

export interface TKIMode {
  key: TKIProfileKey;
  label: string;
  description: string;
  Icon: (props: LucideProps) => JSX.Element;
  colorClass: string; // For charts or highlights
  promptTerm: string; // Term to use for AI prompt
}

export const TKI_MODES: TKIMode[] = [
  {
    key: 'competing',
    label: 'Competição',
    description: 'Assertivo e não cooperativo. Persegue os próprios interesses à custa dos outros.',
    Icon: Target, // Was Sword
    colorClass: 'text-red-500',
    promptTerm: 'Competing'
  },
  {
    key: 'collaborating',
    label: 'Colaboração',
    description: 'Assertivo e cooperativo. Tenta encontrar uma solução ganha-ganha.',
    Icon: UsersRound, // Was Users
    colorClass: 'text-blue-500',
    promptTerm: 'Collaborating'
  },
  {
    key: 'compromising',
    label: 'Compromisso',
    description: 'Intermediário em assertividade e cooperação. Busca um meio-termo.',
    Icon: GitMerge, // Was Scale
    colorClass: 'text-yellow-500',
    promptTerm: 'Compromising'
  },
  {
    key: 'avoiding',
    label: 'Evitação',
    description: 'Não assertivo e não cooperativo. Adia ou se esquiva do conflito.',
    Icon: ShieldOff,
    colorClass: 'text-gray-500',
    promptTerm: 'Avoiding'
  },
  {
    key: 'accommodating',
    label: 'Acomodação',
    description: 'Não assertivo e cooperativo. Coloca os interesses dos outros acima dos próprios.',
    Icon: Accessibility, // Was HelpingHand
    colorClass: 'text-green-500',
    promptTerm: 'Accommodating'
  },
];

// Sample TKI questions (A real TKI has 30 items)
// For simplicity, 10 questions.
export const TKI_QUESTIONS: TKIQuestion[] = [
  {
    id: 1,
    statementA: "Há momentos em que deixo os outros assumirem a responsabilidade por resolver o problema.",
    modeA: "accommodating",
    statementB: "Em vez de negociar sobre os pontos em que discordamos, tento enfatizar os pontos em que ambos concordamos.",
    modeB: "collaborating",
  },
  {
    id: 2,
    statementA: "Tento encontrar uma solução de meio-termo.",
    modeA: "compromising",
    statementB: "Tento lidar com todas as preocupações dele e minhas.",
    modeB: "collaborating",
  },
  {
    id: 3,
    statementA: "Normalmente sou firme em perseguir meus objetivos.",
    modeA: "competing",
    statementB: "Posso tentar acalmar os sentimentos do outro e preservar nosso relacionamento.",
    modeB: "accommodating",
  },
  {
    id: 4,
    statementA: "Tento encontrar uma solução de meio-termo.",
    modeA: "compromising",
    statementB: "Às vezes sacrifico meus próprios desejos pelos desejos da outra pessoa.",
    modeB: "accommodating",
  },
  {
    id: 5,
    statementA: "Eu consistentemente busco a ajuda do outro para encontrar uma solução.",
    modeA: "collaborating",
    statementB: "Tento fazer o que é necessário para evitar tensões inúteis.",
    modeB: "avoiding",
  },
  {
    id: 6,
    statementA: "Tento evitar criar sentimentos desagradáveis para mim mesmo.",
    modeA: "avoiding",
    statementB: "Tento impor minha posição.",
    modeB: "competing",
  },
  {
    id: 7,
    statementA: "Tento adiar o problema até ter tido algum tempo para pensar sobre ele.",
    modeA: "avoiding",
    statementB: "Eu cedo em alguns pontos em troca de outros.",
    modeB: "compromising",
  },
  {
    id: 8,
    statementA: "Normalmente sou firme em perseguir meus objetivos.",
    modeA: "competing",
    statementB: "Tento trazer todas as preocupações e questões imediatamente à tona.",
    modeB: "collaborating",
  },
  {
    id: 9,
    statementA: "Sinto que as diferenças nem sempre valem a pena se preocupar.",
    modeA: "avoiding",
    statementB: "Faço algum esforço para conseguir o que quero.",
    modeB: "competing",
  },
  {
    id: 10,
    statementA: "Normalmente sou firme em perseguir meus objetivos.",
    modeA: "competing",
    statementB: "Tento encontrar uma solução de meio-termo.",
    modeB: "compromising",
  },
];

export type TKIScores = Record<TKIProfileKey, number>;

export const INITIAL_SCORES: TKIScores = {
  competing: 0,
  collaborating: 0,
  compromising: 0,
  avoiding: 0,
  accommodating: 0,
};
