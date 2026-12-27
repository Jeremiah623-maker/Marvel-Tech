import { ArrowRight, Camera, Gift, Search, Split } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';

interface FirstLookSectionProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const STEPS = [
  {
    icon: Search,
    title: 'See it',
    text: 'We find one exact, visible contradiction on your website or Google presence — the thing a customer sees before they ever call you.',
  },
  {
    icon: Camera,
    title: 'Prove it',
    text: 'You get a real screenshot of the problem, not a generic audit score. What we claim is what the image literally shows.',
  },
  {
    icon: Gift,
    title: 'Fix one free',
    text: 'One concrete fix is given in full, yours to use today whether you work with us or not.',
  },
  {
    icon: Split,
    title: 'Choose next',
    text: 'Then you decide: the short written breakdown with the remaining fixes, or we close it there. No pressure, no vague retainer.',
  },
];

export function FirstLookSection({ onNavigate }: FirstLookSectionProps) {
  return (
    <section id="first-look" className="border-b border-[#F5F1E8]/[0.08] bg-[#0B0B0B] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-12 bg-[#C6A15B]" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#D8BC83]">
            Marvel First-Look
          </p>
        </div>
        <h2 className="mt-6 max-w-3xl font-serif text-4xl font-medium leading-tight text-[#F5F1E8] sm:text-5xl">
          We don’t pitch first. <span className="gold-shine italic">We show first.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E8E2D4]">
          Most agencies lead with a service. We lead with proof. Before we talk about
          websites, SEO, Shopify or AI video, we show you the exact problem costing
          you enquiries — and fix one part of it free.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <article key={step.title} className="premium-card border border-[#C6A15B]/25 bg-[#111111] p-6">
              <step.icon className="h-6 w-6 text-[#C6A15B]" aria-hidden="true" />
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D8BC83]">
                Step {i + 1}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#F5F1E8]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E8E2D4]">{step.text}</p>
            </article>
          ))}
        </div>

        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', '#contact');
          }}
          className="group mt-10 inline-flex min-h-[54px] items-center justify-center gap-3 bg-[#C6A15B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors duration-200 hover:bg-[#D8BC83]"
        >
          <span>Get Your Free First-Look</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
