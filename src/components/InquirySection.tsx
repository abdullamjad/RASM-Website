import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, AlertCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_CONFIG } from '../config/brand';
import { BUDGET_OPTIONS, EVENT_TYPE_OPTIONS } from '../data/rasmData';

interface InquirySectionProps {
  preselectedEventType: string;
}

interface InquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: string;
  budget: string;
  details: string;
}

type FormErrors = Partial<Record<keyof InquiryFormState, string>>;

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const InquirySection: React.FC<InquirySectionProps> = ({ preselectedEventType }) => {
  const shouldReduceMotion = useReducedMotion();
  const minDate = useMemo(() => getTodayDateString(), []);

  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    phone: '',
    email: '',
    eventType: preselectedEventType || EVENT_TYPE_OPTIONS[0],
    eventDate: '',
    location: '',
    guestCount: '',
    budget: BUDGET_OPTIONS[5],
    details: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [serverDelivered, setServerDelivered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedEventType) {
      setForm((prev) => ({ ...prev, eventType: preselectedEventType }));
    }
  }, [preselectedEventType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim() || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number (10–15 digits).';
    }

    if (form.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address, or leave this field blank.';
      }
    }

    if (!form.eventType) {
      nextErrors.eventType = 'Please select an event type.';
    }

    if (!form.eventDate) {
      nextErrors.eventDate = 'Please select your preferred event date.';
    } else if (form.eventDate < minDate) {
      nextErrors.eventDate = 'Please choose today or a future date.';
    }

    if (!form.location.trim() || form.location.trim().length < 2) {
      nextErrors.location = 'Please specify the area or venue type (e.g., Gulberg home, rooftop).';
    }

    const guests = Number(form.guestCount);
    if (!form.guestCount.trim() || Number.isNaN(guests) || guests < 2 || guests > 500) {
      nextErrors.guestCount = 'Please enter an estimated guest count between 2 and 500.';
    }

    if (!form.budget) {
      nextErrors.budget = 'Please choose an estimated budget range.';
    }

    return nextErrors;
  };

  const buildFormattedMessage = (data: InquiryFormState): string => {
    const lines = [
      `Assalam-o-Alaikum RASM Team,`,
      ``,
      `I would like to inquire about curating an event:`,
      `• Name: ${data.fullName.trim()}`,
      `• Phone / WhatsApp: ${data.phone.trim()}`,
      ...(data.email.trim() ? [`• Email: ${data.email.trim()}`] : []),
      `• Event Type: ${data.eventType}`,
      `• Preferred Date: ${data.eventDate}`,
      `• Location / Setting: ${data.location.trim()}`,
      `• Estimated Guests: ${data.guestCount.trim()}`,
      `• Estimated Budget: ${data.budget}`,
      ...(data.details.trim() ? [`• Vision & Details: ${data.details.trim()}`] : []),
    ];
    return lines.join('\n');
  };

  const handleFieldChange = (field: keyof InquiryFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setSubmissionError(null);
  };

  const handlePrepareInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
    setCopied(false);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMessage(null);
      return;
    }

    const formatted = buildFormattedMessage(form);

    // Only attempt automated delivery if a real backend endpoint is explicitly configured
    if (BRAND_CONFIG.inquiryEndpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(BRAND_CONFIG.inquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, formattedMessage: formatted }),
        });
        if (!res.ok) {
          throw new Error('Delivery failed');
        }
        setServerDelivered(true);
        setPreparedMessage(formatted);
      } catch {
        setServerDelivered(false);
        setSubmissionError(
          'Automated server delivery is unavailable right now. Your formatted inquiry is ready below to copy or send via WhatsApp.'
        );
        setPreparedMessage(formatted);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // No backend configured: do NOT display a false submission success message.
    // Present the formatted inquiry brief with copy & WhatsApp actions.
    setServerDelivered(false);
    setPreparedMessage(formatted);
  };

  const handleCopyInquiry = async () => {
    const textToCopy = preparedMessage ?? buildFormattedMessage(form);
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setSubmissionError('Clipboard access was blocked. Please select and copy the message text manually.');
    }
  };

  const configuredWhatsappNumber = BRAND_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappHref =
    configuredWhatsappNumber && preparedMessage
      ? `https://wa.me/${configuredWhatsappNumber}?text=${encodeURIComponent(preparedMessage)}`
      : null;

  const inputBaseClass =
    'mt-2 w-full border border-[#A68B5B]/30 bg-[#181510]/80 px-4 py-3 text-sm text-[#EEE3D2] placeholder-[#EEE3D2]/35 transition-colors duration-200 focus:border-[#E5CFAF] focus:bg-[#181510] focus:outline-none';

  return (
    <section id="inquire" className="bg-[#292219] py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Lead */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#A68B5B]">
              Begin The Conversation
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#EEE3D2]">
              Let&apos;s make something{' '}
              <span className="italic text-[#E5CFAF]">memorable.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.75] text-[#EEE3D2]/80">
              Tell us what you&apos;re celebrating. We&apos;ll help you bring it to life.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#A68B5B]/20 pt-8 text-sm text-[#EEE3D2]/75">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E5CFAF]">
                  Curated For Private Settings
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Serving private residences, rooftops, gardens, studios, and corporate spaces across{' '}
                  {BRAND_CONFIG.city}.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E5CFAF]">
                  How Inquiries Work
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Complete your gathering details to generate a structured inquiry brief ready for
                  WhatsApp or direct copy. Budget selections indicate planning ranges for alignment,
                  not fixed service prices.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handlePrepareInquiry}
              noValidate
              className="border border-[#A68B5B]/25 bg-[#181510]/55 p-6 sm:p-8 md:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Full Name <span className="text-[#A68B5B]">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-name' : undefined}
                    className={inputBaseClass}
                  />
                  {errors.fullName && (
                    <p id="error-name" role="alert" className="mt-1.5 text-xs text-[#F2B8A2]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Phone / WhatsApp Number <span className="text-[#A68B5B]">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g. +92 300 0000000"
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={inputBaseClass}
                  />
                  {errors.phone && (
                    <p id="error-phone" role="alert" className="mt-1.5 text-xs text-[#F2B8A2]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email (Optional) */}
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Email Address <span className="text-[#A68B5B]/75">(Optional)</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={inputBaseClass}
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 text-xs text-[#F2B8A2]">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Event Type */}
                <div>
                  <label
                    htmlFor="inquiry-event-type"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Event Type <span className="text-[#A68B5B]">*</span>
                  </label>
                  <select
                    id="inquiry-event-type"
                    value={form.eventType}
                    onChange={(e) => handleFieldChange('eventType', e.target.value)}
                    aria-invalid={Boolean(errors.eventType)}
                    className={inputBaseClass}
                  >
                    {EVENT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#181510] text-[#EEE3D2]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Event Date */}
                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Preferred Event Date <span className="text-[#A68B5B]">*</span>
                  </label>
                  <input
                    id="inquiry-date"
                    type="date"
                    required
                    min={minDate}
                    value={form.eventDate}
                    onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                    aria-invalid={Boolean(errors.eventDate)}
                    aria-describedby={errors.eventDate ? 'error-date' : undefined}
                    className={inputBaseClass}
                  />
                  {errors.eventDate && (
                    <p id="error-date" role="alert" className="mt-1.5 text-xs text-[#F2B8A2]">
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                {/* Estimated Guest Count */}
                <div>
                  <label
                    htmlFor="inquiry-guests"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Estimated Guest Count <span className="text-[#A68B5B]">*</span>
                  </label>
                  <input
                    id="inquiry-guests"
                    type="number"
                    min={2}
                    max={500}
                    required
                    placeholder="e.g. 25"
                    value={form.guestCount}
                    onChange={(e) => handleFieldChange('guestCount', e.target.value)}
                    aria-invalid={Boolean(errors.guestCount)}
                    aria-describedby={errors.guestCount ? 'error-guests' : undefined}
                    className={`${inputBaseClass} tabular-nums`}
                  />
                  {errors.guestCount && (
                    <p id="error-guests" role="alert" className="mt-1.5 text-xs text-[#F2B8A2]">
                      {errors.guestCount}
                    </p>
                  )}
                </div>

                {/* Event Location */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="inquiry-location"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Event Location & Setting <span className="text-[#A68B5B]">*</span>
                  </label>
                  <input
                    id="inquiry-location"
                    type="text"
                    required
                    placeholder="e.g. Gulberg residential garden, DHA home courtyard, office studio"
                    value={form.location}
                    onChange={(e) => handleFieldChange('location', e.target.value)}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'error-location' : undefined}
                    className={inputBaseClass}
                  />
                  {errors.location && (
                    <p id="error-location" role="alert" className="mt-1.5 text-xs text-[#F2B8A2]">
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* Estimated Budget in PKR */}
                <div className="sm:col-span-2">
                  <span className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]">
                    Estimated Budget (PKR) <span className="text-[#A68B5B]">*</span>
                  </span>
                  <p className="mt-1 text-xs text-[#EEE3D2]/60">
                    Inquiry planning category only — not advertised service pricing.
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                    {BUDGET_OPTIONS.map((tier) => {
                      const isSelected = form.budget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => handleFieldChange('budget', tier)}
                          aria-pressed={isSelected}
                          className={`border px-3.5 py-2.5 text-left text-xs transition-colors duration-200 tabular-nums cursor-pointer ${
                            isSelected
                              ? 'border-[#E5CFAF] bg-[#E5CFAF]/15 text-[#E5CFAF]'
                              : 'border-[#A68B5B]/25 bg-[#181510]/40 text-[#EEE3D2]/75 hover:border-[#A68B5B]/60 hover:text-[#EEE3D2]'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Details */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="inquiry-details"
                    className="block text-xs font-medium tracking-[0.16em] uppercase text-[#E5CFAF]"
                  >
                    Additional Details
                  </label>
                  <textarea
                    id="inquiry-details"
                    rows={4}
                    placeholder="Share your color mood, seating preference, cultural elements, or any inspiration for your space..."
                    value={form.details}
                    onChange={(e) => handleFieldChange('details', e.target.value)}
                    className={inputBaseClass}
                  />
                </div>
              </div>

              {/* Submit Action */}
              <div className="mt-8 flex flex-col gap-4 border-t border-[#A68B5B]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#E5CFAF] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#181510] transition-colors duration-200 hover:bg-[#EEE3D2] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {isSubmitting
                      ? 'Preparing...'
                      : BRAND_CONFIG.inquiryEndpoint
                        ? 'Send Inquiry'
                        : 'Prepare WhatsApp & Copy Inquiry'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <p className="text-xs text-[#A68B5B]">
                  All fields marked with * help us understand your gathering.
                </p>
              </div>

              {/* Delivery / Prepared Inquiry Output Panel */}
              {submissionError && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 border border-[#A68B5B]/45 bg-[#181510]/80 p-4 text-xs leading-relaxed text-[#EEE3D2]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E5CFAF]" aria-hidden="true" />
                  <span>{submissionError}</span>
                </div>
              )}

              {preparedMessage && (
                <div
                  aria-live="polite"
                  className="mt-6 border border-[#E5CFAF]/40 bg-[#181510] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A68B5B]/20 pb-4">
                    <div>
                      <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E5CFAF]">
                        {serverDelivered
                          ? 'Inquiry Delivered'
                          : 'Inquiry Brief Ready · Not Yet Sent'}
                      </p>
                      <p className="mt-1 text-xs text-[#EEE3D2]/75">
                        {serverDelivered
                          ? 'Your event inquiry has been received by our team.'
                          : 'No automated backend is connected yet. Copy your formatted inquiry below or send it directly once WhatsApp is configured.'}
                      </p>
                    </div>
                  </div>

                  <pre className="mt-4 max-h-60 overflow-y-auto whitespace-pre-wrap border border-[#A68B5B]/20 bg-[#292219]/40 p-4 font-sans text-xs leading-relaxed text-[#EEE3D2]/90">
                    {preparedMessage}
                  </pre>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="inline-flex items-center gap-2 border border-[#E5CFAF] bg-[#E5CFAF] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#181510] transition-colors hover:bg-[#EEE3D2] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Inquiry Message</span>
                        </>
                      )}
                    </button>

                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#E5CFAF]/50 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#E5CFAF] transition-colors hover:border-[#E5CFAF] hover:bg-[#E5CFAF]/10"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open in WhatsApp</span>
                      </a>
                    ) : (
                      <span className="text-xs text-[#A68B5B]">
                        WhatsApp direct link activates when business number is set in brand config.
                      </span>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
