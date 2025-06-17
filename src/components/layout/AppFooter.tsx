'use client';

import { cn } from "@/lib/utils";
import { useState, useEffect } from 'react';

interface AppFooterProps {
  showTKIBasis?: boolean;
}

export default function AppFooter({ showTKIBasis = false }: AppFooterProps) {
  const [currentYear, setCurrentYear] = useState<string>('');

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  const yearToDisplay = currentYear || new Date().getFullYear().toString(); // Fallback for SSR/initial render

  return (
    <footer className={cn(
      "py-6 text-center text-foreground/60 text-sm border-t border-border/50",
      "print:hidden"
    )}>
      <p>&copy; {yearToDisplay} TKI Insights. Todos os direitos reservados.</p>
      {showTKIBasis && (
        <p className="mt-1">Baseado no Thomas-Kilmann Conflict Mode Instrument.</p>
      )}
    </footer>
  );
}
