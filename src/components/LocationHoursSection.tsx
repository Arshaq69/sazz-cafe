import { useState } from 'react';
import { Check, Clock, Copy, MapPin, Navigation } from 'lucide-react';
import { CAFE_DETAILS } from '../data/cafeData';
import { Reveal } from './Reveal';

export function LocationHoursSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${CAFE_DETAILS.name}, ${CAFE_DETAILS.addressLine}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="location"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t-2 border-[#EFDACC] bg-[#F6EDE4]"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#C1643B] uppercase">
              Location &amp; Hours
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#2B1A12] text-balance">
              Drop by early, stay late.
            </h2>
            <p className="text-base text-[#6E5649] leading-relaxed max-w-lg">
              {CAFE_DETAILS.neighborhoodNote}
            </p>
          </div>

          <div className="border-t-2 border-[#EFDACC] divide-y divide-[#EFDACC]">
            {CAFE_DETAILS.hoursDaily.map((slot) => (
              <div
                key={slot.label}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              >
                <div>
                  <p className="font-display text-base font-semibold text-[#2B1A12]">
                    {slot.label}
                  </p>
                  <p className="text-xs text-[#6E5649]">{slot.note}</p>
                </div>
                <p className="font-display text-base font-bold text-[#2B1A12] tabular-nums flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C1643B]" aria-hidden="true" />
                  <span>{slot.time}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={CAFE_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#2B1A12] text-[#FFFAF7] text-sm font-semibold hover:bg-[#C1643B] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[#EFDACC] bg-[#FFFAF7] text-sm font-semibold text-[#2B1A12] hover:border-[#2B1A12] transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#C1643B]" aria-hidden="true" />
                  <span>Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#6E5649]" aria-hidden="true" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="lg:col-span-6">
          <div className="relative h-full min-h-[360px] rounded-xl bg-[#FFFAF7] border border-[#EFDACC] p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
            {/* Clean architectural neighborhood grid motif */}
            <svg
              viewBox="0 0 420 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-44 sm:h-52 text-[#EFDACC]"
              aria-hidden="true"
            >
              <path d="M0 52H420M0 132H420M0 208H420" stroke="currentColor" strokeWidth="1.5" />
              <path d="M84 0V260M210 0V260M336 0V260" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M32 230C110 198 166 144 210 132C258 119 322 74 392 34"
                stroke="#C1643B"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              <circle cx="210" cy="132" r="22" fill="#F6EDE4" stroke="#C1643B" strokeWidth="2" />
              <circle cx="210" cy="132" r="7" fill="#C1643B" />
            </svg>

            <div className="pt-6 border-t-2 border-[#EFDACC] space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C1643B] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-display text-lg font-bold text-[#2B1A12]">
                    {CAFE_DETAILS.name} · Chennai
                  </p>
                  <p className="text-sm text-[#6E5649] leading-relaxed">
                    {CAFE_DETAILS.addressLine}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#6E5649] pl-8">
                Tap &ldquo;Open in Google Maps&rdquo; for live pin navigation, landmark directions,
                and verified customer photos.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
