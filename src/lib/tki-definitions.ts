
import type { LucideProps } from 'lucide-react';
import { Target, UsersRound, GitMerge, ShieldOff, Accessibility } from 'lucide-react';

export type TKIProfileKey = 'competing' | 'collaborating' | 'compromising' | 'avoiding' | 'accommodating';

export interface TKIQuestion {
  id: number;
  statement: string;
  mode: TKIProfileKey;
}

export interface TKIMode {
  key: TKIProfileKey;
  label: string;
  description: string;
  Icon: (props: LucideProps) => JSX.Element;
  colorClass: string; 
  promptTerm: string; 
}

export const TKI_MODES: TKIMode[] = [
  {
    key: 'competing',
    label: 'Competição',
    description: 'Assertivo e não cooperativo. Persegue os próprios interesses à custa dos outros.',
    Icon: Target,
    colorClass: 'text-red-500',
    promptTerm: 'Competing'
  },
  {
    key: 'collaborating',
    label: 'Colaboração',
    description: 'Assertivo e cooperativo. Tenta encontrar uma solução ganha-ganha.',
    Icon: UsersRound,
    colorClass: 'text-blue-500',
    promptTerm: 'Collaborating'
  },
  {
    key: 'compromising',
    label: 'Compromisso',
    description: 'Intermediário em assertividade e cooperação. Busca um meio-termo.',
    Icon: GitMerge,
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
    Icon: Accessibility,
    colorClass: 'text-green-500',
    promptTerm: 'Accommodating'
  },
];

export const TKI_QUESTIONS: TKIQuestion[] = [
  // Collaborating
  { id: 1, statement: "Expões o problema claramente e procura uma solução", mode: "collaborating" },
  { id: 6, statement: "Enfrenta abertamente as questões", mode: "collaborating" },
  { id: 11, statement: "Não deixa uma questão se encerrar sem que esteja resolvida", mode: "collaborating" },
  { id: 16, statement: "Encara o conflito de forma direta", mode: "collaborating" },
  { id: 21, statement: "Exprime claramente o seu ponto de vista", mode: "collaborating" },
  // Avoiding
  { id: 2, statement: "Evita argumentar", mode: "avoiding" },
  { id: 7, statement: "Procura não se envolver", mode: "avoiding" },
  { id: 12, statement: "Desiste facilmente", mode: "avoiding" },
  { id: 17, statement: "Retira-se da situação", mode: "avoiding" },
  { id: 22, statement: "Ignora o conflito", mode: "avoiding" },
  // Competing
  { id: 3, statement: "Força a aceitação do seu ponto de vista", mode: "competing" },
  { id: 8, statement: "Insiste numa determinada solução", mode: "competing" },
  { id: 13, statement: "Tenta levar avançar sempre", mode: "competing" },
  { id: 18, statement: "Não considera um \"não\" como uma resposta", mode: "competing" },
  { id: 23, statement: "Impõe a sua solução", mode: "competing" },
  // Accommodating
  { id: 4, statement: "Enfatiza os interesses comuns", mode: "accommodating" },
  { id: 9, statement: "Acentua que as diferenças são menos importantes que os fins comuns", mode: "accommodating" },
  { id: 14, statement: "Atenua as diferenças", mode: "accommodating" },
  { id: 19, statement: "Procura suavizar as discordâncias", mode: "accommodating" },
  { id: 24, statement: "Atua como se os objetivos comuns fossem de importância primária", mode: "accommodating" },
  // Compromising
  { id: 5, statement: "Procura encontrar um compromisso", mode: "compromising" },
  { id: 10, statement: "Procura uma situação intermediária", mode: "compromising" },
  { id: 15, statement: "Está pronto a negociar", mode: "compromising" },
  { id: 20, statement: "Cede um pouco para receber algo em troca", mode: "compromising" },
  { id: 25, statement: "Leva em consideração ambos os lados do problema", mode: "compromising" },
];

export type TKIScores = Record<TKIProfileKey, number>;

export const INITIAL_SCORES: TKIScores = {
  competing: 0,
  collaborating: 0,
  compromising: 0,
  avoiding: 0,
  accommodating: 0,
};
