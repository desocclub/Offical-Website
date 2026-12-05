import {
  HERO_DESCRIPTION,
  HERO_DISCIPLINES,
  HERO_METADATA,
} from '@/lib/data/hero';

export default function HeroEditorialMeta() {
  return (
    <div className="max-w-6xl mx-auto mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Column: Editorial Lead Description */}
      <div className="lg:col-span-6">
        <p className="text-sm md:text-[15px] leading-relaxed text-zinc-400 font-sans font-geist">
          <strong className="text-zinc-100 font-semibold">
            {HERO_DESCRIPTION.leadStrong}
          </strong>{' '}
          {HERO_DESCRIPTION.body}
        </p>
      </div>

      {/* Right Column: Metadata Grid + Discipline Pills */}
      <div className="lg:col-span-6">
        <dl className="grid grid-cols-3 gap-4 sm:gap-6">
          {HERO_METADATA.map((item) => (
            <div key={item.id}>
              <dt className="text-[11px] font-mono font-geist-mono uppercase tracking-wider text-zinc-500">
                {item.label}
              </dt>
              <dd
                className={`mt-1.5 text-sm sm:text-base md:text-lg font-medium text-zinc-100 font-sans font-geist ${
                  item.tabular ? 'tabular-nums' : ''
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-2">
          {HERO_DISCIPLINES.map((discipline) => (
            <span
              key={discipline}
              className="px-3 py-1 rounded-full text-xs text-zinc-300 bg-zinc-950 border border-zinc-800/90 font-sans font-geist"
            >
              {discipline}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
