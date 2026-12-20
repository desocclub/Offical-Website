'use client';

import { ReactLenis } from 'lenis/react';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import 'lenis/dist/lenis.css';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  // The committee directory uses native scrolling and anchors, with no animation loop.
  if (pathname === '/committee') return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
