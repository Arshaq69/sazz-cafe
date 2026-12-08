import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { CAFE_DETAILS, HERO_MEDIA } from '../data/cafeData';
import { HAVEN_EASE, LineArtCup, SafeImage } from './Reveal';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-end overflow-hidden bg-[#2B1A12] text-[#FFFAF7]"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease: HAVEN_EASE }}
        className="absolute inset-0"
      >
        <SafeImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          placeholderSlot={HERO_MEDIA.placeholderLabel}
          fallbackTitle="Sazz Cafe · Chennai"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2B1A12]/88 via-[#2B1A12]/42 to-[#2B1A12]/30"
        />
      </motion.div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-32 pb-14 sm:pb-20">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: HAVEN_EASE }}
            className="lg:col-span-8 space-y-5"
          >
            <div className="flex items-center gap-3 text-sm font-medium text-[#EFDACC]">
              <LineArtCup className="w-10 h-8 text-[#EFDACC] shrink-0" />
              <span>Chennai, Tamil Nadu</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Open Daily 6:00 AM – 11:30 PM</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.03] tracking-tight text-balance max-w-3xl">
              Sunlit specialty coffee &amp; unhurried kitchen plates.
            </h1>

            <p className="text-base sm:text-lg text-[#FFFAF7]/90 max-w-xl leading-relaxed">
              From 6 AM pour-overs and flaky croissants to sourdough tartines and late-night
              Basque cheesecake—Sazz Cafe is your warm daily refuge in Chennai.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C1643B] text-[#FFFAF7] text-sm font-semibold tracking-wide hover:bg-[#A6512B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFAF7]"
              >
                <span>Explore the Menu</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={CAFE_DETAILS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[#FFFAF7]/45 bg-[#2B1A12]/35 backdrop-blur-xs text-[#FFFAF7] text-sm font-medium hover:bg-[#FFFAF7] hover:text-[#2B1A12] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFAF7]"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: HAVEN_EASE }}
            className="hidden lg:block lg:col-span-4 text-right"
          >
            <div className="inline-block text-left border-t border-[#EFDACC]/40 pt-4 max-w-xs">
              <p className="text-xs font-medium tracking-wide text-[#EFDACC]">
                Today&apos;s Rhythm
              </p>
              <p className="mt-1.5 text-sm text-[#FFFAF7]/90 leading-relaxed tabular-nums">
                Doors open at 6:00 AM for early risers and stay warm until 11:30 PM every night of the week.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
