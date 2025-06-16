
import { AppHeader } from "@/components/tki/Header";
import { TKIMatrixDisplay } from "@/components/tki/TKIMatrixDisplay"; // Changed import
import { TKIInsightsDisplay } from "@/components/tki/TKIInsightsDisplay";
import type { TKIScores } from "@/lib/tki-definitions";
import { TKI_MODES } from "@/lib/tki-definitions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense } from "react";
import { Loader2, ArrowLeft, RefreshCw } from "lucide-react";

interface ResultsPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

function ResultsContent({ searchParams }: ResultsPageProps) {
  const scores: TKIScores = TKI_MODES.reduce((acc, mode) => {
    const scoreParam = searchParams[mode.key];
    acc[mode.key] = typeof scoreParam === 'string' ? parseInt(scoreParam, 10) : 0;
    return acc;
  }, {} as TKIScores);

  const duration = searchParams.duration ? parseInt(searchParams.duration as string, 10) : null;

  // Validate scores
  const isValid = TKI_MODES.every(mode => typeof scores[mode.key] === 'number' && !isNaN(scores[mode.key]));

  if (!isValid) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-semibold text-destructive mb-4">Erro nos Resultados</h2>
        <p className="text-foreground/80 mb-6">Não foi possível carregar seus resultados. Tente refazer a avaliação.</p>
        <Button asChild>
          <Link href="/assessment">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refazer Avaliação
          </Link>
        </Button>
      </div>
    );
  }
  
  return (
    <div className="space-y-8">
      {duration && (
        <p className="text-sm text-center text-foreground/60">
          Tempo para completar a avaliação: {duration} segundos.
        </p>
      )}
      <TKIMatrixDisplay scores={scores} /> {/* Changed component */}
      <TKIInsightsDisplay scores={scores} />
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para o Início
            </Link>
          </Button>
          <Button asChild>
            <Link href="/assessment">
             <RefreshCw className="mr-2 h-4 w-4" />
              Refazer Avaliação
            </Link>
          </Button>
        </div>
    </div>
  );
}


export default function ResultsPage({ searchParams }: ResultsPageProps) {
  return (
    <>
      <AppHeader />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[400px] space-x-2 text-foreground/70">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-xl">Carregando resultados...</p>
          </div>
        }>
          <ResultsContent searchParams={searchParams} />
        </Suspense>
      </main>
      <footer className="py-6 text-center text-foreground/60 text-sm border-t border-border/50">
        <p>&copy; {new Date().getFullYear()} TKI Insights. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
