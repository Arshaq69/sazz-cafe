import { CAFE_DETAILS } from '../data/cafeData';
import { LineArtCup } from './Reveal';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2B1A12] text-[#FFFAF7] pt-16 pb-10 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[#EFDACC]/20">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <LineArtCup className="w-10 h-8 text-[#EFDACC]" />
              <span className="font-display text-2xl font-bold tracking-tight">
                {CAFE_DETAILS.name}
              </span>
            </div>
            <p className="text-sm text-[#EFDACC]/85 leading-relaxed max-w-sm">
              {CAFE_DETAILS.tagline}
            </p>
            <p className="text-xs text-[#EFDACC]/75 tabular-nums">
              {CAFE_DETAILS.hoursSummary}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-display text-sm font-semibold text-[#EFDACC]">Explore</p>
            <ul className="space-y-2 text-sm text-[#FFFAF7]/85">
              <li>
                <a href="#about" className="hover:text-[#C1643B] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C1643B] transition-colors">
                  Daily Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C1643B] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C1643B] transition-colors">
                  Guest Notes
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#C1643B] transition-colors">
                  Location &amp; Hours
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-display text-sm font-semibold text-[#EFDACC]">Visit &amp; Connect</p>
            <div className="space-y-2 text-sm text-[#FFFAF7]/85">
              <p>{CAFE_DETAILS.addressLine}</p>
              <p className="tabular-nums">{CAFE_DETAILS.phoneDisplay}</p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={CAFE_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-[#C1643B] hover:text-[#EFDACC] transition-colors"
                >
                  Google Maps
                </a>
                <a
                  href={CAFE_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-[#C1643B] hover:text-[#EFDACC] transition-colors"
                >
                  Instagram ({CAFE_DETAILS.instagramHandle})
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFDACC]/70">
          <p>
            &copy; {year} {CAFE_DETAILS.name}, Chennai. All rights reserved.
          </p>
          <p>Specialty Coffee &amp; All-Day Kitchen · Open Daily 6:00 AM – 11:30 PM</p>
        </div>
      </div>
    </footer>
  );
}
