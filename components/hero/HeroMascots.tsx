'use client';

import type { RefObject } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import mascotLeft from '@/src/assets/hero/mascot-left.png';
import mascotRight from '@/src/assets/hero/mascot-right.png';
import { HERO_SOCIALS, HERO_STICKERS } from '@/lib/data/hero';

interface HeroMascotsProps {
  dragConstraintsRef: RefObject<HTMLElement | null>;
  variant: 'desktop' | 'mobile';
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3.5 h-3.5 shrink-0 !text-zinc-950"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function HeroMascots({
  dragConstraintsRef,
  variant,
}: HeroMascotsProps) {
  if (variant === 'mobile') {
    return (
      <div className="lg:hidden flex items-end justify-between gap-3 max-w-xl mx-auto mb-5 sm:mb-7 pt-2 px-1">
        {/* Mobile Left Mascot + Sticker */}
        <div className="relative flex flex-col items-start">
          <motion.div
            drag
            dragConstraints={dragConstraintsRef}
            dragElastic={0.18}
            whileHover={{ scale: 1.05 }}
            whileDrag={{ scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="mb-1.5 z-20 cursor-grab active:cursor-grabbing select-none"
          >
            <span className="inline-block bg-[#D9F99D] !text-zinc-950 font-mono font-geist-mono text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full -rotate-12 shadow-lg whitespace-nowrap">
              {HERO_STICKERS.leftBadge}
            </span>
          </motion.div>

          <motion.div
            drag
            dragConstraints={dragConstraintsRef}
            dragElastic={0.18}
            whileHover={{ scale: 1.04 }}
            whileDrag={{ scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="relative w-20 h-20 sm:w-28 sm:h-28 cursor-grab active:cursor-grabbing select-none"
          >
            <Image
              src={mascotLeft}
              alt="DESOC creative mascot holding a fountain pen nib and stylus"
              fill
              priority
              sizes="(max-width: 640px) 80px, 112px"
              className="object-contain pointer-events-none select-none"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Mobile Right Mascot + Stickers */}
        <div className="relative flex flex-col items-end">
          <div className="flex flex-col items-end gap-1.5 mb-1.5 z-20">
            <a
              href={HERO_SOCIALS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white !text-zinc-950 hover:!text-zinc-950 visited:!text-zinc-950 border border-zinc-200/80 text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 rounded-full -rotate-6 shadow-lg inline-flex items-center gap-1.5 whitespace-nowrap hover:scale-105 transition-transform"
            >
              <InstagramIcon />
              <span className="!text-zinc-950">{HERO_STICKERS.rightInstagram}</span>
            </a>

            <motion.div
              drag
              dragConstraints={dragConstraintsRef}
              dragElastic={0.18}
              whileHover={{ scale: 1.05 }}
              whileDrag={{ scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="cursor-grab active:cursor-grabbing select-none"
            >
              <span className="inline-block bg-[#DDD6FE] !text-zinc-950 font-mono font-geist-mono text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full rotate-12 shadow-lg whitespace-nowrap">
                {HERO_STICKERS.rightDrag}
              </span>
            </motion.div>
          </div>

          <motion.div
            drag
            dragConstraints={dragConstraintsRef}
            dragElastic={0.18}
            whileHover={{ scale: 1.04 }}
            whileDrag={{ scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="relative w-20 h-20 sm:w-28 sm:h-28 cursor-grab active:cursor-grabbing select-none"
          >
            <Image
              src={mascotRight}
              alt="DESOC cheerful yellow vinyl mascot waving"
              fill
              priority
              sizes="(max-width: 640px) 80px, 112px"
              className="object-contain pointer-events-none select-none"
              draggable={false}
            />
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Left Mascot + Sticker */}
      <div className="hidden lg:flex flex-col items-start absolute left-2 xl:left-0 bottom-0 translate-y-4 z-20 pointer-events-none">
        <motion.div
          drag
          dragConstraints={dragConstraintsRef}
          dragElastic={0.18}
          whileHover={{ scale: 1.06 }}
          whileDrag={{ scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="pointer-events-auto relative -mb-5 -ml-2 z-30 cursor-grab active:cursor-grabbing select-none"
        >
          <span className="inline-block bg-[#D9F99D] !text-zinc-950 font-mono font-geist-mono text-xs font-semibold px-3 py-1 rounded-full -rotate-12 shadow-lg whitespace-nowrap">
            {HERO_STICKERS.leftBadge}
          </span>
        </motion.div>

        <motion.div
          drag
          dragConstraints={dragConstraintsRef}
          dragElastic={0.18}
          whileHover={{ scale: 1.04 }}
          whileDrag={{ scale: 1.06 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="pointer-events-auto relative w-36 h-36 xl:w-44 xl:h-44 cursor-grab active:cursor-grabbing select-none"
        >
          <Image
            src={mascotLeft}
            alt="DESOC creative mascot holding a fountain pen nib and stylus"
            fill
            priority
            sizes="(max-width: 1280px) 144px, 176px"
            className="object-contain pointer-events-none select-none"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Desktop Right Mascot + Stickers */}
      <div className="hidden lg:flex flex-col items-end absolute right-2 xl:right-0 bottom-0 translate-y-4 z-20 pointer-events-none">
        <div className="flex flex-col items-end gap-1.5 -mb-4 mr-0 z-30 pointer-events-auto">
          <a
            href={HERO_SOCIALS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white !text-zinc-950 hover:!text-zinc-950 visited:!text-zinc-950 border border-zinc-200/80 text-xs font-medium px-3 py-1 rounded-full -rotate-6 shadow-lg inline-flex items-center gap-1.5 whitespace-nowrap hover:scale-105 transition-transform"
          >
            <InstagramIcon />
            <span className="!text-zinc-950">{HERO_STICKERS.rightInstagram}</span>
          </a>

          <motion.div
            drag
            dragConstraints={dragConstraintsRef}
            dragElastic={0.18}
            whileHover={{ scale: 1.06 }}
            whileDrag={{ scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="cursor-grab active:cursor-grabbing select-none translate-x-1"
          >
            <span className="inline-block bg-[#DDD6FE] !text-zinc-950 font-mono font-geist-mono text-xs font-semibold px-3 py-1 rounded-full rotate-12 shadow-lg whitespace-nowrap">
              {HERO_STICKERS.rightDrag}
            </span>
          </motion.div>
        </div>

        <motion.div
          drag
          dragConstraints={dragConstraintsRef}
          dragElastic={0.18}
          whileHover={{ scale: 1.04 }}
          whileDrag={{ scale: 1.06 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="pointer-events-auto relative w-32 h-32 xl:w-40 xl:h-40 cursor-grab active:cursor-grabbing select-none"
        >
          <Image
            src={mascotRight}
            alt="DESOC cheerful yellow vinyl mascot waving"
            fill
            priority
            sizes="(max-width: 1280px) 128px, 160px"
            className="object-contain pointer-events-none select-none"
            draggable={false}
          />
        </motion.div>
      </div>
    </>
  );
}
