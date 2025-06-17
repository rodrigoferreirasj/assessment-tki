
'use client'; // Required for window.print and Suspense interaction with searchParams

import { AppHeader } from "@/components/tki/Header";
import { TKIMatrixDisplay } from "@/components/tki/TKIMatrixDisplay";
import { TKIInsightsDisplay } from "@/components/tki/TKIInsightsDisplay";
import type { TKIScores } from "@/lib/tki-definitions";
import { TKI_MODES } from "@/lib/tki-definitions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense } from "react";
import { Loader2, ArrowLeft, RefreshCw, Printer } from "lucide-react";
import { useSearchParams } from 'next/navigation'; // Import useSearchParams
import { cn } from "@/lib/utils";

// This is a Client Component that uses the searchParams
function ResultsContentWrapper() {
  const searchParams = useSearchParams(); // Hook to access search params

  const scores: TKIScores = TKI_MODES.reduce((acc, mode) => {
    const scoreParam = searchParams.get(mode.key); // Use .get() method
    acc[mode.key] = typeof scoreParam === 'string' ? parseInt(scoreParam, 10) : 0;
    return acc;
  }, {} as TKIScores);

  const durationParam = searchParams.get('duration');
  const duration = durationParam ? parseInt(durationParam, 10) : null;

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

  const handlePrint = () => {
    window.print();
  };
  
  return (
    <div className="space-y-8">
      {duration && (
        <p className="text-sm text-center text-foreground/60 print:hidden">
          Tempo para completar a avaliação: {duration} segundos.
        </p>
      )}
      <TKIMatrixDisplay scores={scores} />
      <TKIInsightsDisplay scores={scores} />
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6 print:hidden">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para o Início
            </Link>
          </Button>
          <Button onClick={handlePrint} variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Imprimir Resultados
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


export default function ResultsPage() {
  return (
    <>
      <AppHeader />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {/* Suspense needs to wrap a component that uses the hook, not the page itself directly if page is server component */}
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[400px] space-x-2 text-foreground/70 print:hidden">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-xl">Carregando resultados...</p>
          </div>
        }>
          <ResultsContentWrapper />
        </Suspense>
      </main>
      <footer className={cn(
        "py-6 text-center text-foreground/60 text-sm border-t border-border/50",
        "print:hidden"
      )}>
        <p>&copy; {new Date().getFullYear()} TKI Insights. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
