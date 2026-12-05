import Link from 'next/link';
import { HERO_HEADLINE } from '@/lib/data/hero';

export default function HeroHeadline() {
  const [design, games, code] = HERO_HEADLINE.domains;
  const [workshops, competitions, events] = HERO_HEADLINE.pillars;

  return (
    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.3] text-zinc-100 max-w-4xl mx-auto text-center font-sans font-geist">
      <span className="inline-flex items-center px-3 py-0.5 rounded-lg bg-zinc-900 border border-zinc-800 font-mono font-geist-mono text-[0.88em] font-semibold tracking-normal text-white align-baseline mr-1.5">
        {HERO_HEADLINE.brandCode}
      </span>
      {HERO_HEADLINE.intro}{' '}
      <span className="whitespace-nowrap text-white">
        <span className="mr-1 text-zinc-200" aria-hidden="true">
          {design.glyph}
        </span>
        <span>{design.label}</span>
      </span>
      ,{' '}
      <span className="whitespace-nowrap text-white">
        <span className="mr-1 text-zinc-200" aria-hidden="true">
          {games.glyph}
        </span>
        <span>{games.label}</span>
      </span>
      , and{' '}
      <span className="whitespace-nowrap text-white">
        <span className="mr-1 text-zinc-200" aria-hidden="true">
          {code.glyph}
        </span>
        <span>{code.label}</span>
      </span>{' '}
      {HERO_HEADLINE.connector}{' '}
      <Link
        href={workshops.href}
        className="text-zinc-100 underline decoration-zinc-600/80 decoration-1 underline-offset-[5px] hover:decoration-[#D9F99D] hover:text-white transition-colors duration-200"
      >
        {workshops.label}
      </Link>
      ,{' '}
      <Link
        href={competitions.href}
        className="text-zinc-100 underline decoration-zinc-600/80 decoration-1 underline-offset-[5px] hover:decoration-[#D9F99D] hover:text-white transition-colors duration-200"
      >
        {competitions.label}
      </Link>
      , and{' '}
      <Link
        href={events.href}
        className="text-zinc-100 underline decoration-zinc-600/80 decoration-1 underline-offset-[5px] hover:decoration-[#D9F99D] hover:text-white transition-colors duration-200"
      >
        {events.label}
      </Link>
      .
    </h1>
  );
}
