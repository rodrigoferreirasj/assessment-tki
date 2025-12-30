
'use client'; 

import { AppHeader } from "@/components/tki/Header";
import { TKIMatrixDisplay } from "@/components/tki/TKIMatrixDisplay";
import { TKIInsightsDisplay } from "@/components/tki/TKIInsightsDisplay";
import type { TKIScores, TKIProfileKey } from "@/lib/tki-definitions";
import { TKI_MODES } from "@/lib/tki-definitions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense, useEffect, useRef } from "react";
import { Loader2, ArrowLeft, RefreshCw, Printer } from "lucide-react";
import { useSearchParams } from 'next/navigation';
import AppFooter from "@/components/layout/AppFooter";
import { useUser } from "@/contexts/UserContext";
import emailjs from '@emailjs/browser';
import { useToast } from "@/hooks/use-toast";

// Helper function to generate the summary block for the email
const generateAssessmentSummaryBlock = (scores: TKIScores): string => {
  const rawScoresValues = Object.values(scores);
  const maxRawScore = Math.max(...rawScoresValues);
  const totalAchievedScore = rawScoresValues.reduce((sum, score) => sum + score, 0);

  const dominantModes = TKI_MODES.filter(mode => scores[mode.key] === maxRawScore && maxRawScore > 0);

  if (dominantModes.length === 0) {
    return "Resumo do Diagnóstico: Nenhum estilo dominante foi identificado.";
  }

  let summary = "=== RESUMO DO DIAGNÓSTICO ===\n";
  summary += "Estilo(s) Dominante(s) Identificado(s):\n\n";

  dominantModes.forEach(mode => {
    const percentage = totalAchievedScore > 0 ? Math.round((scores[mode.key] / totalAchievedScore) * 100) : 0;
    summary += `* ${mode.label}:\n`;
    summary += `  - Percentual do Perfil: ${percentage}%\n`;
    summary += `  - Pontuação Bruta: ${scores[mode.key]}\n`;
    summary += `  - Lema: "${mode.lema}"\n\n`;
  });

  return summary;
};


// Helper function to generate the details block for the email
const generateAssessmentDetailsBlock = (scores: TKIScores): string => {
  const rawScoresValues = Object.values(scores);
  const totalAchievedScore = rawScoresValues.reduce((sum, score) => sum + score, 0);

  let details = "=== DETALHAMENTO DO PERFIL ===\n";
  details += "Análise de todos os cinco estilos de conflito:\n\n";

  TKI_MODES.forEach(mode => {
    const percentage = totalAchievedScore > 0 ? Math.round((scores[mode.key] / totalAchievedScore) * 100) : 0;
    details += `--- ${mode.label.toUpperCase()} ---\n`;
    details += `Percentual no seu Perfil: ${percentage}% (Pontuação: ${scores[mode.key]})\n\n`;
    details += `Descrição: ${mode.description}\n\n`;
    details += `Quando é Útil: ${mode.quandoUtil}\n\n`;
    details += `Quando pode ser Prejudicial: ${mode.quandoPrejudicial}\n\n`;
  });

  return details;
};


// This is a Client Component that uses the searchParams
function ResultsContentWrapper() {
  const searchParams = useSearchParams();
  const { userData } = useUser();
  const { toast } = useToast();
  const emailSentRef = useRef(false);

  const scores: TKIScores = TKI_MODES.reduce((acc, mode) => {
    const scoreParam = searchParams.get(mode.key);
    acc[mode.key] = typeof scoreParam === 'string' ? parseInt(scoreParam, 10) : 0;
    return acc;
  }, {} as TKIScores);

  const durationParam = searchParams.get('duration');
  const duration = durationParam ? parseInt(durationParam, 10) : null;

  const isValid = TKI_MODES.every(mode => typeof scores[mode.key] === 'number' && !isNaN(scores[mode.key]));

  useEffect(() => {
    if (isValid && userData && !emailSentRef.current) {
      emailSentRef.current = true; // Prevents sending email multiple times

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      
      if (serviceId && templateId && publicKey) {
          if (templateId === "YOUR_TEMPLATE_ID_HERE") {
              console.warn("EmailJS Template ID is a placeholder. Email will not be sent. Please update it in your .env file.");
              toast({
                variant: "destructive",
                title: "Configuração de E-mail Incompleta",
                description: "O Template ID do EmailJS não foi configurado. O e-mail de resultados não pôde ser enviado.",
              });
              return;
          }

          const dominantModes = TKI_MODES.filter(mode => scores[mode.key] === Math.max(...Object.values(scores)));

          const templateParams = {
            user_origem: "TKI Insights App",
            user_name: userData.fullName,
            user_position: userData.position || "Não informado",
            user_company: userData.company || "Não informada",
            user_email: userData.email,
            user_whatsapp: userData.whatsapp || "Não informado",
            assessment_name: "Inventário de Estilos de Conflito (IEC-50)",
            assessment_version: "1.0",
            timestamp: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
            assessment_summary_block: generateAssessmentSummaryBlock(scores),
            assessment_details_block: generateAssessmentDetailsBlock(scores),
            assessment_tags: dominantModes.map(m => m.label).join(', '),
          };

          emailjs.send(serviceId, templateId, templateParams, publicKey)
            .then((response) => {
              console.log('SUCCESS!', response.status, response.text);
              toast({
                title: "Resultados Enviados",
                description: "Uma cópia dos seus resultados foi enviada para o administrador.",
              });
            })
            .catch((err) => {
              console.error('FAILED...', err);
              toast({
                variant: "destructive",
                title: "Erro ao Enviar Resultados",
                description: "Não foi possível enviar a cópia dos resultados. Você ainda pode visualizá-los e imprimi-los.",
              });
            });
      } else {
        console.warn("EmailJS environment variables are not fully configured. Skipping email send.");
        toast({
            variant: "destructive",
            title: "Configuração de E-mail Faltando",
            description: "As credenciais do EmailJS não estão configuradas no ambiente. O e-mail não foi enviado.",
        });
      }
    }
  }, [isValid, userData, scores, toast]);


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
      <div className="mt-auto w-full"> {/* Ensure footer is pushed down */}
        <AppFooter />
      </div>
    </>
  );
}
