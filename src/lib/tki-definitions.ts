
import type { LucideProps } from 'lucide-react';
import { Target, UsersRound, GitMerge, ShieldOff, Accessibility } from 'lucide-react';

export type TKIProfileKey = 'competing' | 'collaborating' | 'compromising' | 'avoiding' | 'accommodating';

export interface TKIQuestion {
  id: number;
  statement: string;
  mode: TKIProfileKey;
  example: string;
}

export interface TKIMode {
  key: TKIProfileKey;
  label: string;
  description: string;
  Icon: (props: LucideProps) => JSX.Element;
  colorClass: string;
  chartColorVar: string;
  animal: string;
  lema: string;
  quandoUtil: string;
  quandoPrejudicial: string;
}

export const TKI_MODES: TKIMode[] = [
  {
    key: 'competing',
    label: 'Competir (O Tubarão)',
    description: 'Você vê o conflito como uma competição a ser vencida. É assertivo e não cooperativo, focado em seus próprios interesses, muitas vezes à custa dos outros.',
    Icon: Target,
    colorClass: 'text-red-500', // More vibrant red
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
    colorClass: 'text-sky-500', // More sky blue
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
    colorClass: 'text-amber-500', // Amber/Orange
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
    colorClass: 'text-slate-500', // Slate gray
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
    colorClass: 'text-emerald-500', // Emerald green
    chartColorVar: '--chart-5',
    animal: 'O Urso de Pelúcia',
    lema: "Pode ser do seu jeito, não tem problema.",
    quandoUtil: "Quando você percebe que está errado; quando a questão é muito mais importante para a outra pessoa; para construir \"créditos sociais\" para o futuro; para preservar a harmonia.",
    quandoPrejudicial: "Pode levar à exploração e ao ressentimento se seus próprios interesses nunca forem atendidos. Pode diminuir sua influência e credibilidade."
  },
];

// Helper function to shuffle an array (Fisher-Yates shuffle)
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

const allQuestions: TKIQuestion[] = [
  // Competir
  { id: 1, statement: "Eu me mantenho firme na defesa dos meus pontos de vista até que eles sejam aceitos.", mode: "competing", example: "Ex: Durante uma reunião de projeto, você insiste que sua abordagem é a melhor para cumprir o prazo, mesmo com outras sugestões na mesa." },
  { id: 6, statement: "Em uma discussão, meu objetivo principal é garantir que meu lado vença.", mode: "competing", example: "Ex: Em um debate sobre qual filme assistir, você argumenta apaixonadamente pelo seu favorito até que todos concordem." },
  { id: 11, statement: "Eu uso argumentos lógicos e fatos para convencer os outros da validade da minha posição.", mode: "competing", example: "Ex: Ao discutir um problema técnico, você apresenta dados e relatórios que sustentam sua solução proposta." },
  { id: 16, statement: "Eu não tenho receio de entrar em um debate para defender meus interesses.", mode: "competing", example: "Ex: Se você acredita que uma nova política da empresa é injusta, você se manifesta e debate o assunto com a gerência." },
  { id: 21, statement: "Eu vejo a negociação como uma competição e tento sair na melhor posição possível.", mode: "competing", example: "Ex: Ao negociar o preço de um carro, seu foco é pagar o mínimo possível, mesmo que o vendedor precise reduzir muito a margem." },
  { id: 26, statement: "Eu assumo o controle da situação para garantir que as coisas sejam feitas do meu jeito.", mode: "competing", example: "Ex: Em um trabalho em grupo, você define as tarefas e direciona os membros para seguir o seu plano." },
  { id: 31, statement: "Eu luto pelos meus direitos e por aquilo que acredito ser justo.", mode: "competing", example: "Ex: Se você foi cobrado a mais em uma conta, você contesta e exige a correção." },
  { id: 36, statement: "Eu sou persistente e não desisto facilmente de meus objetivos em uma negociação.", mode: "competing", example: "Ex: Mesmo após várias recusas, você continua tentando convencer seu chefe a aprovar seu projeto." },
  { id: 41, statement: "Eu uso minha força de vontade para superar a resistência dos outros.", mode: "competing", example: "Ex: Quando enfrenta oposição a uma ideia sua, você redobra seus esforços para mostrar o valor dela." },
  { id: 46, statement: "Eu sou assertivo e direto ao expressar minhas expectativas e desejos.", mode: "competing", example: "Ex: Ao pedir um aumento, você declara claramente o salário que espera e as razões para isso." },

  // Colaborar
  { id: 2, statement: "Eu tento explorar o problema a fundo para encontrar uma solução que satisfaça plenamente a todos.", mode: "collaborating", example: "Ex: Diante de um corte de orçamento, você reúne a equipe para discutir abertamente como minimizar o impacto em todas as áreas." },
  { id: 7, statement: "Vejo o conflito como uma oportunidade para trabalharmos juntos e encontrarmos a melhor solução possível.", mode: "collaborating", example: "Ex: Quando dois colegas discordam sobre a melhor forma de realizar uma tarefa, você os ajuda a combinar suas ideias." },
  { id: 12, statement: "Eu encorajo uma discussão aberta para que todas as preocupações e interesses venham à tona.", mode: "collaborating", example: "Ex: Antes de tomar uma decisão que afeta a todos, você organiza uma reunião para ouvir as opiniões de cada um." },
  { id: 17, statement: "Meu foco está em integrar as diferentes perspectivas em uma única solução superior.", mode: "collaborating", example: "Ex: Em um projeto de design, você busca combinar o apelo estético desejado por um colega com a funcionalidade exigida por outro." },
  { id: 22, statement: "Eu invisto tempo para entender as necessidades e os desejos mais profundos da outra parte.", mode: "collaborating", example: "Ex: Se um cliente está insatisfeito, você conversa longamente com ele para descobrir a causa raiz da sua frustração." },
  { id: 27, statement: "Eu trabalho para transformar um conflito \"eu vs. você\" em um \"nós vs. o problema\".", mode: "collaborating", example: "Ex: Em vez de culpar um departamento por um erro, você propõe uma análise conjunta do processo para evitar futuras falhas." },
  { id: 32, statement: "Eu busco ativamente a colaboração de todos para construir uma solução conjunta.", mode: "collaborating", example: "Ex: Para planejar as férias da família, você pede a sugestão de todos e tenta montar um roteiro que agrade a cada membro." },
  { id: 37, statement: "Eu me certifico de que o resultado final atenda aos requisitos fundamentais de todos os envolvidos.", mode: "collaborating", example: "Ex: Ao desenvolver um novo produto, você garante que ele atenda tanto às necessidades dos usuários quanto aos objetivos de negócio da empresa." },
  { id: 42, statement: "Eu não me contento com um acordo superficial; busco a raiz do problema para resolvê-la.", mode: "collaborating", example: "Ex: Se as vendas caíram, em vez de apenas oferecer descontos, você investiga por que os clientes estão comprando menos." },
  { id: 47, statement: "Eu procuro soluções criativas que vão além do óbvio \"ganha-perde\".", mode: "collaborating", example: "Ex: Para resolver uma disputa por um recurso limitado, você busca alternativas que possam beneficiar ambos os lados de formas inesperadas." },

  // Acomodar/Ceder
  { id: 3, statement: "Se a outra pessoa parece se importar muito mais com o assunto, eu cedo para manter a paz.", mode: "accommodating", example: "Ex: Seu amigo quer muito ir a um restaurante específico e você não tem preferência, então você concorda para agradá-lo." },
  { id: 8, statement: "Acredito que manter o relacionamento harmonioso é mais importante do que resolver cada pequena discordância.", mode: "accommodating", example: "Ex: Você releva um pequeno erro de um colega para não criar um clima ruim na equipe." },
  { id: 13, statement: "Eu concordo com os outros facilmente para não parecer uma pessoa \"difícil\".", mode: "accommodating", example: "Ex: Mesmo que prefira outra opção, você aceita a sugestão do grupo para o passeio do fim de semana para evitar discussões." },
  { id: 18, statement: "Eu me sacrifico pelos outros, esperando que eles façam o mesmo por mim no futuro.", mode: "accommodating", example: "Ex: Você cobre o turno de um colega que precisa de uma folga, pensando que ele poderá te ajudar em outra ocasião." },
  { id: 23, statement: "Eu tento acalmar os ânimos e suavizar os sentimentos dos outros durante um desentendimento.", mode: "accommodating", example: "Ex: Quando duas pessoas estão discutindo asperamente, você intervém com palavras gentis para apaziguar a situação." },
  { id: 28, statement: "Se a outra pessoa está errada, prefiro não apontar o erro para não a constranger.", mode: "accommodating", example: "Ex: Você percebe um equívoco na apresentação de um colega, mas opta por não corrigi-lo em público." },
  { id: 33, statement: "Eu priorizo as necessidades dos outros, mesmo que signifique negligenciar as minhas.", mode: "accommodating", example: "Ex: Você ajuda um amigo com a mudança dele, mesmo que isso signifique adiar seus próprios compromissos." },
  { id: 38, statement: "Eu prefiro assumir a culpa por algo para encerrar rapidamente uma discussão.", mode: "accommodating", example: "Ex: Em uma pequena disputa doméstica, você pede desculpas mesmo sem ter certeza se errou, só para acabar com o assunto." },
  { id: 43, statement: "Eu coloco a preservação da amizade ou do bom relacionamento de trabalho acima dos meus interesses pessoais no conflito.", mode: "accommodating", example: "Ex: Você desiste de uma ideia sua no trabalho porque percebe que ela está causando muito atrito com um colega importante." },
  { id: 48, statement: "Eu me sinto bem em ajudar os outros a alcançarem seus objetivos.", mode: "accommodating", example: "Ex: Você dedica seu tempo para ensinar uma nova habilidade a um colega, mesmo que isso não traga benefício direto para você." },
  
  // Conceder/Comprometer
  { id: 4, statement: "Eu sugiro que dividamos a diferença para que possamos seguir em frente.", mode: "compromising", example: "Ex: Ao negociar um prazo, se uma parte quer 2 dias e a outra 4, você propõe 3 dias como um meio-termo." },
  { id: 9, statement: "Eu busco uma solução prática e rápida, onde cada um abre mão de um pouco.", mode: "compromising", example: "Ex: Para decidir onde almoçar, se um quer pizza e outro salada, vocês optam por um local que sirva ambos, mesmo não sendo o favorito de ninguém." },
  { id: 14, statement: "Acredito que um acordo razoável agora é melhor do que uma solução perfeita que nunca chega.", mode: "compromising", example: "Ex: Em vez de passar semanas debatendo o plano ideal, você aceita um plano \"bom o suficiente\" para começar a agir." },
  { id: 19, statement: "Eu sou bom em encontrar um meio-termo que seja aceitável para ambas as partes.", mode: "compromising", example: "Ex: Se há duas propostas de orçamento diferentes, você consegue identificar os pontos em comum e ajustar os demais para um acordo." },
  { id: 24, statement: "Eu negocio de forma a garantir que ninguém saia de mãos abanando completamente.", mode: "compromising", example: "Ex: Ao dividir tarefas extras, você se certifica de que a carga seja distribuída de forma que todos sintam que cederam um pouco, mas não tudo." },
  { id: 29, statement: "Eu proponho trocar concessões: \"eu abro mão disso se você abrir mão daquilo\".", mode: "compromising", example: "Ex: \"Eu posso trabalhar no sábado se você cobrir minha segunda de manhã.\"" },
  { id: 34, statement: "Eu procuro o caminho mais rápido para um acordo, mesmo que não seja o ideal.", mode: "compromising", example: "Ex: Para resolver um impasse sobre qual fornecedor contratar, você sugere escolher o que tem o preço intermediário e entrega rápida." },
  { id: 39, statement: "Eu tento encontrar uma posição que seja exatamente o ponto médio entre as duas opiniões.", mode: "compromising", example: "Ex: Se um colega quer investir R$1000 e outro R$2000 em marketing, você sugere R$1500." },
  { id: 44, statement: "Minha filosofia é: \"é melhor ter metade de algo do que 100% de nada\".", mode: "compromising", example: "Ex: Você aceita uma oferta de emprego com um salário um pouco menor do que o esperado, mas com bons benefícios, em vez de arriscar ficar sem nada." },
  { id: 49, statement: "Eu sou pragmático e aceito uma solução que seja \"boa o suficiente\" para ambos.", mode: "compromising", example: "Ex: Na escolha de um software para a equipe, você opta por um que não é o mais avançado, mas atende às necessidades básicas de todos e tem um custo razoável." },

  // Evitar
  { id: 5, statement: "Eu prefiro não levantar assuntos que sei que podem causar atrito.", mode: "avoiding", example: "Ex: Você percebe que um colega está cometendo um pequeno erro repetidamente, mas escolhe não dizer nada para não criar desconforto." },
  { id: 10, statement: "Se sinto que a conversa vai ficar tensa, procuro uma maneira de me afastar dela.", mode: "avoiding", example: "Ex: Durante um jantar em família, quando um tópico polêmico surge, você muda de assunto ou se levanta para ir ao banheiro." },
  { id: 15, statement: "Muitas vezes, sinto que é melhor deixar a poeira baixar antes de tentar resolver um problema.", mode: "avoiding", example: "Ex: Após uma discussão acalorada com um amigo, você espera alguns dias antes de procurá-lo para conversar." },
  { id: 20, statement: "Eu me distancio fisicamente ou emocionalmente quando um conflito começa.", mode: "avoiding", example: "Ex: Se colegas começam a discutir no escritório, você coloca fones de ouvido ou vai buscar um café." },
  { id: 25, statement: "Eu evito pessoas ou situações com as quais sei que vou ter conflitos.", mode: "avoiding", example: "Ex: Você sabe que um determinado parente sempre critica suas escolhas, então você comparece menos aos encontros de família onde ele está." },
  { id: 30, statement: "Eu finjo que não há problema e continuo como se nada estivesse acontecendo.", mode: "avoiding", example: "Ex: Seu vizinho faz barulho até tarde, mas você não reclama e tenta ignorar para não ter confronto." },
  { id: 35, statement: "Eu guardo para mim minhas opiniões e sentimentos quando sei que eles podem causar problemas.", mode: "avoiding", example: "Ex: Em uma reunião onde todos concordam com algo que você discorda, você permanece em silêncio." },
  { id: 40, statement: "Eu acredito que muitos problemas se resolvem sozinhos se não lhes dermos muita atenção.", mode: "avoiding", example: "Ex: Um pequeno mal-entendido surge com um colega, e você decide não esclarecer, esperando que ele esqueça com o tempo." },
  { id: 45, statement: "Eu adio conversas difíceis na esperança de que o problema desapareça ou perca a importância.", mode: "avoiding", example: "Ex: Você precisa dar um feedback negativo a um funcionário, mas adia a conversa semana após semana." },
  { id: 50, statement: "Eu me sinto desconfortável com confrontos diretos e faço o possível para contorná-los.", mode: "avoiding", example: "Ex: Em vez de dizer diretamente a um amigo que não pode emprestar dinheiro, você inventa uma desculpa." },
];

export const TKI_QUESTIONS = shuffleArray(allQuestions);

export type TKIScores = Record<TKIProfileKey, number>;

export const INITIAL_SCORES: TKIScores = {
  competing: 0,
  collaborating: 0,
  compromising: 0,
  avoiding: 0,
  accommodating: 0,
};

    