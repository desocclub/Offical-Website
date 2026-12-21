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

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        autoRaf: true,
        respectReducedMotion: true,
        // Lenis honours the sections' scroll-margin, keeping headings below the navbar.
        anchors: pathname === '/committee',
      }}
    >
      {children}
    </ReactLenis>
  );
}
