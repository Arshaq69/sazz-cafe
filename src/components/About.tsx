import { ABOUT_MEDIA } from '../data/cafeData';
import { LineArtUnderline, Reveal, SafeImage } from './Reveal';

const CAFE_PILLARS = [
  {
    index: '01.',
    title: '6:00 AM to 11:30 PM, Everyday',
    detail: 'Early espresso pulls before the city wakes up, right through late-evening dessert plates.',
  },
  {
    index: '02.',
    title: 'Small-Batch Indian Arabica',
    detail: 'Single-estate roasts from Chikmagalur brewed across espresso, V60, and crisp tonics.',
  },
  {
    index: '03.',
    title: 'Sourdough & House Patisserie',
    detail: 'Naturally leavened toasties, warm croissants, and Basque cheesecake baked fresh in-house.',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
        <Reveal className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#C1643B] uppercase">
              Our Space &amp; Story
            </p>

            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#2B1A12] text-balance max-w-xl">
                A calm neighborhood corner built around good coffee and warm light.
              </h2>
              <LineArtUnderline className="w-40 h-4 mt-2" />
            </div>

            <div className="space-y-4 text-base text-[#6E5649] leading-relaxed max-w-xl">
              <p>
                Inspired by laid-back specialty coffee houses and warm hospitality, Sazz Cafe was
                designed to feel effortless at any hour—whether you are dropping in at 6:00 AM for
                a quiet flat white, settling into a corner table with sourdough toast, or sharing
                warm desserts after dinner.
              </p>
              <p>
                Natural timber counters, rattan seating, and living greenery set an unhurried pace
                in Chennai. Every cup is dialed in fresh to order, and every bake comes straight
                from our own ovens.
              </p>
            </div>
          </div>

          <div className="border-t-2 border-[#EFDACC] pt-7 grid sm:grid-cols-3 gap-6">
            {CAFE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-1.5">
                <span className="font-display text-sm font-bold text-[#C1643B] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-display text-base font-semibold text-[#2B1A12] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#6E5649] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.14} className="lg:col-span-5">
          <div className="relative h-full min-h-[380px] lg:min-h-[540px] rounded-xl overflow-hidden bg-[#F6EDE4]">
            <SafeImage
              src={ABOUT_MEDIA.image}
              alt={ABOUT_MEDIA.alt}
              placeholderSlot={ABOUT_MEDIA.placeholderLabel}
              fallbackTitle="Sazz Cafe Interior"
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:scale-[1.03]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
