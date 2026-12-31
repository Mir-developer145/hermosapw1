import {useMemo, useState} from 'react';
import {
  ArrowRight,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {ALL_SERVICE_TAGS, BUSINESS} from '../data/siteData';

const TIME_WINDOWS = [
  {id: 'morning', label: 'Morning', hours: '8:00 AM – 11:00 AM', startHour: 8, endHour: 11},
  {id: 'midday', label: 'Midday', hours: '11:00 AM – 2:00 PM', startHour: 11, endHour: 14},
  {id: 'afternoon', label: 'Afternoon', hours: '2:00 PM – 5:00 PM', startHour: 14, endHour: 17},
  {id: 'flexible', label: 'Same-Day / Flexible', hours: 'First available slot', startHour: 9, endHour: 12},
] as const;

type PropertyType = 'Residential' | 'Commercial';

interface BookingForm {
  propertyType: PropertyType;
  services: string[];
  dateIso: string;
  windowId: (typeof TIME_WINDOWS)[number]['id'];
  fullName: string;
  phone: string;
  address: string;
  notes: string;
  serviceMemberDiscount: boolean;
}

interface SubmittedBooking extends BookingForm {
  reference: string;
}

function toIsoLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function padIcs(n: number): string {
  return String(n).padStart(2, '0');
}

export function BookingSection() {
  const quickDates = useMemo(() => {
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    return Array.from({length: 6}, (_, idx) => {
      const d = new Date(base);
      d.setDate(base.getDate() + idx);
      const iso = toIsoLocal(d);
      const dayLabel =
        idx === 0
          ? 'Today'
          : idx === 1
          ? 'Tomorrow'
          : d.toLocaleDateString('en-US', {weekday: 'short'});
      const dateLabel = d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
      return {iso, dayLabel, dateLabel};
    });
  }, []);

  const todayIso = quickDates[0].iso;

  const [form, setForm] = useState<BookingForm>({
    propertyType: 'Residential',
    services: ['Driveways'],
    dateIso: todayIso,
    windowId: 'morning',
    fullName: '',
    phone: '',
    address: '',
    notes: '',
    serviceMemberDiscount: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({});
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);

  const selectedWindow =
    TIME_WINDOWS.find((w) => w.id === form.windowId) ?? TIME_WINDOWS[0];

  const toggleService = (service: string) => {
    setForm((prev) => {
      const exists = prev.services.includes(service);
      const next = exists
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service];
      return {...prev, services: next};
    });
    setErrors((prev) => ({...prev, services: undefined}));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof BookingForm, string>> = {};
    if (form.services.length === 0) {
      next.services = 'Select at least one service.';
    }
    if (!form.dateIso) {
      next.dateIso = 'Choose a preferred date.';
    }
    if (!form.fullName.trim()) {
      next.fullName = 'Enter your name.';
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Enter a valid phone number.';
    }
    if (!form.address.trim()) {
      next.address = 'Enter the property address or city.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = Math.floor(1000 + Math.random() * 9000);
    setSubmitted({
      ...form,
      reference: `HPW-${code}`,
    });
  };

  const buildMessageBody = (data: SubmittedBooking) => {
    const win = TIME_WINDOWS.find((w) => w.id === data.windowId) ?? TIME_WINDOWS[0];
    return [
      `Booking Request (${data.reference})`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Property Type: ${data.propertyType}`,
      `Services: ${data.services.join(', ')}`,
      `Preferred Date: ${formatReadableDate(data.dateIso)}`,
      `Arrival Window: ${win.label} (${win.hours})`,
      `Address / Area: ${data.address}`,
      data.serviceMemberDiscount ? 'Discount: Military / Police / Service Member' : '',
      data.notes ? `Notes: ${data.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const downloadCalendarInvite = (data: SubmittedBooking) => {
    const win = TIME_WINDOWS.find((w) => w.id === data.windowId) ?? TIME_WINDOWS[0];
    const [y, m, d] = data.dateIso.split('-').map(Number);
    const start = `${y}${padIcs(m)}${padIcs(d)}T${padIcs(win.startHour)}0000`;
    const end = `${y}${padIcs(m)}${padIcs(d)}T${padIcs(win.endHour)}0000`;
    const desc = `Requested services: ${data.services.join(', ')}. Address: ${data.address}. Call/text ${BUSINESS.phoneDisplay} to confirm.`;

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hermosa Pressure Washing LLC//Booking//EN',
      'BEGIN:VEVENT',
      `UID:${data.reference}@hermosapw.com`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:Hermosa Pressure Washing — ${data.services[0]}`,
      `DESCRIPTION:${desc.replace(/\n/g, '\\n')}`,
      `LOCATION:${data.address}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hermosa-booking-${data.dateIso}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="booking" className="bg-paper py-12 sm:py-16 lg:py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left column: Dark Midnight Navy live booking summary matching logo palette */}
          <div className="lg:col-span-4 rounded-[24px] sm:rounded-[28px] bg-abyss-900 text-white p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-mist-strong mb-2.5">
                Online booking
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.08] text-balance">
                Pick your date.
                <span className="block text-mist-strong mt-0.5">
                  Lock in a wash.
                </span>
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Choose the surfaces, day, and arrival window that fit your schedule. We will send the details straight to {BUSINESS.owner} to confirm.
              </p>

              {/* Live summary block */}
              <div className="mt-7 pt-6 border-t border-white/15 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-slate-400 shrink-0">Property</span>
                  <span className="font-medium text-white text-right">
                    {form.propertyType}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-slate-400 shrink-0">Services</span>
                  <span className="font-medium text-white text-right">
                    {form.services.length > 0 ? form.services.join(', ') : 'None selected'}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-slate-400 shrink-0">Date</span>
                  <span className="font-medium text-white text-right tabular-nums">
                    {formatReadableDate(form.dateIso)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-slate-400 shrink-0">Window</span>
                  <span className="font-medium text-white text-right">
                    {selectedWindow.label}
                  </span>
                </div>
                {form.serviceMemberDiscount && (
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400 shrink-0">Discount</span>
                    <span className="font-medium text-mist-strong text-right">
                      Service member noted
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-abyss-800 p-5">
              <p className="text-xs font-medium text-mist-strong">
                Need same-day service?
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-1 inline-flex items-center gap-2 font-display text-xl font-semibold text-white hover:text-mist-strong transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-mist-strong shrink-0" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-1.5 text-xs text-slate-300 leading-snug">
                {BUSINESS.promoLine}
              </p>
            </div>
          </div>

          {/* Right column: Clean white rounded interactive booking form */}
          <div className="lg:col-span-8 rounded-[24px] sm:rounded-[28px] bg-white p-6 sm:p-9 lg:p-11 border border-ink/6 shadow-[0_1px_3px_rgba(10,20,56,0.05)]">
            {submitted ? (
              <div className="h-full flex flex-col justify-center">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-7 h-7 text-brand-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-brand-700 tabular-nums">
                      Request {submitted.reference}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-ink">
                      Your booking request is ready to confirm
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      Send this pre-filled booking summary to {BUSINESS.owner} by text or email to lock in your arrival window, and save a reminder to your calendar.
                    </p>
                  </div>
                </div>

                <dl className="mt-7 p-5 rounded-2xl bg-paper grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border border-ink/5">
                  <div>
                    <dt className="text-ink-muted">Date</dt>
                    <dd className="font-semibold text-ink mt-0.5 tabular-nums">
                      {formatReadableDate(submitted.dateIso)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Arrival window</dt>
                    <dd className="font-semibold text-ink mt-0.5">
                      {(TIME_WINDOWS.find((w) => w.id === submitted.windowId) ?? TIME_WINDOWS[0]).hours}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Services ({submitted.propertyType})</dt>
                    <dd className="font-semibold text-ink mt-0.5">
                      {submitted.services.join(', ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Location</dt>
                    <dd className="font-semibold text-ink mt-0.5">
                      {submitted.address}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <a
                    href={`${BUSINESS.smsHref}?body=${encodeURIComponent(
                      buildMessageBody(submitted)
                    )}`}
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    Text booking to {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
                      `Booking Request ${submitted.reference} — ${formatReadableDate(
                        submitted.dateIso
                      )}`
                    )}&body=${encodeURIComponent(buildMessageBody(submitted))}`}
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold text-ink bg-mist hover:bg-brand-100 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4 text-brand-700" aria-hidden="true" />
                    Send by email
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadCalendarInvite(submitted)}
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold text-ink bg-stone-soft hover:bg-ink/10 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
                  >
                    <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                    Add to calendar
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-5 self-start text-sm font-medium text-ink-muted underline underline-offset-4 hover:text-ink cursor-pointer"
                >
                  Change date or details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Step 1: Property type & surfaces */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
                    <p className="font-display text-lg font-semibold text-ink">
                      1. Choose property &amp; surfaces
                    </p>
                    <div
                      role="group"
                      aria-label="Property type"
                      className="inline-flex p-1 bg-stone-soft rounded-full self-start sm:self-auto gap-1"
                    >
                      {(['Residential', 'Commercial'] as const).map((type) => {
                        const active = form.propertyType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm((prev) => ({...prev, propertyType: type}))}
                            aria-pressed={active}
                            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 ${
                              active
                                ? 'bg-white text-ink shadow-xs'
                                : 'text-ink-muted hover:text-ink'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ALL_SERVICE_TAGS.map((service) => {
                      const active = form.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={active}
                          className={`h-10 sm:h-11 px-3 text-xs sm:text-sm font-medium rounded-xl border text-left transition-colors truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 ${
                            active
                              ? 'bg-mist border-brand-700 text-brand-900'
                              : 'bg-input-bg border-transparent text-ink-muted hover:text-ink hover:bg-stone-soft'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.services}</p>
                  )}
                </div>

                {/* Step 2: Date & Arrival Window */}
                <div className="pt-6 border-t border-ink/8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
                    <p className="font-display text-lg font-semibold text-ink inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-brand-700" aria-hidden="true" />
                      2. Select preferred date &amp; window
                    </p>
                    <label className="text-xs text-ink-muted inline-flex items-center gap-2">
                      <span>Other date:</span>
                      <input
                        type="date"
                        min={todayIso}
                        value={form.dateIso}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, dateIso: e.target.value}));
                          setErrors((prev) => ({...prev, dateIso: undefined}));
                        }}
                        className="h-8 px-2.5 text-xs text-ink bg-input-bg rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-700"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-4">
                    {quickDates.map((slot) => {
                      const active = form.dateIso === slot.iso;
                      return (
                        <button
                          key={slot.iso}
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({...prev, dateIso: slot.iso}));
                            setErrors((prev) => ({...prev, dateIso: undefined}));
                          }}
                          aria-pressed={active}
                          className={`py-2.5 px-2 rounded-xl border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 ${
                            active
                              ? 'bg-abyss-900 border-abyss-900 text-white'
                              : 'bg-input-bg border-transparent text-ink hover:bg-stone-soft'
                          }`}
                        >
                          <span className="block text-[11px] font-medium opacity-80">
                            {slot.dayLabel}
                          </span>
                          <span className="block text-xs sm:text-sm font-semibold tabular-nums mt-0.5">
                            {slot.dateLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.dateIso && (
                    <p className="mb-3 text-xs text-red-700">{errors.dateIso}</p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {TIME_WINDOWS.map((slot) => {
                      const active = form.windowId === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setForm((prev) => ({...prev, windowId: slot.id}))}
                          aria-pressed={active}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 ${
                            active
                              ? 'bg-mist border-brand-700 text-ink'
                              : 'bg-input-bg border-transparent text-ink-muted hover:text-ink hover:bg-stone-soft'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-semibold text-ink">
                              {slot.label}
                            </span>
                            <span className="block text-xs text-ink-muted tabular-nums">
                              {slot.hours}
                            </span>
                          </div>
                          <Clock
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-brand-700' : 'text-ink-muted/60'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Contact details */}
                <div className="pt-6 border-t border-ink/8 space-y-4">
                  <p className="font-display text-lg font-semibold text-ink">
                    3. Where should we wash?
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Full name <span className="text-brand-700">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, fullName: e.target.value}));
                          setErrors((prev) => ({...prev, fullName: undefined}));
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full h-11 sm:h-12 px-4 text-sm text-ink bg-input-bg rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-700 ${
                          errors.fullName ? 'border-red-600' : 'border-transparent'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Phone number <span className="text-brand-700">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, phone: e.target.value}));
                          setErrors((prev) => ({...prev, phone: undefined}));
                        }}
                        placeholder="239-555-0142"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full h-11 sm:h-12 px-4 text-sm text-ink bg-input-bg rounded-xl border tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-700 ${
                          errors.phone ? 'border-red-600' : 'border-transparent'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Property street address &amp; city <span className="text-brand-700">*</span>
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, address: e.target.value}));
                        setErrors((prev) => ({...prev, address: undefined}));
                      }}
                      placeholder="Fort Myers, FL 33909"
                      aria-invalid={Boolean(errors.address)}
                      className={`w-full h-11 sm:h-12 px-4 text-sm text-ink bg-input-bg rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-700 ${
                        errors.address ? 'border-red-600' : 'border-transparent'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Gate code, access notes, or details{' '}
                      <span className="font-normal text-ink-muted">(optional)</span>
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm((prev) => ({...prev, notes: e.target.value}))}
                      placeholder="Driveway size, stains, pets, or preferred contact method..."
                      className="w-full px-4 py-2.5 text-sm text-ink bg-input-bg rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-brand-700 resize-y"
                    />
                  </div>

                  <label className="flex items-start sm:items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.serviceMemberDiscount}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          serviceMemberDiscount: e.target.checked,
                        }))
                      }
                      className="mt-0.5 sm:mt-0 w-4 h-4 accent-brand-700 rounded shrink-0"
                    />
                    <span className="text-sm text-ink-muted">
                      Apply military, police, or service member discount
                    </span>
                  </label>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2"
                  >
                    Confirm booking request
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
