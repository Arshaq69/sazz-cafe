import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAFE_DETAILS, GALLERY_PHOTOS, GalleryPhoto } from '../data/cafeData';
import { Reveal, SafeImage } from './Reveal';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const loopPhotos = [...GALLERY_PHOTOS, ...GALLERY_PHOTOS];
  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[#F6EDE4] border-t-2 border-[#EFDACC] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <Reveal className="space-y-2.5 max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#C1643B] uppercase">
            Inside Sazz Cafe
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#2B1A12] text-balance">
            Morning light, warm ceramic &amp; plates fresh from the pass.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href={CAFE_DETAILS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#2B1A12] underline underline-offset-4 decoration-[#C1643B] hover:text-[#C1643B] transition-colors whitespace-nowrap"
          >
            See real photos on Google
          </a>
        </Reveal>
      </div>

      {/* Haven-inspired auto-scrolling gallery track (pauses on hover/focus) */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div className="animate-marquee gap-6 px-3">
          {loopPhotos.map((photo, idx) => {
            const realIndex = idx % GALLERY_PHOTOS.length;
            const widthClass =
              photo.aspect === 'portrait'
                ? 'w-[260px] sm:w-[300px] aspect-[3/4]'
                : photo.aspect === 'square'
                  ? 'w-[290px] sm:w-[330px] aspect-square'
                  : 'w-[320px] sm:w-[400px] aspect-[4/3]';

            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(realIndex)}
                className="group text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B] rounded-xl"
              >
                <div
                  className={`${widthClass} rounded-xl overflow-hidden bg-[#EFDACC]/50`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    placeholderSlot={photo.placeholderSlot}
                    fallbackTitle={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#2B1A12] group-hover:text-[#C1643B] transition-colors">
                  {photo.caption}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          className="fixed inset-0 z-50 bg-[#2B1A12]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FFFAF7] rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#EFDACC]">
              <p className="font-display text-sm font-semibold text-[#2B1A12]">
                {selectedPhoto.caption}
              </p>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#2B1A12] hover:bg-[#F6EDE4] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#2B1A12] max-h-[72vh] flex items-center justify-center">
              <SafeImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                placeholderSlot={selectedPhoto.placeholderSlot}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between px-5 py-3 bg-[#FFFAF7] border-t border-[#EFDACC]">
              <span className="text-xs text-[#6E5649] tabular-nums">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#EFDACC] text-[#2B1A12] hover:bg-[#F6EDE4] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Next photo"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#EFDACC] text-[#2B1A12] hover:bg-[#F6EDE4] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
