import React, { useState } from 'react';
import { CheckCircle2, Instagram, MessageCircle, Phone } from 'lucide-react';
import { CAFE_DETAILS } from '../data/cafeData';
import { Reveal } from './Reveal';

type InquiryMode = 'reserve' | 'order';

interface FormState {
  name: string;
  phone: string;
  guestsOrItems: string;
  timeSlot: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  guestsOrItems: '2 Guests',
  timeSlot: '08:30',
  notes: '',
};

export function ContactSection() {
  const [mode, setMode] = useState<InquiryMode>('reserve');
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const buildWhatsAppLink = () => {
    const header =
      mode === 'reserve' ? 'Table Reservation Request — Sazz Cafe' : 'Pickup / Catering Inquiry — Sazz Cafe';
    const text = [
      header,
      `Name: ${form.name || 'Guest'}`,
      `Phone: ${form.phone || 'Not specified'}`,
      `${mode === 'reserve' ? 'Party Size' : 'Order Details'}: ${form.guestsOrItems}`,
      `Preferred Time: ${form.timeSlot}`,
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${CAFE_DETAILS.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const digits = form.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name so we know who to expect.');
      return;
    }
    if (digits.length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t-2 border-[#EFDACC] bg-[#FFFAF7]"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#C1643B] uppercase">
              Reserve or Order
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#2B1A12] text-balance">
              Save a table or message us on WhatsApp.
            </h2>
            <p className="text-base text-[#6E5649] leading-relaxed">
              Planning a morning coffee catch-up, weekend brunch table, or custom pastry box in
              Chennai? Reach us directly any day between 6:00 AM and 11:30 PM.
            </p>
          </div>

          <div className="border-t-2 border-[#EFDACC] pt-6 space-y-4">
            <a
              href={`https://wa.me/${CAFE_DETAILS.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3 px-4 rounded-lg bg-[#F6EDE4] hover:bg-[#EFDACC]/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-[#2B1A12]">
                <MessageCircle className="w-4 h-4 text-[#C1643B]" aria-hidden="true" />
                <span>Order / Chat on WhatsApp</span>
              </span>
              <span className="text-xs text-[#6E5649] tabular-nums">{CAFE_DETAILS.phoneDisplay}</span>
            </a>

            <a
              href={`tel:${CAFE_DETAILS.phoneDisplay.replace(/\s+/g, '')}`}
              className="flex items-center justify-between py-3 px-4 rounded-lg bg-[#F6EDE4] hover:bg-[#EFDACC]/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-[#2B1A12]">
                <Phone className="w-4 h-4 text-[#C1643B]" aria-hidden="true" />
                <span>Call the Cafe Counter</span>
              </span>
              <span className="text-xs text-[#6E5649] tabular-nums">{CAFE_DETAILS.phoneDisplay}</span>
            </a>

            <a
              href={CAFE_DETAILS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3 px-4 rounded-lg bg-[#F6EDE4] hover:bg-[#EFDACC]/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-[#2B1A12]">
                <Instagram className="w-4 h-4 text-[#C1643B]" aria-hidden="true" />
                <span>Follow on Instagram</span>
              </span>
              <span className="text-xs text-[#6E5649]">{CAFE_DETAILS.instagramHandle}</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="p-7 sm:p-10 rounded-xl bg-[#F6EDE4]/70 border border-[#EFDACC] space-y-6">
            <div
              role="group"
              aria-label="Choose inquiry type"
              className="inline-flex items-center gap-1 p-1 bg-[#FFFAF7] rounded-lg border border-[#EFDACC]"
            >
              <button
                type="button"
                onClick={() => {
                  setMode('reserve');
                  setSubmitted(false);
                  setForm((f) => ({ ...f, guestsOrItems: '2 Guests' }));
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  mode === 'reserve'
                    ? 'bg-[#2B1A12] text-[#FFFAF7]'
                    : 'text-[#6E5649] hover:text-[#2B1A12]'
                }`}
              >
                Reserve a Table
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('order');
                  setSubmitted(false);
                  setForm((f) => ({ ...f, guestsOrItems: 'Coffee & Pastry Pickup' }));
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  mode === 'order'
                    ? 'bg-[#2B1A12] text-[#FFFAF7]'
                    : 'text-[#6E5649] hover:text-[#2B1A12]'
                }`}
              >
                Pickup / Group Order
              </button>
            </div>

            {submitted ? (
              <div className="py-8 space-y-5 border-t border-[#EFDACC]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C1643B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-[#2B1A12]">
                      Request Ready for {form.name}
                    </h3>
                    <p className="text-sm text-[#6E5649] leading-relaxed">
                      Because this site runs purely statically on GitHub Pages, tap below to send
                      your prepared note directly to our WhatsApp counter for instant confirmation.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C1643B] text-[#FFFAF7] text-sm font-semibold hover:bg-[#A6512B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_FORM);
                    }}
                    className="px-5 py-3.5 rounded-md border border-[#EFDACC] bg-[#FFFAF7] text-sm font-semibold text-[#2B1A12] hover:border-[#2B1A12] transition-colors"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#2B1A12]">Your Name</span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Arjun Narayanan"
                      className="w-full px-4 py-3 rounded-md bg-[#FFFAF7] border border-[#EFDACC] text-sm text-[#2B1A12] placeholder:text-[#6E5649]/60 focus:outline-none focus:border-[#C1643B]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#2B1A12]">Phone / WhatsApp</span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98400 00000"
                      className="w-full px-4 py-3 rounded-md bg-[#FFFAF7] border border-[#EFDACC] text-sm text-[#2B1A12] placeholder:text-[#6E5649]/60 tabular-nums focus:outline-none focus:border-[#C1643B]"
                    />
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#2B1A12]">
                      {mode === 'reserve' ? 'Party Size' : 'Order Summary'}
                    </span>
                    <input
                      type="text"
                      value={form.guestsOrItems}
                      onChange={(e) => setForm({ ...form, guestsOrItems: e.target.value })}
                      className="w-full px-4 py-3 rounded-md bg-[#FFFAF7] border border-[#EFDACC] text-sm text-[#2B1A12] focus:outline-none focus:border-[#C1643B]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#2B1A12]">
                      Preferred Time (6:00 AM – 11:30 PM)
                    </span>
                    <input
                      type="time"
                      min="06:00"
                      max="23:30"
                      value={form.timeSlot}
                      onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                      className="w-full px-4 py-3 rounded-md bg-[#FFFAF7] border border-[#EFDACC] text-sm text-[#2B1A12] tabular-nums focus:outline-none focus:border-[#C1643B]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#2B1A12]">
                    Special Notes (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Window corner table, oat milk preference, or celebration cake note..."
                    className="w-full px-4 py-3 rounded-md bg-[#FFFAF7] border border-[#EFDACC] text-sm text-[#2B1A12] placeholder:text-[#6E5649]/60 focus:outline-none focus:border-[#C1643B]"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#A6512B]">
                    {error}
                  </p>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-md bg-[#C1643B] text-[#FFFAF7] text-sm font-semibold hover:bg-[#A6512B] transition-colors whitespace-nowrap"
                  >
                    {mode === 'reserve' ? 'Prepare Reservation' : 'Prepare Pickup Request'}
                  </button>
                  <span className="text-xs text-[#6E5649]">
                    Opens pre-filled WhatsApp confirmation · No account required
                  </span>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
