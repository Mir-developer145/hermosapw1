import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {ALL_SERVICE_TAGS, BUSINESS} from '../data/siteData';

interface ContactSectionProps {
  preselectedService: string | null;
  onClearPreselected: () => void;
}

interface QuoteFormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  zipCode: string;
  notes: string;
  serviceMemberDiscount: boolean;
}

const INITIAL_FORM: QuoteFormState = {
  fullName: '',
  email: '',
  phone: '',
  service: 'Driveways',
  zipCode: '',
  notes: '',
  serviceMemberDiscount: false,
};

export function ContactSection({
  preselectedService,
  onClearPreselected,
}: ContactSectionProps) {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [submitted, setSubmitted] = useState<QuoteFormState | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    const matched = ALL_SERVICE_TAGS.find((tag) =>
      tag.toLowerCase().includes(preselectedService.toLowerCase().split(' ')[0])
    );
    if (matched) {
      setForm((prev) => ({...prev, service: matched}));
    }
    setSubmitted(null);
    onClearPreselected();
  }, [preselectedService, onClearPreselected]);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.service) {
      nextErrors.service = 'Please choose a service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({...form});
  };

  const buildMailtoHref = (data: QuoteFormState) => {
    const subject = `Free Quote Request — ${data.service} (${data.fullName})`;
    const bodyLines = [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      data.zipCode ? `Property ZIP / Area: ${data.zipCode}` : '',
      data.serviceMemberDiscount ? 'Discount: Military / Police / Service Member' : '',
      data.notes ? `\nProject details:\n${data.notes}` : '',
    ].filter(Boolean);
    return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const buildSmsHref = (data: QuoteFormState) => {
    const text = `Hi Stephen, this is ${data.fullName}. I'd like a free quote for ${data.service}${
      data.zipCode ? ` in ${data.zipCode}` : ''
    }${data.notes ? `. Details: ${data.notes}` : '.'}`;
    return `${BUSINESS.smsHref}?body=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="bg-paper py-10 sm:py-14 lg:py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Rinsevo rounded white split quote card */}
        <div className="rounded-[24px] sm:rounded-[28px] bg-white p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch shadow-[0_1px_3px_rgba(10,20,56,0.05)] border border-ink/5">
          {/* Left column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 sm:gap-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-brand-700 mb-3">
                Free quote
              </p>
              <h2 className="font-display text-[2.25rem] sm:text-5xl font-semibold tracking-tight leading-[1.06] text-balance">
                <span className="text-ink block">Tell us the surface.</span>
                <span className="text-brand-700 block">Get your quote.</span>
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-ink-muted leading-relaxed max-w-sm">
                {BUSINESS.promoLine} Licensed, insured, and owner-operated in {BUSINESS.serviceArea}.
              </p>
            </div>

            <div className="rounded-[20px] bg-stone-soft p-5 sm:p-6">
              <p className="text-xs font-medium text-ink-muted">
                Rather call or text?
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="font-display text-xl sm:text-2xl font-semibold text-ink hover:text-brand-700 transition-colors tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium text-ink bg-white hover:bg-mist rounded-full transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand-700" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-ink/10 flex items-center justify-between gap-3">
                <a
                  href={BUSINESS.emailHref}
                  className="text-xs sm:text-sm font-medium text-ink hover:text-brand-700 transition-colors break-all"
                >
                  {BUSINESS.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium text-ink bg-white hover:bg-mist rounded-full transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand-700" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 text-xs text-ink-muted">
                {BUSINESS.cityZip}
                <span aria-hidden="true" className="mx-2 text-ink/20">·</span>
                {BUSINESS.serviceArea}
              </p>
            </div>
          </div>

          {/* Right column: Soft borderless form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {submitted ? (
              <div className="rounded-[22px] bg-paper p-5 sm:p-8 border border-ink/5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-brand-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      Quote request ready to send
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      Thank you, {submitted.fullName}. Send your summary directly to {BUSINESS.owner} by email or text message below.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 pt-5 border-t border-ink/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-ink-muted">Service</dt>
                    <dd className="font-semibold text-ink mt-0.5">{submitted.service}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Phone</dt>
                    <dd className="font-semibold text-ink mt-0.5 tabular-nums">{submitted.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Email</dt>
                    <dd className="font-semibold text-ink mt-0.5 break-all">{submitted.email}</dd>
                  </div>
                  {submitted.zipCode && (
                    <div>
                      <dt className="text-ink-muted">ZIP / Area</dt>
                      <dd className="font-semibold text-ink mt-0.5 tabular-nums">{submitted.zipCode}</dd>
                    </div>
                  )}
                  {submitted.serviceMemberDiscount && (
                    <div className="sm:col-span-2">
                      <dt className="text-ink-muted">Discount</dt>
                      <dd className="font-semibold text-brand-700 mt-0.5">
                        Military / police / service member discount noted
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send by email
                  </a>
                  <a
                    href={buildSmsHref(submitted)}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-ink bg-mist hover:bg-brand-100 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4 text-brand-700" aria-hidden="true" />
                    Text {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-ink bg-stone-soft hover:bg-ink/10 rounded-full transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call now
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-5 text-sm font-medium text-ink-muted underline underline-offset-4 hover:text-ink cursor-pointer"
                >
                  Edit quote details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Your name <span className="text-brand-700">*</span>
                    </label>
                    <input
                      id="quote-name"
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
                      htmlFor="quote-email"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Email <span className="text-brand-700">*</span>
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, email: e.target.value}));
                        setErrors((prev) => ({...prev, email: undefined}));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full h-11 sm:h-12 px-4 text-sm text-ink bg-input-bg rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-700 ${
                        errors.email ? 'border-red-600' : 'border-transparent'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Phone <span className="text-brand-700">*</span>
                    </label>
                    <input
                      id="quote-phone"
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

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Service <span className="text-brand-700">*</span>
                    </label>
                    <select
                      id="quote-service"
                      value={form.service}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, service: e.target.value}));
                        setErrors((prev) => ({...prev, service: undefined}));
                      }}
                      className="w-full h-11 sm:h-12 px-4 text-sm text-ink bg-input-bg rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-brand-700"
                    >
                      {ALL_SERVICE_TAGS.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                      <option value="Multiple Surfaces">Multiple Surfaces</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-zip"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Property ZIP code or city
                  </label>
                  <input
                    id="quote-zip"
                    type="text"
                    value={form.zipCode}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, zipCode: e.target.value}))
                    }
                    placeholder="33909"
                    className="w-full h-11 sm:h-12 px-4 text-sm text-ink bg-input-bg rounded-xl border border-transparent tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Project details{' '}
                    <span className="font-normal text-ink-muted">(optional)</span>
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, notes: e.target.value}))
                    }
                    placeholder="What needs washing, and roughly how big?"
                    className="w-full px-4 py-3 text-sm text-ink bg-input-bg rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-brand-700 resize-y"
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
                    Ask about military, police, or service member discount
                  </span>
                </label>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2"
                  >
                    Request my quote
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
