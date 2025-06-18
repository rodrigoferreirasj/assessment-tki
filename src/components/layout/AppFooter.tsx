
'use client';

import { cn } from "@/lib/utils";
import { useState, useEffect } from 'react';

interface AppFooterProps {
  showTKIBasis?: boolean;
}

export default function AppFooter({ showTKIBasis = false }: AppFooterProps) {
  const [currentYear, setCurrentYear] = useState<string | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []); // Empty dependency array ensures this runs once on mount on the client

  return (
    <footer className={cn(
      "py-6 text-center text-foreground/60 text-sm border-t border-border/50",
      "print:hidden"
    )}>
      <p>
        &copy; {currentYear ? currentYear : "..."} TKI Insights. Todos os direitos reservados.
      </p>
      {showTKIBasis && (
        <p className="mt-1">Baseado no Thomas-Kilmann Conflict Mode Instrument.</p>
      )}
    </footer>
  );
}
