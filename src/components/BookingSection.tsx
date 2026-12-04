import { useState, type FormEvent } from 'react';
import { Calendar, Check, Clock, Copy, Loader2, Mail, Phone, Send } from 'lucide-react';
import { BOOKING_CONTACTS } from '../data/epkData';

const BOOKING_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwXpLXzviR5554ZmJpTXkFB6ngRD1br5r7MGCUTZXydOEl5hZLrxGR57HHjNih8SaiF/exec';

interface BookingFormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  venue: string;
  notes: string;
}

const INITIAL_FORM: BookingFormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  venue: '',
  notes: '',
};

export function BookingSection() {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    message: string;
    status: 'idle' | 'loading' | 'error' | 'success';
  }>({
    message: 'Respon dalam 24 jam',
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedVenue = form.venue.trim();
    const trimmedNotes = form.notes.trim();

    if (!trimmedName || !trimmedEmail) {
      setFeedback({
        message: 'Mohon masukkan nama dan email kontak Anda.',
        status: 'error',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({
        message: 'Mohon masukkan alamat email yang valid.',
        status: 'error',
      });
      return;
    }

    if (!trimmedPhone) {
      setFeedback({
        message: 'Mohon masukkan nomor WhatsApp / HP Anda.',
        status: 'error',
      });
      return;
    }

    if (!trimmedVenue) {
      setFeedback({
        message: 'Mohon sertakan nama venue atau festival beserta kotanya.',
        status: 'error',
      });
      return;
    }

    if (!form.date) {
      setFeedback({
        message: 'Mohon pilih target tanggal acara untuk penjadwalan.',
        status: 'error',
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback({
      message: 'Mengirim permintaan booking...',
      status: 'loading',
    });

    try {
      await fetch(BOOKING_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          date: form.date,
          time: form.time,
          venue: trimmedVenue,
          notes: trimmedNotes,
        }),
      });

      setFeedback({
        message: `Permintaan booking untuk ${trimmedVenue} berhasil dikirim — ${BOOKING_CONTACTS.agency} akan merespons dalam 24 jam.`,
        status: 'success',
      });
      setForm(INITIAL_FORM);
    } catch {
      setFeedback({
        message: 'Gagal mengirim permintaan booking. Silakan periksa koneksi Anda dan coba lagi.',
        status: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
            Permintaan Booking
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.015em] text-on-surface text-balance">
            Amankan tanggal untuk 2026.
          </h2>
          <p className="font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty">
            Untuk acara klub, slot festival, maupun showcase label Substrata Audio, kirimkan detail
            acara Anda atau hubungi manajemen secara langsung.
          </p>

          <div className="bg-surface-container border border-outline-variant rounded-[12px] p-6 flex flex-col gap-4 mt-2">
            <div>
              <p className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant">
                Representasi Global
              </p>
              <p className="font-title text-[18px] leading-[26px] font-semibold text-on-surface mt-1">
                {BOOKING_CONTACTS.agency}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant">
                Booking Langsung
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
                  aria-label="Salin email booking langsung"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {copiedEmail === BOOKING_CONTACTS.directEmail ? (
                    <>
                      <Check className="w-3 h-3 text-success" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant">
                Pers &amp; Promo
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
                  aria-label="Salin email pers"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {copiedEmail === BOOKING_CONTACTS.pressEmail ? (
                    <>
                      <Check className="w-3 h-3 text-success" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Salin</span>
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
                  Nama Promotor / Agensi
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Raka Pratama — Prism Events"
                  className="w-full px-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Email Kontak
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
                  Nomor WhatsApp / HP
                </span>
                <div className="relative flex items-center">
                  <Phone
                    aria-hidden="true"
                    className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="0812-3456-7890"
                    className="w-full pl-11 pr-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Venue / Festival &amp; Kota
                </span>
                <input
                  type="text"
                  name="venue"
                  required
                  value={form.venue}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, venue: e.target.value }))
                  }
                  placeholder="cth. Tresor · Berlin, DE"
                  className="w-full px-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Target Tanggal Acara
                </span>
                <div className="relative flex items-center">
                  <Calendar
                    aria-hidden="true"
                    className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="date"
                    name="date"
                    required
                    value={form.date}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full pl-11 pr-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface font-mono text-[13px] leading-5 transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                  Target Waktu / Jam Set
                </span>
                <div className="relative flex items-center">
                  <Clock
                    aria-hidden="true"
                    className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, time: e.target.value }))
                    }
                    className="w-full pl-11 pr-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface font-mono text-[13px] leading-5 transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-on-surface">
                Catatan &amp; Detail Set
              </span>
              <textarea
                name="notes"
                rows={4}
                value={form.notes}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Bagikan kapasitas ruangan, susunan lineup, durasi set, dan struktur fee..."
                className="w-full px-4 py-3 rounded-[6px] bg-surface-container-low border border-outline-variant text-on-surface placeholder-outline font-body text-[14px] leading-[22px] transition-colors duration-150 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-primary text-on-primary font-label text-[13px] font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Mengirim...</span>
                  </>
                ) : (
                  <>
                    <span>Kirim Permintaan Booking</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
              <span
                role="status"
                aria-live="polite"
                className={`font-mono text-[11px] leading-4 ${
                  feedback.status === 'error'
                    ? 'text-error'
                    : feedback.status === 'success'
                      ? 'text-success'
                      : feedback.status === 'loading'
                        ? 'text-primary'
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
