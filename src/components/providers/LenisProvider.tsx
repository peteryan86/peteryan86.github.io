'use client';

import { ReactLenis } from 'lenis/react';
import type { ReactNode } from 'react';
import type { LenisOptions } from 'lenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;

  const options: Partial<LenisOptions> = {
    lerp: 0.05,
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 2.0,
    infinite: false,
  };

  return (
    <ReactLenis root options={options as LenisOptions}>
      {children}
    </ReactLenis>
  );
}
