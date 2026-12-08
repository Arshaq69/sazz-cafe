import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CAFE_DETAILS, MENU_CATEGORIES, MenuItem } from '../data/cafeData';
import { Reveal, SafeImage, StaggerItem } from './Reveal';

type FilterMode = 'All' | 'Signature' | 'Vegan Option';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>(MENU_CATEGORIES[0].id);
  const [filterMode, setFilterMode] = useState<FilterMode>('All');
  const [orderTray, setOrderTray] = useState<Record<string, number>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-category-id');
          if (id) setActiveCategory(id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    const nodes = document.querySelectorAll('[data-category-id]');
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [filterMode]);

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const el = document.getElementById(`menu-cat-${categoryId}`);
    if (el) {
      const yOffset = -88;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const adjustItem = (itemId: string, delta: number) => {
    setOrderTray((prev) => {
      const nextQty = (prev[itemId] || 0) + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[itemId];
        return clone;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const allItemsMap = useMemo(() => {
    const map = new Map<string, MenuItem>();
    for (const cat of MENU_CATEGORIES) {
      for (const item of cat.items) {
        map.set(item.id, item);
      }
    }
    return map;
  }, []);

  const trayEntries = useMemo(() => {
    return Object.entries(orderTray)
      .map(([id, qty]) => {
        const item = allItemsMap.get(id);
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: MenuItem; qty: number } => entry !== null);
  }, [orderTray, allItemsMap]);

  const trayCount = trayEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const trayTotal = trayEntries.reduce((sum, entry) => sum + entry.item.priceInr * entry.qty, 0);

  const whatsappOrderUrl = useMemo(() => {
    if (trayEntries.length === 0) return '#contact';
    const lines = trayEntries.map(
      ({ item, qty }) => `• ${qty}x ${item.name} (₹${item.priceInr * qty})`
    );
    const message = `Hi Sazz Cafe! I would like to place an order:\n${lines.join('\n')}\nEstimated Total: ₹${trayTotal}`;
    return `https://wa.me/${CAFE_DETAILS.whatsappDigits}?text=${encodeURIComponent(message)}`;
  }, [trayEntries, trayTotal]);

  return (
    <section
      id="menu"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t-2 border-[#EFDACC] bg-[#FFFAF7]"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b-2 border-[#EFDACC]">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#C1643B] uppercase">
              Daily Menu
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#2B1A12] text-balance">
              Crafted from 6 AM espresso to midnight dessert.
            </h2>
            <p className="text-base text-[#6E5649] leading-relaxed">
              Browse by section or add items to build a quick WhatsApp pickup note. Prices in INR.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter menu highlights"
            className="inline-flex items-center gap-1 p-1 bg-[#F6EDE4] rounded-lg self-start md:self-auto shrink-0"
          >
            {(['All', 'Signature', 'Vegan Option'] as FilterMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B] ${
                  filterMode === mode
                    ? 'bg-[#2B1A12] text-[#FFFAF7]'
                    : 'text-[#6E5649] hover:text-[#2B1A12]'
                }`}
              >
                {mode === 'All' ? 'All Items' : mode}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Mobile sticky category anchor strip */}
        <div className="lg:hidden sticky top-16 z-30 bg-[#FFFAF7]/95 backdrop-blur-md border-b border-[#EFDACC] -mx-5 px-5 py-3 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-[#C1643B] text-[#FFFAF7]'
                    : 'bg-[#F6EDE4] text-[#2B1A12] hover:bg-[#EFDACC]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Desktop sticky sidebar anchor navigation (Haven signature layout) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-8">
            <nav aria-label="Menu categories" className="space-y-1">
              {MENU_CATEGORIES.map((cat, idx) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => scrollToCategory(cat.id)}
                    className={`w-full text-left py-3.5 px-4 rounded-lg transition-all duration-200 flex items-center justify-between gap-4 border-b border-[#EFDACC]/60 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B] ${
                      isActive
                        ? 'bg-[#F6EDE4] text-[#2B1A12] font-semibold'
                        : 'text-[#6E5649] hover:text-[#2B1A12] hover:bg-[#F6EDE4]/50'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-display text-xs font-bold text-[#C1643B] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="font-display text-base tracking-tight">{cat.title}</span>
                    </span>
                    <span className="text-xs text-[#6E5649] tabular-nums">
                      {cat.items.length}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="p-6 rounded-xl bg-[#F6EDE4] space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-[#2B1A12] flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#C1643B]" aria-hidden="true" />
                  <span>Quick Order Tray</span>
                </span>
                <span className="text-xs font-semibold text-[#6E5649] tabular-nums">
                  {trayCount} {trayCount === 1 ? 'item' : 'items'}
                </span>
              </div>

              {trayEntries.length === 0 ? (
                <p className="text-sm text-[#6E5649] leading-relaxed">
                  Tap &ldquo;Add&rdquo; next to any coffee, sandwich, or bake to prepare a quick
                  WhatsApp pickup order.
                </p>
              ) : (
                <div className="space-y-3">
                  <ul className="space-y-2 border-t border-[#EFDACC] pt-3">
                    {trayEntries.map(({ item, qty }) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 text-sm text-[#2B1A12]"
                      >
                        <span className="truncate">
                          <span className="font-semibold tabular-nums">{qty}×</span> {item.name}
                        </span>
                        <span className="font-medium tabular-nums shrink-0">
                          ₹{item.priceInr * qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between border-t border-[#EFDACC] pt-3 text-sm font-bold text-[#2B1A12]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">₹{trayTotal}</span>
                  </div>
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-md bg-[#C1643B] text-[#FFFAF7] text-xs font-semibold tracking-wide hover:bg-[#A6512B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send Order on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </aside>

          {/* Menu category sections */}
          <div className="lg:col-span-8 space-y-16">
            {MENU_CATEGORIES.map((cat) => {
              const filteredItems = cat.items.filter((item) => {
                if (filterMode === 'Signature') return Boolean(item.signature);
                if (filterMode === 'Vegan Option') return item.dietary === 'Vegan Option';
                return true;
              });

              if (filteredItems.length === 0) return null;

              return (
                <div
                  key={cat.id}
                  id={`menu-cat-${cat.id}`}
                  data-category-id={cat.id}
                  className="space-y-6 scroll-mt-28"
                >
                  <Reveal className="grid sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#F6EDE4]">
                      <SafeImage
                        src={cat.image}
                        alt={cat.imageAlt}
                        placeholderSlot={cat.placeholderLabel}
                        fallbackTitle={cat.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:scale-[1.04]"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1A12] tracking-tight">
                        {cat.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#6E5649] leading-relaxed">
                        {cat.subtitle}
                      </p>
                    </div>
                  </Reveal>

                  <ul className="divide-y-2 divide-[#EFDACC] border-t-2 border-b-2 border-[#EFDACC]">
                    {filteredItems.map((item, idx) => {
                      const qty = orderTray[item.id] || 0;
                      return (
                        <li key={item.id}>
                          <StaggerItem index={idx} className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="space-y-1.5 max-w-lg">
                              <div className="flex flex-wrap items-baseline gap-2.5">
                                <h4 className="font-display text-lg font-semibold text-[#2B1A12]">
                                  {item.name}
                                </h4>
                                <span className="text-xs text-[#6E5649]">
                                  {item.dietary}
                                  {item.signature ? ' · House Favorite' : ''}
                                </span>
                              </div>
                              <p className="text-sm text-[#6E5649] leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                              <span className="font-display text-base font-bold text-[#2B1A12] tabular-nums">
                                ₹{item.priceInr}
                              </span>

                              {qty === 0 ? (
                                <button
                                  type="button"
                                  onClick={() => adjustItem(item.id, 1)}
                                  className="px-3.5 py-2 rounded-md border border-[#EFDACC] bg-[#F6EDE4]/70 text-xs font-semibold text-[#2B1A12] hover:bg-[#2B1A12] hover:text-[#FFFAF7] hover:border-[#2B1A12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1643B]"
                                >
                                  Add
                                </button>
                              ) : (
                                <div className="inline-flex items-center gap-2 rounded-md bg-[#2B1A12] text-[#FFFAF7] px-2 py-1">
                                  <button
                                    type="button"
                                    onClick={() => adjustItem(item.id, -1)}
                                    aria-label={`Remove one ${item.name}`}
                                    className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#C1643B] transition-colors"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="text-xs font-bold tabular-nums min-w-[1.25rem] text-center">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => adjustItem(item.id, 1)}
                                    aria-label={`Add one more ${item.name}`}
                                    className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#C1643B] transition-colors"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </StaggerItem>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile quick order bar when items added */}
        {trayCount > 0 && (
          <div className="lg:hidden mt-8 p-5 rounded-xl bg-[#2B1A12] text-[#FFFAF7] flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#EFDACC] tabular-nums">
                {trayCount} {trayCount === 1 ? 'item' : 'items'} selected
              </p>
              <p className="font-display text-lg font-bold tabular-nums">
                Estimated ₹{trayTotal}
              </p>
            </div>
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#C1643B] text-[#FFFAF7] text-xs font-semibold hover:bg-[#A6512B] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
