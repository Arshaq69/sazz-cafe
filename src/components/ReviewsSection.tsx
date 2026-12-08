import { ArrowUpRight, Star } from 'lucide-react';
import { CAFE_DETAILS, GUEST_REVIEWS } from '../data/cafeData';
import { Reveal, StaggerItem } from './Reveal';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t-2 border-[#EFDACC] bg-[#FFFAF7]"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#C1643B] uppercase">
              Guest Notes
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#2B1A12] text-balance">
              Why regulars keep a table at Sazz.
            </h2>
          </div>

          <a
            href={CAFE_DETAILS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#EFDACC] bg-[#F6EDE4]/70 text-sm font-semibold text-[#2B1A12] hover:bg-[#2B1A12] hover:text-[#FFFAF7] hover:border-[#2B1A12] transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <span>Google Reviews &amp; Photos</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {GUEST_REVIEWS.map((review, index) => (
            <StaggerItem
              key={review.id}
              index={index}
              className="p-7 rounded-xl bg-[#F6EDE4]/65 border border-[#EFDACC] flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div
                  className="flex items-center gap-1 text-[#C1643B]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#C1643B] text-[#C1643B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="text-base text-[#2B1A12] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFDACC] space-y-0.5">
                <p className="font-display text-sm font-bold text-[#2B1A12]">
                  {review.author}
                </p>
                <p className="text-xs text-[#6E5649]">
                  {review.visitType} · {review.dateLabel}
                </p>
              </div>
            </StaggerItem>
          ))}
        </div>
      </div>
    </section>
  );
}
