import { TKIProfileKey, TKI_MODES, TKIMode } from '@/lib/tki-definitions';
import type { LucideProps } from 'lucide-react';

interface ModeIconProps extends LucideProps {
  modeKey: TKIProfileKey;
}

export function ModeIcon({ modeKey, ...props }: ModeIconProps) {
  const mode = TKI_MODES.find(m => m.key === modeKey);
  if (!mode) return null;
  const SpecificIcon = mode.Icon;
  return <SpecificIcon {...props} className={cn(mode.colorClass, props.className)} />;
}

export function getModeDetails(modeKey: TKIProfileKey): TKIMode | undefined {
  return TKI_MODES.find(m => m.key === modeKey);
}

// cn utility, assuming it's available or defined elsewhere.
// For simplicity, if not globally available, define locally or import.
// Let's assume cn is in lib/utils
import { cn } from "@/lib/utils" 
