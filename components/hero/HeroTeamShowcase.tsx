import Image from 'next/image';
import teamPhoto from '@/src/assets/committee/2026-27/Desoc_full_team.png';
import { HERO_TEAM_IMAGE_ALT } from '@/lib/data/hero';

export default function HeroTeamShowcase() {
  return (
    <div className="max-w-6xl mx-auto mt-6 sm:mt-8 lg:mt-10">
      <div className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl border border-zinc-800 ring-1 ring-white/10 bg-zinc-950 aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] md:max-h-[460px]">
        <Image
          src={teamPhoto}
          alt={HERO_TEAM_IMAGE_ALT}
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1152px"
          className="object-cover object-center md:object-[center_35%]"
        />
      </div>
    </div>
  );
}
