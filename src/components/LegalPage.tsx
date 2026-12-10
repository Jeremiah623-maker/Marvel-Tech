import { ArrowLeft } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function LegalPage({ type, onNavigate }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <main className="bg-[#0B0B0B] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate('/', '#home')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A7A198] hover:text-[#F5F1E8] transition-colors min-h-[40px]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <h1 className="mt-8 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#C6A15B]">
          Last Updated: 2026 · MARVEL TECH
        </p>

        <div className="mt-12 space-y-10 border-t border-[#F5F1E8]/10 pt-10 text-sm sm:text-base leading-relaxed text-[#A7A198]">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                  1. Information Collected
                </h2>
                <p className="mt-3">
                  When you submit a project inquiry on our website, Marvel Tech collects only the details you intentionally share: your full name, email address, business name, optional website URL, selected service, budget range, and project notes.
                </p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                  2. Purpose &amp; Confidentiality
                </h2>
                <p className="mt-3">
                  Inquiry details are used exclusively to evaluate your project goals and reply regarding potential or active engagements. We do not sell, rent, or trade client data.
                </p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                  3. Contact &amp; Data Requests
                </h2>
                <p className="mt-3">
                  To review, update, or remove your submitted inquiry information, write to{' '}
                  <a href="mailto:josephmarvel73@gmail.com" className="text-[#C6A15B] hover:underline">
                    josephmarvel73@gmail.com
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                  1. Scope &amp; Agreements
                </h2>
                <p className="mt-3">
                  Every Marvel Tech engagement is governed by a clearly agreed scope, milestone schedule, and pricing summary approved before work begins.
                </p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                  2. Revisions &amp; Handover
                </h2>
                <p className="mt-3">
                  Defined review rounds and final deliverables are documented within each proposal to maintain clear expectations from discovery through final handover.
                </p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                  3. Transparent Expectations
                </h2>
                <p className="mt-3">
                  Marvel Tech delivers disciplined web engineering, ecommerce setup, SEO best practices, and creative production. Because search engine algorithms and market behavior sit outside any agency&apos;s control, specific ranking or revenue guarantees are never implied.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
