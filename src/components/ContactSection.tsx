import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/brandData';
import {
  EnquiryPayload,
  EnquiryRecord,
  EnquiryValidationErrors,
  submitEnquiry,
  validateEnquiry,
} from '../services/enquiryService';
import { EditorialPillButton, FourPointStar } from './EditorialPrimitives';

const PROJECT_TYPES = [
  'Personal Brand Strategy',
  'Blog & Content Creation',
  'Reels & Short-Form Video',
  'Complete Brand Experience',
  'Brand Collaboration',
] as const;

const BUDGET_RANGES = [
  '$1,500 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Custom Partnership',
] as const;

interface ContactSectionProps {
  preselectedProjectType: string;
  preselectedNote: string;
}

export function ContactSection({
  preselectedProjectType,
  preselectedNote,
}: ContactSectionProps) {
  const [form, setForm] = useState<EnquiryPayload>({
    fullName: '',
    email: '',
    businessName: '',
    projectType: preselectedProjectType || PROJECT_TYPES[0],
    budget: BUDGET_RANGES[1],
    details: preselectedNote || '',
  });

  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryRecord | null>(null);

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({
        ...prev,
        projectType: preselectedProjectType,
      }));
      setSubmittedRecord(null);
    }
  }, [preselectedProjectType]);

  useEffect(() => {
    if (preselectedNote) {
      setForm((prev) => ({
        ...prev,
        details: preselectedNote,
      }));
      setSubmittedRecord(null);
    }
  }, [preselectedNote]);

  const handleChange = (
    field: keyof EnquiryPayload,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const record = await submitEnquiry(form);
      setSubmittedRecord(record);
      setForm({
        fullName: '',
        email: '',
        businessName: '',
        projectType: PROJECT_TYPES[0],
        budget: BUDGET_RANGES[1],
        details: '',
      });
    } catch {
      setSubmitError(
        'We could not transmit your enquiry right now. Please try again or write directly to studio@alinamoreau.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#493B35] py-20 text-[#FFFDFC] sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(243,210,210,0.14),transparent_52%),radial-gradient(circle_at_bottom_right,rgba(48,39,34,0.65),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Dramatic Editorial Invitation & Studio Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#F3D2D2] uppercase">
                <FourPointStar size={10} />
                <span>Inquiries &amp; Bookings</span>
              </div>

              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] font-medium tracking-tight text-[#FFFDFC]"
              >
                Your next{' '}
                <span className="font-script text-[clamp(3.1rem,5.2vw,4.6rem)] font-normal text-[#FCE9E8]">
                  chapter
                </span>{' '}
                starts here.
              </h2>

              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-[#FCE9E8]/90 sm:text-base">
                Have an idea, a project or a brand that deserves something special? Let&apos;s
                bring it to life.
              </p>
            </div>

            <div className="mt-10 space-y-6 border-t border-[#FFFDFC]/20 pt-8">
              <div className="flex items-start gap-3.5">
                <Mail size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-[#F3D2D2]" />
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#F3D2D2] uppercase">
                    Direct Studio Email
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="mt-1 inline-block break-all sm:break-normal text-base font-medium text-[#FFFDFC] underline underline-offset-4 hover:text-[#FCE9E8]"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-[#F3D2D2]" />
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#F3D2D2] uppercase">
                    Studio Availability
                  </p>
                  <p className="mt-1 text-sm text-[#FCE9E8]">{STUDIO_CONTACT.location}</p>
                  <p className="mt-0.5 text-xs text-[#FCE9E8]/75">
                    {STUDIO_CONTACT.responseNote}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#FFFDFC]/15 pt-6">
                <p className="text-[11px] tracking-[0.16em] text-[#F3D2D2] uppercase">
                  Social Channels
                </p>
                <div className="mt-3 flex flex-wrap gap-6">
                  {STUDIO_CONTACT.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="nav-link-editorial text-sm font-medium text-[#FFFDFC] hover:text-[#F3D2D2]"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Luxury Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] sm:rounded-[30px] border border-[#FFFDFC]/20 bg-[#FFFDFC] p-5 text-[#302722] shadow-2xl sm:p-10">
              {submittedRecord ? (
                <div role="status" aria-live="polite" className="py-6">
                  <div className="flex items-center gap-3 text-[#493B35]">
                    <CheckCircle2 size={24} strokeWidth={1.7} />
                    <span className="text-xs font-medium tracking-[0.18em] uppercase">
                      Enquiry Received · {submittedRecord.id}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#302722]">
                    Thank you, {submittedRecord.fullName}.
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.75] text-[#493B35]">
                    Your project brief for{' '}
                    <span className="font-medium text-[#302722]">
                      {submittedRecord.projectType}
                    </span>{' '}
                    has been recorded. Alina&apos;s studio will review your notes and reply to{' '}
                    <span className="font-medium text-[#302722]">{submittedRecord.email}</span>{' '}
                    within 24–48 business hours.
                  </p>

                  <div className="mt-8 border-t border-[#493B35]/15 pt-6">
                    <EditorialPillButton
                      variant="outline"
                      onClick={() => setSubmittedRecord(null)}
                    >
                      Send Another Enquiry
                    </EditorialPillButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#493B35]/14 pb-4">
                    <h3 className="font-display text-xl font-medium text-[#302722]">
                      Project &amp; Collaboration Brief
                    </h3>
                    <FourPointStar size={12} className="text-[#7B695E]" />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-2xl border border-[#8E3535]/35 bg-[#FCE9E8] p-4 text-sm text-[#6D2222]"
                    >
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#493B35] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Clara Beaumont"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                        className="mt-2 w-full rounded-xl border border-[#493B35]/25 bg-[#FCE9E8]/35 px-4 py-3 text-sm text-[#302722] placeholder:text-[#7B695E]/70 focus:border-[#493B35] focus:bg-[#FFFDFC] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p
                          id="error-full-name"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2A2A]"
                        >
                          <AlertCircle size={13} className="shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#493B35] uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="clara@atelierbeaumont.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className="mt-2 w-full rounded-xl border border-[#493B35]/25 bg-[#FCE9E8]/35 px-4 py-3 text-sm text-[#302722] placeholder:text-[#7B695E]/70 focus:border-[#493B35] focus:bg-[#FFFDFC] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2A2A]"
                        >
                          <AlertCircle size={13} className="shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-business"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#493B35] uppercase"
                      >
                        Business or Brand Name
                      </label>
                      <input
                        id="enquiry-business"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => handleChange('businessName', e.target.value)}
                        placeholder="Maison Beaumont"
                        className="mt-2 w-full rounded-xl border border-[#493B35]/25 bg-[#FCE9E8]/35 px-4 py-3 text-sm text-[#302722] placeholder:text-[#7B695E]/70 focus:border-[#493B35] focus:bg-[#FFFDFC] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-project-type"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#493B35] uppercase"
                      >
                        Project Type *
                      </label>
                      <select
                        id="enquiry-project-type"
                        value={form.projectType}
                        onChange={(e) => handleChange('projectType', e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#493B35]/25 bg-[#FCE9E8]/35 px-4 py-3 text-sm text-[#302722] focus:border-[#493B35] focus:bg-[#FFFDFC] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="block text-[11px] font-medium tracking-[0.16em] text-[#493B35] uppercase"
                    >
                      Approximate Budget
                    </label>
                    <select
                      id="enquiry-budget"
                      value={form.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#493B35]/25 bg-[#FCE9E8]/35 px-4 py-3 text-sm text-[#302722] focus:border-[#493B35] focus:bg-[#FFFDFC] focus:outline-none"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-details"
                      className="block text-[11px] font-medium tracking-[0.16em] text-[#493B35] uppercase"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="enquiry-details"
                      rows={4}
                      required
                      value={form.details}
                      onChange={(e) => handleChange('details', e.target.value)}
                      placeholder="Tell me about your brand vision, launch timeline, and what you would love to create together..."
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={errors.details ? 'error-details' : undefined}
                      className="mt-2 w-full resize-y rounded-xl border border-[#493B35]/25 bg-[#FCE9E8]/35 px-4 py-3 text-sm leading-relaxed text-[#302722] placeholder:text-[#7B695E]/70 focus:border-[#493B35] focus:bg-[#FFFDFC] focus:outline-none"
                    />
                    {errors.details && (
                      <p
                        id="error-details"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2A2A]"
                      >
                        <AlertCircle size={13} className="shrink-0" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#7B695E]">
                      All enquiries are treated with discretion.
                    </span>
                    <EditorialPillButton
                      type="submit"
                      variant="solid"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending Enquiry...' : 'Send Your Enquiry'}
                    </EditorialPillButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
