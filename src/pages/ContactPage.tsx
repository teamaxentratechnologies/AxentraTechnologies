import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Mail, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { COMPANY } from '../data/company';
import { SERVICES, getServiceBySlug } from '../data/services';
import { getProductBySlug } from '../data/products';
import { useRouter } from '../lib/router';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { SpotlightCard, PREMIUM_EASE } from '../components/motion/MotionPrimitives';

interface ContactFormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  projectType: string;
  budget: string;
  timeline: string;
  description: string;
  website: string; // honeypot
}

type FormErrors = Partial<Record<keyof ContactFormState, string>>;

const PROJECT_TYPES = [
  'New product / SaaS',
  'Business website',
  'Web application',
  'Mobile app (Android / iOS)',
  'E-commerce store',
  'Inventory / billing system',
  'Redesign or upgrade',
  'Maintenance & support',
  'Other',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000 – ₹15,00,000',
  '₹15,00,000+',
];

const TIMELINE_OPTIONS = [
  'Flexible',
  'Immediate (within 2 weeks)',
  '1 – 3 months',
  '3 – 6 months',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts Indian 10-digit mobile numbers (optional +91/0 prefix) or international numbers (7–15 digits)
const PHONE_REGEX = /^(?:\+91[\s-]?)?[6-9]\d{9}$|^\+[1-9]\d{6,14}$/;

export const ContactPage: React.FC = () => {
  const { search } = useRouter();
  const prefersReduced = useReducedMotion();

  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    projectType: 'New product / SaaS',
    budget: '',
    timeline: '',
    description: '',
    website: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [mailtoUrl, setMailtoUrl] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const isSubmittingRef = useRef(false);
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  // Pre-fill form from ?product=<slug> or ?service=<slug> (supports legacy service slugs)
  useEffect(() => {
    const params = new URLSearchParams(search);
    const productSlug = params.get('product');
    const serviceSlug = params.get('service');

    if (productSlug) {
      const matchedProduct = getProductBySlug(productSlug);
      if (matchedProduct) {
        const matchedService = getServiceBySlug(matchedProduct.relatedServiceSlug);
        let mappedProjectType = 'Web application';
        if (matchedProduct.slug === 'ecommerce-management-system') {
          mappedProjectType = 'E-commerce store';
        } else if (
          matchedProduct.slug === 'inventory-management-system' ||
          matchedProduct.slug === 'retail-pos-and-billing-software' ||
          matchedProduct.slug === 'wholesale-management-system' ||
          matchedProduct.slug === 'pharmacy-management-system' ||
          matchedProduct.slug === 'supermarket-management-system' ||
          matchedProduct.slug === 'jewellery-shop-management-system' ||
          matchedProduct.slug === 'business-accounting-software'
        ) {
          mappedProjectType = 'Inventory / billing system';
        }

        setForm((prev) => ({
          ...prev,
          service: matchedService ? matchedService.title : prev.service,
          projectType: mappedProjectType,
          description: `I am interested in your ${matchedProduct.name}. Please share more information about its features, pricing, and implementation.`,
        }));
        setErrors({});
        return;
      }
    }

    if (serviceSlug) {
      const matched = getServiceBySlug(serviceSlug);
      if (matched) {
        setForm((prev) => ({ ...prev, service: matched.title }));
      }
    }
  }, [search]);

  const buildMailtoHref = (data: ContactFormState): string => {
    const subject = `Project Inquiry: ${data.service} — ${data.fullName}`;
    const lines = [
      `Full Name: ${data.fullName}`,
      data.company ? `Company / Organization: ${data.company}` : null,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      `Service Required: ${data.service}`,
      data.projectType ? `Project Type: ${data.projectType}` : null,
      data.budget ? `Estimated Budget: ${data.budget}` : null,
      data.timeline ? `Project Timeline: ${data.timeline}` : null,
      '',
      'Project Description:',
      data.description,
    ].filter((line): line is string => line !== null);

    return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const buildWhatsAppHref = (data: ContactFormState): string => {
    const lines = [
      'Hello Axentra Technologies,',
      '',
      'I am interested in your services. Here are my enquiry details:',
      '',
      `Name: ${data.fullName.trim()}`,
      `Email: ${data.email.trim()}`,
      `Phone: ${data.phone.trim() || 'Not provided'}`,
      `Business Name: ${data.company.trim() || 'Not provided'}`,
      `Service Interested In: ${data.service.trim()}`,
      ...(data.projectType.trim() ? [`Project Type: ${data.projectType.trim()}`] : []),
      ...(data.budget.trim() ? [`Estimated Budget: ${data.budget.trim()}`] : []),
      ...(data.timeline.trim() ? [`Project Timeline: ${data.timeline.trim()}`] : []),
      `Project Details: ${data.description.trim()}`,
      '',
      'I look forward to hearing from your team.',
    ];

    return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const openWhatsApp = (url: string) => {
    let isEmbedded = false;
    try {
      isEmbedded = window.self !== window.top;
    } catch {
      isEmbedded = true;
    }

    if (isEmbedded) {
      // Open in a new tab inside iframe previews so wa.me frame restrictions never block the redirect
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      return;
    }

    window.location.href = url;
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const rawPhone = form.phone.trim();
    if (rawPhone) {
      const normalized = rawPhone.replace(/[\s\-()]/g, '');
      const cleanForCheck = normalized.startsWith('0') && normalized.length === 11
        ? normalized.slice(1)
        : normalized;
      if (!PHONE_REGEX.test(cleanForCheck)) {
        next.phone = 'Enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210) or international number.';
      }
    }
    if (!form.service.trim()) {
      next.service = 'Please select the service you need.';
    }
    if (!form.description.trim() || form.description.trim().length < 20) {
      next.description = 'Please describe your project in at least 20 characters.';
    }
    return next;
  };

  const handleChange = (
    field: keyof ContactFormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleReset = () => {
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
    isSubmittingRef.current = false;
    setStatus('idle');
    setFeedbackMessage('');
    setErrors({});
    setWhatsappUrl('');
    setMailtoUrl('');
    setForm({
      fullName: '',
      company: '',
      email: '',
      phone: '',
      service: '',
      projectType: 'New product / SaaS',
      budget: '',
      timeline: '',
      description: '',
      website: '',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate submissions and multiple redirects
    if (isSubmittingRef.current || status === 'submitting') {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMessage('Please review the highlighted fields before continuing.');
      return;
    }

    // Silent honeypot protection against automated spam
    if (form.website.trim().length > 0) {
      setStatus('success');
      setFeedbackMessage('Thank you. Your enquiry has been processed.');
      return;
    }

    isSubmittingRef.current = true;
    setErrors({});
    setStatus('submitting');
    setFeedbackMessage('');

    const waHref = buildWhatsAppHref(form);
    const emailHref = buildMailtoHref(form);
    const submittedName = form.fullName.trim();

    setWhatsappUrl(waHref);
    setMailtoUrl(emailHref);

    // Trigger redirect synchronously inside the submit gesture for reliable mobile/desktop handling
    openWhatsApp(waHref);

    redirectTimerRef.current = window.setTimeout(() => {
      redirectTimerRef.current = null;
      isSubmittingRef.current = false;
      setStatus('success');
      setFeedbackMessage(
        `Thank you, ${submittedName}. Your enquiry details are ready in WhatsApp. If WhatsApp did not open automatically, use the button below.`
      );
    }, 450);
  };

  const inputBaseClass =
    'w-full rounded-xl bg-white border border-black/[0.12] px-4 py-3 text-[15px] text-[#1d1d1f] placeholder-[#86868b] focus:border-[#0071e3] focus:outline-none transition-colors';

  return (
    <>
      <PageMeta
        title="Contact & Start a Project — Axentra Technologies"
        description="Discuss your custom software, website, web or mobile app, e-commerce, inventory management, or automation project with Axentra Technologies in India."
      />

      <Section variant="white" className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <Reveal direction="fade" immediate>
            <SectionHeading
              eyebrow="Start a Project · Build smart. Scale faster."
              title="Tell us what you are building."
              subtitle="Share your requirements, budget in INR, and timeline. We will review your brief and respond with clear next steps."
              as="h1"
              wordReveal
              immediate
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Form Column */}
            <Reveal direction="left" immediate delay={0.08} className="lg:col-span-8">
              <SpotlightCard className="rounded-[28px]">
                <div className="relative z-10 rounded-[28px] bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    {status === 'success' ? (
                      <motion.div
                        key="form-success"
                        initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                        className="py-10 text-center space-y-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mx-auto">
                          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                          Opening WhatsApp
                        </h2>
                        <p className="text-[15px] leading-[1.6] text-[#6e6e73] max-w-md mx-auto">
                          {feedbackMessage}
                        </p>
                        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                          {whatsappUrl && (
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-6 py-2.5 transition-colors"
                            >
                              <MessageCircle className="w-4 h-4" aria-hidden="true" />
                              <span>Open WhatsApp</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={handleReset}
                            className="rounded-full border border-black/[0.12] hover:bg-black/[0.04] text-[#1d1d1f] text-[14px] font-medium px-6 py-2.5 transition-colors cursor-pointer"
                          >
                            Send Another Enquiry
                          </button>
                        </div>
                        {mailtoUrl && (
                          <div className="pt-1">
                            <a
                              href={mailtoUrl}
                              className="text-[13px] text-[#0066cc] hover:underline font-medium inline-flex items-center gap-1.5"
                            >
                              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Prefer email? Open prefilled draft</span>
                            </a>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form-fields"
                        initial={prefersReduced ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onSubmit={handleSubmit}
                        noValidate
                        className="space-y-6"
                      >
                        {/* Honeypot field for spam protection */}
                        <div className="hidden" aria-hidden="true">
                          <label htmlFor="contact-website">Website</label>
                          <input
                            id="contact-website"
                            name="website"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={form.website}
                            onChange={(e) => handleChange('website', e.target.value)}
                          />
                        </div>

                        <AnimatePresence>
                          {status === 'error' && feedbackMessage && (
                            <motion.div
                              key="status-error"
                              role="alert"
                              initial={prefersReduced ? false : { opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                              transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                              className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-[14px] text-rose-800 flex items-start gap-2.5"
                            >
                              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                              <div className="space-y-1">
                                <p>{feedbackMessage}</p>
                                {mailtoUrl && (
                                  <a
                                    href={mailtoUrl}
                                    className="text-[#0066cc] underline font-medium inline-block"
                                  >
                                    Or open prefilled email instead
                                  </a>
                                )}
                              </div>
                            </motion.div>
                          )}

                        </AnimatePresence>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="fullName" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Full Name <span className="text-rose-600">*</span>
                            </label>
                            <input
                              id="fullName"
                              name="fullName"
                              type="text"
                              required
                              autoComplete="name"
                              placeholder="Your name"
                              value={form.fullName}
                              onChange={(e) => handleChange('fullName', e.target.value)}
                              aria-invalid={Boolean(errors.fullName)}
                              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                              className={`${inputBaseClass} ${errors.fullName ? 'border-rose-500' : ''}`}
                            />
                            {errors.fullName && (
                              <p id="fullName-error" className="mt-1.5 text-[12px] text-rose-600">
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="company" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Company / Organization
                            </label>
                            <input
                              id="company"
                              name="company"
                              type="text"
                              autoComplete="organization"
                              placeholder="Company or startup name"
                              value={form.company}
                              onChange={(e) => handleChange('company', e.target.value)}
                              className={inputBaseClass}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="email" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Email <span className="text-rose-600">*</span>
                            </label>
                            <input
                              id="email"
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              placeholder="you@company.com"
                              value={form.email}
                              onChange={(e) => handleChange('email', e.target.value)}
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={errors.email ? 'email-error' : undefined}
                              className={`${inputBaseClass} ${errors.email ? 'border-rose-500' : ''}`}
                            />
                            {errors.email && (
                              <p id="email-error" className="mt-1.5 text-[12px] text-rose-600">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="phone" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Phone / WhatsApp <span className="text-[#6e6e73] font-normal">(Optional)</span>
                            </label>
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              autoComplete="tel"
                              inputMode="tel"
                              placeholder="+91 98765 43210"
                              value={form.phone}
                              onChange={(e) => handleChange('phone', e.target.value)}
                              aria-invalid={Boolean(errors.phone)}
                              aria-describedby={errors.phone ? 'phone-error' : undefined}
                              className={`${inputBaseClass} ${errors.phone ? 'border-rose-500' : ''}`}
                            />
                            {errors.phone && (
                              <p id="phone-error" className="mt-1.5 text-[12px] text-rose-600">
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="service" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Service Required <span className="text-rose-600">*</span>
                            </label>
                            <select
                              id="service"
                              name="service"
                              required
                              value={form.service}
                              onChange={(e) => handleChange('service', e.target.value)}
                              aria-invalid={Boolean(errors.service)}
                              aria-describedby={errors.service ? 'service-error' : undefined}
                              className={`${inputBaseClass} ${errors.service ? 'border-rose-500' : ''}`}
                            >
                              <option value="">Select a service...</option>
                              {SERVICES.map((s) => (
                                <option key={s.id} value={s.title}>
                                  {s.title}
                                </option>
                              ))}
                            </select>
                            {errors.service && (
                              <p id="service-error" className="mt-1.5 text-[12px] text-rose-600">
                                {errors.service}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="projectType" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Project Type
                            </label>
                            <select
                              id="projectType"
                              name="projectType"
                              value={form.projectType}
                              onChange={(e) => handleChange('projectType', e.target.value)}
                              className={inputBaseClass}
                            >
                              {PROJECT_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="budget" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Estimated Budget (INR ₹) <span className="text-[#6e6e73] font-normal">(Optional)</span>
                            </label>
                            <select
                              id="budget"
                              name="budget"
                              value={form.budget}
                              onChange={(e) => handleChange('budget', e.target.value)}
                              className={inputBaseClass}
                            >
                              <option value="">Select budget range...</option>
                              {BUDGET_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label htmlFor="timeline" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                              Project Timeline <span className="text-[#6e6e73] font-normal">(Optional)</span>
                            </label>
                            <select
                              id="timeline"
                              name="timeline"
                              value={form.timeline}
                              onChange={(e) => handleChange('timeline', e.target.value)}
                              className={inputBaseClass}
                            >
                              <option value="">Select timeline...</option>
                              {TIMELINE_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="description" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                            Project Description <span className="text-rose-600">*</span>
                          </label>
                          <textarea
                            id="description"
                            name="description"
                            rows={5}
                            required
                            placeholder="Describe what you want to build, key features, target users, or challenges you want to solve..."
                            value={form.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            aria-invalid={Boolean(errors.description)}
                            aria-describedby={errors.description ? 'description-error' : undefined}
                            className={`${inputBaseClass} resize-y ${errors.description ? 'border-rose-500' : ''}`}
                          />
                          {errors.description && (
                            <p id="description-error" className="mt-1.5 text-[12px] text-rose-600">
                              {errors.description}
                            </p>
                          )}
                        </div>

                        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                          <p className="text-[12px] text-[#6e6e73]">
                            Fields marked with * are required.
                          </p>
                          <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="group rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[15px] font-medium px-7 py-3 shadow-[0_2px_10px_rgba(0,113,227,0.18)] hover:shadow-[0_6px_20px_rgba(0,113,227,0.28)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                          >
                            {status === 'submitting' ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                <span>Opening WhatsApp...</span>
                              </>
                            ) : (
                              <>
                                <MessageCircle
                                  className="w-4 h-4 transition-transform duration-200 group-hover:scale-105"
                                  aria-hidden="true"
                                />
                                <span>Submit</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Direct Contact Details Column */}
            <Reveal direction="right" immediate delay={0.14} className="lg:col-span-4 space-y-6">
              <SpotlightCard className="rounded-[24px]">
                <div className="relative z-10 rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] p-7 space-y-5">
                  <h2 className="text-[18px] font-semibold text-[#1d1d1f]">
                    Direct Contact
                  </h2>
                  <p className="text-[14px] leading-[1.6] text-[#6e6e73]">
                    Prefer writing directly? Reach our team through email or connect on our official
                    social channels.
                  </p>

                  <div className="space-y-4 pt-2 border-t border-black/[0.08] text-[14px]">
                    <div>
                      <p className="text-[12px] text-[#6e6e73] mb-1">Business Email</p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="group inline-flex items-center gap-2 text-[#0066cc] hover:underline font-medium break-all"
                      >
                        <Mail
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span>{COMPANY.email}</span>
                      </a>
                    </div>

                    {COMPANY.phone && (
                      <div>
                        <p className="text-[12px] text-[#6e6e73] mb-1">Phone</p>
                        <p className="text-[#1d1d1f]">{COMPANY.phone}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-[12px] text-[#6e6e73] mb-2">Social Channels</p>
                      <div className="flex flex-col gap-2">
                        <a
                          href={COMPANY.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 text-[#1d1d1f] hover:text-[#0066cc] transition-colors"
                        >
                          <Linkedin
                            className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:scale-110"
                            aria-hidden="true"
                          />
                          <span>LinkedIn</span>
                        </a>
                        <a
                          href={COMPANY.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 text-[#1d1d1f] hover:text-[#0066cc] transition-colors"
                        >
                          <Instagram
                            className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:scale-110"
                            aria-hidden="true"
                          />
                          <span>Instagram</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
};
