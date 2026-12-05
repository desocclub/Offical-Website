'use client';

import { useRef } from 'react';
import HeroHeadline from './HeroHeadline';
import HeroMascots from './HeroMascots';
import HeroTeamShowcase from './HeroTeamShowcase';
import HeroEditorialMeta from './HeroEditorialMeta';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative w-full bg-black text-zinc-100 overflow-x-clip pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 px-4 sm:px-6 font-sans font-geist"
    >
      <div className="max-w-6xl mx-auto">
        {/* Upper Headline & Mascots Region */}
        <div className="relative">
          <HeroMascots dragConstraintsRef={heroRef} variant="mobile" />

          <div className="relative lg:px-44 xl:px-48">
            <HeroHeadline />
            <HeroMascots dragConstraintsRef={heroRef} variant="desktop" />
          </div>
        </div>

        {/* Clean Unobstructed Team Photograph */}
        <HeroTeamShowcase />

        {/* Editorial Description & Metadata Row */}
        <HeroEditorialMeta />
      </div>
    </section>
  );
}
