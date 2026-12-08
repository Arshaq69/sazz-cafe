import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAFE_DETAILS } from '../data/cafeData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#location' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerClasses = scrolled
    ? 'bg-[#FFFAF7]/95 backdrop-blur-md text-[#2B1A12] border-b border-[#EFDACC] shadow-xs'
    : 'bg-transparent text-[#FFFAF7] border-b border-transparent';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${headerClasses}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#hero"
          className="font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B] rounded-sm"
        >
          {CAFE_DETAILS.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C1643B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B] ${
              scrolled
                ? 'bg-[#2B1A12] text-[#FFFAF7] hover:bg-[#C1643B]'
                : 'bg-[#FFFAF7] text-[#2B1A12] hover:bg-[#EFDACC]'
            }`}
          >
            Reserve / Order
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#FFFAF7] text-[#2B1A12] border-b border-[#EFDACC] px-5 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-2 text-base font-medium border-b border-[#EFDACC]/60 last:border-b-0 hover:text-[#C1643B] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3 px-5 text-sm font-semibold rounded-md bg-[#2B1A12] text-[#FFFAF7] hover:bg-[#C1643B] transition-colors"
            >
              Reserve / Order
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
