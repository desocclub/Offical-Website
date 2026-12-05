'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
}

interface NavbarProps {
  topOffset?: number;
}

const NAV_LINKS: NavItem[] = [
  { name: 'About', path: '/about' },
  { name: 'Events', path: '/events' },
  { name: 'Committee', path: '/committee' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = ({ topOffset = 0 }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() ?? '';

  const isActive = (path: string): boolean => {
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header
      ref={menuRef}
      className="fixed top-0 inset-x-0 z-50 w-full bg-black font-sans font-geist"
      style={{ top: `${topOffset}px` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Circular DESOC Legacy Crest Logo */}
        <Link
          href="/"
          className="inline-flex items-center shrink-0 group focus:outline-none"
          title="DESOC Home"
          aria-label="DESOC Home"
        >
          <span className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/desoc-logo.png"
              alt="DESOC Logo"
              width={44}
              height={44}
              priority
              className="w-full h-full object-contain"
            />
          </span>
        </Link>

        {/* Center: Clean Horizontal Nav Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-sm font-medium tracking-normal transition-colors duration-200 ${
                  active
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Single Outlined Pill CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-zinc-100 bg-black border border-zinc-700/90 hover:border-[#D9F99D]/70 hover:text-white hover:shadow-[0_0_20px_rgba(217,249,157,0.18)] transition-all duration-300 whitespace-nowrap"
          >
            <span>Explore Events</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-zinc-800 bg-black text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors focus:outline-none"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-zinc-900 bg-black px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-950'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
