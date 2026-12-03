import { useState, type FormEvent } from 'react';
import { Calendar, Check, Copy, Mail, Send } from 'lucide-react';
import { BOOKING_CONTACTS } from '../data/epkData';

interface BookingFormState {
  name: string;
  email: string;
  venue: string;
  date: string;
  details: string;
}

const INITIAL_FORM: BookingFormState = {
  name: '',
  email: '',
  venue: '',
  date: '',
  details: '',
};

export function BookingSection() {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [feedback, setFeedback] = useState<{
    message: string;
    status: 'idle' | 'error' | 'success';
  }>({
    message: 'Response within 24 hours',
    status: 'idle',
  });
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => {
        setCopiedEmail((prev) => (prev === email ? null : prev));
      }, 2000);
    } catch {
      // Clipboard blocked in restricted frame; keep link mailto functional
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedVenue = form.venue.trim();

    if (!trimmedName || !trimmedEmail) {
      setFeedback({
        message: 'Please enter your name and contact email.',
        status: 'error',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({
        message: 'Please provide a valid email address.',
        status: 'error',
      });
      return;
    }

    if (!trimmedVenue) {
      setFeedback({
        message: 'Please include the target venue or festival and city.',
        status: 'error',
      });
      return;
    }

    setFeedback({
      message: `Inquiry received for ${trimmedVenue} — ${BOOKING_CONTACTS.agency} will respond within 24h.`,
      status: 'success',
    });
    setForm(INITIAL_FORM);
  };

  return (
    <section id="booking" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
            Booking Inquiry
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.015em] text-on-surface text-balance">
            Lock in a date for 2026.
          </h2>
          <p className="font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty">
            For club nights, festival slots, and Substrata Audio label showcases, submit your event
            details or reach management directly.
          </p>

          <div className="bg-surface-container border border-outline-variant rounded-[12px] p-6 flex flex-col gap-4 mt-2">
            <div>
              <p className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant">
                Worldwide Representation
              </p>
              <p className="font-title text-[18px] leading-[26px] font-semibold text-on-surface mt-1">
                {BOOKING_CONTACTS.agency}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant">
                Direct Bookings
              </p>
              <div className="flex items-center justify-between gap-2 mt-1">
                <a
                  href={`mailto:${BOOKING_CONTACTS.directEmail}`}
                  className="font-mono text-[13px] leading-5 text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  {BOOKING_CONTACTS.directEmail}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(BOOKING_CONTACTS.directEmail)}
                  aria-label="Copy direct bookings email"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {copiedEmail === BOOKING_CONTACTS.directEmail ? (
                    <>
                      <Check className="w-3 h-3 text-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant">
                Press &amp; Promos
              </p>
              <div className="flex items-center justify-between gap-2 mt-1">
                <a
                  href={`mailto:${BOOKING_CONTACTS.pressEmail}`}
                  className="font-mono text-[13px] leading-5 text-on-surface hover:text-primary hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  {BOOKING_CONTACTS.pressEmail}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(BOOKING_CONTACTS.pressEmail)}
                  aria-label="Copy press email"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {copiedEmail === BOOKING_CONTACTS.pressEmail ? (
                    <>
                      <Check className="w-3 h-3 text-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-surface-container border border-outline-variant rounded-[12px] p-6 md:p-8 flex flex-col gap-6"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Promoter / Agency Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Elena Rostova — Prism Events"
                  className="w-full px-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Contact Email
                </span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    inputMode="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="bookings@prismevents.io"
                    className="w-full pl-11 pr-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Venue / Festival &amp; City
                </span>
                <input
                  type="text"
                  name="venue"
                  required
                  value={form.venue}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, venue: e.target.value }))
                  }
                  placeholder="e.g. Tresor · Berlin, DE"
                  className="w-full px-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Target Event Date
                </span>
                <div className="relative flex items-center">
                  <Calendar
                    aria-hidden="true"
                    className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full pl-11 pr-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface font-mono text-[13px] leading-5 transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                Set Details &amp; Offer
              </span>
              <textarea
                name="details"
                rows={4}
                value={form.details}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, details: e.target.value }))
                }
                placeholder="Share room capacity, lineup context, set duration, and fee structure..."
                className="w-full px-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-primary text-on-primary font-label text-[13px] font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
              >
                <span>Send Booking Inquiry</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
              <span
                role="status"
                className={`font-mono text-[11px] leading-4 ${
                  feedback.status === 'error'
                    ? 'text-error'
                    : feedback.status === 'success'
                      ? 'text-success'
                      : 'text-on-surface-variant'
                }`}
              >
                {feedback.message}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
