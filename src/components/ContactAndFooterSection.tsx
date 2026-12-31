import { useState, useEffect, type FormEvent } from 'react';
import { Check, AlertTriangle } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';
import { trackEvent } from '../analytics';

interface ContactSectionProps {
  preselectedService: string;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const SERVICE_OPTIONS = [
  'Website Design & Development',
  'Shopify Store Design & Development',
  'SEO & Organic Growth',
  'AI Video Ads & Social Media Reels',
  'Website Speed Optimization',
  'Marvel Response System',
  'Multi-Service Digital Partnership',
];

const BUDGET_OPTIONS = [
  'Under £1,000',
  '£1,000 – £2,500',
  '£2,500 – £5,000',
  '£5,000 – £10,000',
  '£10,000+',
  'To Be Discussed',
];

export function FinalCtaAndContactSection({ preselectedService, onNavigate }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [service, setService] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[2]);
  const [details, setDetails] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{ referenceId: string; message: string } | null>(null);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (businessName.trim().length < 2) {
      setErrorMsg('Please enter your business or brand name.');
      return;
    }
    if (details.trim().length < 10) {
      setErrorMsg('Please share brief project details (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          businessName: businessName.trim(),
          websiteUrl: websiteUrl.trim(),
          service,
          budget,
          details: details.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.referenceId) {
        setErrorMsg(data.error || 'Unable to submit inquiry. Please verify your details and try again.');
        return;
      }

      setSubmittedRef({
        referenceId: data.referenceId,
        message: data.message || 'Your inquiry has been received. Expect a personal reply within one business day.',
      });
      trackEvent('generate_lead', { service, budget, reference_id: data.referenceId, lead_channel: 'contact_form' });
      setFullName('');
      setEmail('');
      setBusinessName('');
      setWebsiteUrl('');
      setDetails('');
    } catch {
      setErrorMsg('Network error while sending your inquiry. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* REFINED FINAL CTA */}
      <section className="relative overflow-hidden bg-[#171717] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/45 to-transparent"
        />
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-6xl">
            Let&apos;s Create Something Exceptional.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A7A198] sm:text-lg">
            Have an idea, a business, or a digital experience ready to evolve? Let&apos;s bring it to life.
          </p>
          <div className="mt-10">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#contact');
              }}
              className="inline-flex items-center justify-center bg-[#C6A15B] px-9 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors duration-200 min-h-[48px]"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </section>

      {/* MINIMAL PROJECT INQUIRY SECTION */}
      <section id="contact" className="bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
                START A CONVERSATION
              </p>
              <h2 className="mt-4 font-serif text-3xl font-medium text-[#F5F1E8] sm:text-4xl">
                Project Inquiry
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A7A198]">
                Share your objectives below. Every inquiry is reviewed personally with a response within one business day.
              </p>

              <div className="mt-8 border-t border-[#F5F1E8]/10 pt-6 space-y-5 text-sm">
                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A7A198]">Direct Studio Email</p>
                  <a
                    href="mailto:josephmarvel73@gmail.com"
                    className="inline-block text-[#F5F1E8] hover:text-[#C6A15B] transition-colors"
                  >
                    josephmarvel73@gmail.com
                  </a>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A7A198]">UK Direct Line</p>
                  <a
                    href="tel:+447853788307"
                    className="inline-block text-[#F5F1E8] hover:text-[#C6A15B] transition-colors tabular-nums"
                  >
                    +44 7853 788307
                  </a>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A7A198]">WhatsApp</p>
                  <a href="https://wa.me/447853788307" target="_blank" rel="noopener noreferrer" className="inline-block text-[#F5F1E8] hover:text-[#C6A15B] transition-colors">Message on WhatsApp</a>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A7A198]">LinkedIn</p>
                  <a
                    href="https://www.linkedin.com/in/joseph-marvel-642169389/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[#F5F1E8] hover:text-[#C6A15B] transition-colors"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#F5F1E8]/10 bg-[#171717] p-6 sm:p-8 lg:p-10">
                {submittedRef ? (
                  <div className="py-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A15B]/50 text-[#C6A15B]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#F5F1E8]">
                      Inquiry Received
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A7A198]">{submittedRef.message}</p>
                    <p className="mt-4 text-xs tracking-wider text-[#C6A15B] tabular-nums">
                      REFERENCE: {submittedRef.referenceId}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="mt-8 border border-[#F5F1E8]/20 px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F5F1E8] hover:border-[#C6A15B] transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {errorMsg && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 border border-red-400/40 bg-red-950/30 p-4 text-xs text-red-200"
                      >
                        <AlertTriangle className="mt-0.5 h-4 w-4 text-red-400 shrink-0" aria-hidden="true" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="fullName" className="block text-[11px] uppercase tracking-[0.16em] text-[#A7A198]">
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="mt-2 w-full border border-[#F5F1E8]/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A7A198]/45 focus:border-[#C6A15B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-[11px] uppercase tracking-[0.16em] text-[#A7A198]">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="mt-2 w-full border border-[#F5F1E8]/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A7A198]/45 focus:border-[#C6A15B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="businessName" className="block text-[11px] uppercase tracking-[0.16em] text-[#A7A198]">
                          Business Name *
                        </label>
                        <input
                          id="businessName"
                          name="businessName"
                          type="text"
                          required
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Valerian Studio"
                          className="mt-2 w-full border border-[#F5F1E8]/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A7A198]/45 focus:border-[#C6A15B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="websiteUrl" className="block text-[11px] uppercase tracking-[0.16em] text-[#A7A198]">
                          Website URL (optional)
                        </label>
                        <input
                          id="websiteUrl"
                          name="websiteUrl"
                          type="url"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          placeholder="https://example.com"
                          className="mt-2 w-full border border-[#F5F1E8]/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A7A198]/45 focus:border-[#C6A15B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="service" className="block text-[11px] uppercase tracking-[0.16em] text-[#A7A198]">
                          Service Required *
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="mt-2 w-full border border-[#F5F1E8]/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F1E8] focus:border-[#C6A15B] focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="budget" className="block text-[11px] uppercase tracking-[0.16em] text-[#A7A198]">
                          Project Budget *
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="mt-2 w-full border border-[#F5F1E8]/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F1E8] focus:border-[#C6A15B] focus:outline-none"
                        >
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="details" className="block text-[11px] uppercase tracking-[0.16em] text-[#A7A198]">
                        Project Details *
                      </label>
                      <textarea
                        id="details"
                        name="details"
                        rows={4}
                        required
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Share your vision, timeline, and goals."
                        className="mt-2 w-full border border-[#F5F1E8]/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A7A198]/45 focus:border-[#C6A15B] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto bg-[#C6A15B] px-8 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] disabled:opacity-60 transition-colors min-h-[46px]"
                    >
                      {submitting ? 'Sending...' : 'Submit Inquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

interface FooterProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function LuxuryFooter({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0B] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#home');
              }}
              className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[#F5F1E8]"
            >
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="24" height="24" stroke="#C6A15B" strokeWidth="1.25" />
                <path
                  d="M8 19V9L14 15L20 9V19"
                  stroke="#F5F1E8"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
              <span>MARVEL TECH</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A7A198]">
              Digital Experience Studio crafting bespoke websites, Shopify storefronts, strategic SEO, and refined creative content for discerning brands worldwide.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">Navigation</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A7A198]">
              {[
                { label: 'Work', hash: '#work' },
                { label: 'Services', hash: '#services' },
                { label: 'About', hash: '#about' },
                { label: 'Process', hash: '#process' },
                { label: 'Contact', hash: '#contact' },
              ].map((link) => (
                <li key={link.hash}>
                  <a
                    href={`/${link.hash}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', link.hash);
                    }}
                    className="hover:text-[#F5F1E8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {[
                { label: 'Joseph Marvel', path: '/joseph-marvel' as RoutePath },
                { label: 'Pricing', path: '/pricing' as RoutePath },
                { label: 'Insights', path: '/insights' as RoutePath },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-[#F5F1E8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">Services</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A7A198]">
              <li>
                <a
                  href="/services/website-design-development"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/website-design-development');
                  }}
                  className="hover:text-[#F5F1E8] transition-colors"
                >
                  Web Design &amp; Development
                </a>
              </li>
              <li>
                <a
                  href="/services/shopify-store-development"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/shopify-store-development');
                  }}
                  className="hover:text-[#F5F1E8] transition-colors"
                >
                  Shopify &amp; Ecommerce
                </a>
              </li>
              <li>
                <a
                  href="/services/seo-organic-growth"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/seo-organic-growth');
                  }}
                  className="hover:text-[#F5F1E8] transition-colors"
                >
                  SEO &amp; Digital Growth
                </a>
              </li>
              <li>
                <a
                  href="/services/ai-video-ads-reels"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/ai-video-ads-reels');
                  }}
                  className="hover:text-[#F5F1E8] transition-colors"
                >
                  AI Video &amp; Creative Content
                </a>
              </li>
              <li>
                <a
                  href="/services/website-speed-optimization"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/website-speed-optimization');
                  }}
                  className="hover:text-[#F5F1E8] transition-colors"
                >
                  Website Speed Optimization
                </a>
              </li>
              <li>
                <a
                  href="/services/marvel-response-system"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/marvel-response-system');
                  }}
                  className="hover:text-[#F5F1E8] transition-colors"
                >
                  Marvel Response System
                </a>
              </li>
              {[
                { label: 'SEO for Construction Companies', path: '/seo-for-construction-companies' as RoutePath },
                { label: 'SEO for Authors & Coaches', path: '/seo-for-authors-and-coaches' as RoutePath },
                { label: 'AI Video Ads for Shopify Stores', path: '/ai-video-ads-for-shopify-stores' as RoutePath },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-[#F5F1E8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">Connect</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A7A198]">
              <li>
                <a href="mailto:josephmarvel73@gmail.com" className="hover:text-[#F5F1E8] transition-colors">
                  josephmarvel73@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+447853788307" className="hover:text-[#F5F1E8] transition-colors tabular-nums">
                  +44 7853 788307
                </a>
              </li>
              <li><a href="https://wa.me/447853788307" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F1E8] transition-colors">WhatsApp</a></li>
              <li>
                <a
                  href="https://www.linkedin.com/in/joseph-marvel-642169389/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F1E8] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[#F5F1E8]/10 pt-8 text-xs text-[#A7A198] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Marvel Tech. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/joseph-marvel"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/joseph-marvel');
              }}
              className="hover:text-[#F5F1E8] transition-colors"
            >
              Joseph Marvel
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="hover:text-[#F5F1E8] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms-of-service');
              }}
              className="hover:text-[#F5F1E8] transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
