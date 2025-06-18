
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
  label: string; // e.g., "Competir (O Tubarão)"
  description: string; // Main description from "Descrição dos Estilos"
  Icon: (props: LucideProps) => JSX.Element;
  colorClass: string;
  chartColorVar: string; // CSS variable for chart background
  animal: string;      // e.g., "O Tubarão"
  lema: string;        // e.g., "Do meu jeito ou nada feito."
  quandoUtil: string;
  quandoPrejudicial: string;
}

export const TKI_MODES: TKIMode[] = [
  {
    key: 'competing',
    label: 'Competir (O Tubarão)',
    description: 'Você vê o conflito como uma competição a ser vencida. É assertivo e não cooperativo, focado em seus próprios interesses, muitas vezes à custa dos outros.',
    Icon: Target,
    colorClass: 'text-red-500',
    chartColorVar: '--chart-1',
    animal: 'O Tubarão',
    lema: "Do meu jeito ou nada feito.",
    quandoUtil: "Em emergências que exigem ação rápida e decisiva; quando você sabe que está certo sobre questões importantes; para se proteger de pessoas que se aproveitam de comportamentos não competitivos.",
    quandoPrejudicial: "Se usado em excesso, pode prejudicar relacionamentos, gerar ressentimento e sufocar a colaboração e o moral da equipe."
  },
  {
    key: 'collaborating',
    label: 'Colaborar (A Coruja)',
    description: 'Você vê o conflito como um problema a ser resolvido em conjunto. É assertivo e cooperativo, buscando uma solução "ganha-ganha" que satisfaça plenamente todas as partes.',
    Icon: UsersRound,
    colorClass: 'text-blue-500',
    chartColorVar: '--chart-2',
    animal: 'A Coruja',
    lema: "Duas cabeças pensam melhor que uma.",
    quandoUtil: "Quando os interesses de ambos os lados são muito importantes para serem comprometidos; para obter comprometimento de todos; para construir e fortalecer relacionamentos.",
    quandoPrejudicial: "Exige muito tempo e energia, tornando-se inadequado para questões triviais ou urgentes."
  },
  {
    key: 'compromising',
    label: 'Conceder/Comprometer (A Raposa)',
    description: 'Você busca uma solução rápida e prática que satisfaça parcialmente ambos os lados. Envolve encontrar um meio-termo, onde cada um cede um pouco.',
    Icon: GitMerge,
    colorClass: 'text-yellow-500',
    chartColorVar: '--chart-3',
    animal: 'A Raposa',
    lema: "Vamos rachar a diferença.",
    quandoUtil: "Quando as metas são importantes, mas não valem o esforço de uma colaboração mais intensa; para chegar a acordos temporários sobre questões complexas; como um plano B quando a competição ou colaboração falham.",
    quandoPrejudicial: "Pode levar a soluções medíocres onde ninguém fica verdadeiramente satisfeito. Pode evitar aprofundar-se na raiz do problema."
  },
  {
    key: 'avoiding',
    label: 'Evitar (A Tartaruga)',
    description: 'Você se afasta do conflito, adia ou simplesmente se retira. É um estilo não assertivo e não cooperativo.',
    Icon: ShieldOff,
    colorClass: 'text-gray-500',
    chartColorVar: '--chart-4',
    animal: 'A Tartaruga',
    lema: "Deixo para resolver depois (ou nunca).",
    quandoUtil: "Quando o problema é trivial ou sem importância; quando você não tem chance de vencer; quando o custo do confronto supera os benefícios da resolução; para permitir que as pessoas se acalmem.",
    quandoPrejudicial: "Os problemas podem se agravar pela falta de atenção. As decisões podem ser tomadas por omissão. Pode sinalizar que você não se importa."
  },
  {
    key: 'accommodating',
    label: 'Acomodar/Ceder (O Urso de Pelúcia)',
    description: 'Você cede aos interesses da outra parte, muitas vezes negligenciando os seus. É um estilo não assertivo, mas altamente cooperativo.',
    Icon: Accessibility,
    colorClass: 'text-green-500',
    chartColorVar: '--chart-5',
    animal: 'O Urso de Pelúcia',
    lema: "Pode ser do seu jeito, não tem problema.",
    quandoUtil: "Quando você percebe que está errado; quando a questão é muito mais importante para a outra pessoa; para construir \"créditos sociais\" para o futuro; para preservar a harmonia.",
    quandoPrejudicial: "Pode levar à exploração e ao ressentimento se seus próprios interesses nunca forem atendidos. Pode diminuir sua influência e credibilidade."
  },
];

export const TKI_QUESTIONS: TKIQuestion[] = [
  // Competir
  { id: 1, statement: "Eu me mantenho firme na defesa dos meus pontos de vista até que eles sejam aceitos.", mode: "competing" },
  { id: 6, statement: "Em uma discussão, meu objetivo principal é garantir que meu lado vença.", mode: "competing" },
  { id: 11, statement: "Eu uso argumentos lógicos e fatos para convencer os outros da validade da minha posição.", mode: "competing" },
  { id: 16, statement: "Eu não tenho receio de entrar em um debate para defender meus interesses.", mode: "competing" },
  { id: 21, statement: "Eu vejo a negociação como uma competição e tento sair na melhor posição possível.", mode: "competing" },
  { id: 26, statement: "Eu assumo o controle da situação para garantir que as coisas sejam feitas do meu jeito.", mode: "competing" },
  { id: 31, statement: "Eu luto pelos meus direitos e por aquilo que acredito ser justo.", mode: "competing" },
  { id: 36, statement: "Eu sou persistente e não desisto facilmente de meus objetivos em uma negociação.", mode: "competing" },
  { id: 41, statement: "Eu uso minha força de vontade para superar a resistência dos outros.", mode: "competing" },
  { id: 46, statement: "Eu sou assertivo e direto ao expressar minhas expectativas e desejos.", mode: "competing" },

  // Colaborar
  { id: 2, statement: "Eu tento explorar o problema a fundo para encontrar uma solução que satisfaça plenamente a todos.", mode: "collaborating" },
  { id: 7, statement: "Vejo o conflito como uma oportunidade para trabalharmos juntos e encontrarmos a melhor solução possível.", mode: "collaborating" },
  { id: 12, statement: "Eu encorajo uma discussão aberta para que todas as preocupações e interesses venham à tona.", mode: "collaborating" },
  { id: 17, statement: "Meu foco está em integrar as diferentes perspectivas em uma única solução superior.", mode: "collaborating" },
  { id: 22, statement: "Eu invisto tempo para entender as necessidades e os desejos mais profundos da outra parte.", mode: "collaborating" },
  { id: 27, statement: "Eu trabalho para transformar um conflito \"eu vs. você\" em um \"nós vs. o problema\".", mode: "collaborating" },
  { id: 32, statement: "Eu busco ativamente a colaboração de todos para construir uma solução conjunta.", mode: "collaborating" },
  { id: 37, statement: "Eu me certifico de que o resultado final atenda aos requisitos fundamentais de todos os envolvidos.", mode: "collaborating" },
  { id: 42, statement: "Eu não me contento com um acordo superficial; busco a raiz do problema para resolvê-la.", mode: "collaborating" },
  { id: 47, statement: "Eu procuro soluções criativas que vão além do óbvio \"ganha-perde\".", mode: "collaborating" },

  // Acomodar/Ceder
  { id: 3, statement: "Se a outra pessoa parece se importar muito mais com o assunto, eu cedo para manter a paz.", mode: "accommodating" },
  { id: 8, statement: "Acredito que manter o relacionamento harmonioso é mais importante do que resolver cada pequena discordância.", mode: "accommodating" },
  { id: 13, statement: "Eu concordo com os outros facilmente para não parecer uma pessoa \"difícil\".", mode: "accommodating" },
  { id: 18, statement: "Eu me sacrifico pelos outros, esperando que eles façam o mesmo por mim no futuro.", mode: "accommodating" },
  { id: 23, statement: "Eu tento acalmar os ânimos e suavizar os sentimentos dos outros durante um desentendimento.", mode: "accommodating" },
  { id: 28, statement: "Se a outra pessoa está errada, prefiro não apontar o erro para não a constranger.", mode: "accommodating" },
  { id: 33, statement: "Eu priorizo as necessidades dos outros, mesmo que signifique negligenciar as minhas.", mode: "accommodating" },
  { id: 38, statement: "Eu prefiro assumir a culpa por algo para encerrar rapidamente uma discussão.", mode: "accommodating" },
  { id: 43, statement: "Eu coloco a preservação da amizade ou do bom relacionamento de trabalho acima dos meus interesses pessoais no conflito.", mode: "accommodating" },
  { id: 48, statement: "Eu me sinto bem em ajudar os outros a alcançarem seus objetivos.", mode: "accommodating" },
  
  // Conceder/Comprometer
  { id: 4, statement: "Eu sugiro que dividamos a diferença para que possamos seguir em frente.", mode: "compromising" },
  { id: 9, statement: "Eu busco uma solução prática e rápida, onde cada um abre mão de um pouco.", mode: "compromising" },
  { id: 14, statement: "Acredito que um acordo razoável agora é melhor do que uma solução perfeita que nunca chega.", mode: "compromising" },
  { id: 19, statement: "Eu sou bom em encontrar um meio-termo que seja aceitável para ambas as partes.", mode: "compromising" },
  { id: 24, statement: "Eu negocio de forma a garantir que ninguém saia de mãos abanando completamente.", mode: "compromising" },
  { id: 29, statement: "Eu proponho trocar concessões: \"eu abro mão disso se você abrir mão daquilo\".", mode: "compromising" },
  { id: 34, statement: "Eu procuro o caminho mais rápido para um acordo, mesmo que não seja o ideal.", mode: "compromising" },
  { id: 39, statement: "Eu tento encontrar uma posição que seja exatamente o ponto médio entre as duas opiniões.", mode: "compromising" },
  { id: 44, statement: "Minha filosofia é: \"é melhor ter metade de algo do que 100% de nada\".", mode: "compromising" },
  { id: 49, statement: "Eu sou pragmático e aceito uma solução que seja \"boa o suficiente\" para ambos.", mode: "compromising" },

  // Evitar
  { id: 5, statement: "Eu prefiro não levantar assuntos que sei que podem causar atrito.", mode: "avoiding" },
  { id: 10, statement: "Se sinto que a conversa vai ficar tensa, procuro uma maneira de me afastar dela.", mode: "avoiding" },
  { id: 15, statement: "Muitas vezes, sinto que é melhor deixar a poeira baixar antes de tentar resolver um problema.", mode: "avoiding" },
  { id: 20, statement: "Eu me distancio fisicamente ou emocionalmente quando um conflito começa.", mode: "avoiding" },
  { id: 25, statement: "Eu evito pessoas ou situações com as quais sei que vou ter conflitos.", mode: "avoiding" },
  { id: 30, statement: "Eu finjo que não há problema e continuo como se nada estivesse acontecendo.", mode: "avoiding" },
  { id: 35, statement: "Eu guardo para mim minhas opiniões e sentimentos quando sei que eles podem causar problemas.", mode: "avoiding" },
  { id: 40, statement: "Eu acredito que muitos problemas se resolvem sozinhos se não lhes dermos muita atenção.", mode: "avoiding" },
  { id: 45, statement: "Eu adio conversas difíceis na esperança de que o problema desapareça ou perca a importância.", mode: "avoiding" },
  { id: 50, statement: "Eu me sinto desconfortável com confrontos diretos e faço o possível para contorná-los.", mode: "avoiding" },
];

export type TKIScores = Record<TKIProfileKey, number>;

export const INITIAL_SCORES: TKIScores = {
  competing: 0,
  collaborating: 0,
  compromising: 0,
  avoiding: 0,
  accommodating: 0,
};

