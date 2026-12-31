import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';

export interface FaqItem {
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: 'How does pricing work?',
    answer:
      'Every engagement is quoted individually after we understand your goals, current website, and the scope involved. We start with a free written breakdown of what we would change first, then provide a clear, tailored quote before any work begins — no vague retainers and no surprise line items.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Timelines depend on scope. A focused improvement project (for example, new service pages and technical SEO foundations) is typically measured in weeks, while a full website design or Shopify build takes longer. Your quote includes agreed milestones, so you know what happens and when before we start.',
  },
  {
    question: 'Can you guarantee SEO rankings or leads?',
    answer:
      'No — and you should be cautious of anyone who does. Rankings depend on search algorithms, competition, and content value over time. What we guarantee is disciplined technical and on-page best practice, clear work you can inspect, and transparent reporting on what changed and what it is doing.',
  },
  {
    question: 'What happens after I send an inquiry?',
    answer:
      'Every inquiry is reviewed personally, with a response within one business day. If it is a fit, we reply with a short written breakdown of what we would change first and the next steps. There is no obligation to proceed.',
  },
  {
    question: 'Who is Marvel Tech best suited to?',
    answer:
      'Small and growing businesses, service firms, ecommerce brands, and founders who want a premium digital presence and honest, evidence-based growth work — particularly businesses whose current website undersells the quality of their work.',
  },
  {
    question: 'Where are you based, and who do you work with?',
    answer:
      'Marvel Tech is based in the United Kingdom and works remotely with clients in the UK and the United States. You deal directly with the studio throughout — no account-management layers.',
  },
];

export const SEO_FAQS: FaqItem[] = [
  {
    question: 'How long does SEO take to show results?',
    answer:
      'Technical and on-page improvements can be implemented quickly, but search visibility builds over time as pages are indexed and earn relevance. Anyone promising page-one rankings in days is not being straight with you. We report progress transparently so you can see movement and understand what is driving it.',
  },
  {
    question: 'What does your free breakdown include?',
    answer:
      'A short written review of your current website: the specific problems holding back your search visibility, why they matter, and exactly what we would change first. It is yours to keep whether or not we work together.',
  },
  {
    question: 'Do I need a new website for SEO to work?',
    answer:
      'Usually not. Most businesses we review need clearer service pages, stronger local signals, and technical fixes — not a rebuild. If a rebuild genuinely is the right answer, we will explain why and quote it separately.',
  },
  {
    question: 'How is SEO priced?',
    answer:
      'Individually, after the free breakdown. Scope depends on your site, market, and how much foundation work is needed. You receive a clear quote with agreed deliverables before anything begins.',
  },
];

export const RESPONSE_FAQS: FaqItem[] = [
  {
    question: 'Could I not just set up AI replies myself?',
    answer:
      'You could try — the hard part is not the AI, it is connecting your phone, WhatsApp, Instagram, forms and calendar, training it on your services, prices and areas so it never gives a wrong answer, and maintaining the follow-ups. Most owners are on site working. We build it, test it with you, and look after it monthly.',
  },
  {
    question: 'Will it sound like a robot to my customers?',
    answer:
      'It is trained on how you actually talk to customers, in English or Spanish, and it only handles the first response, qualification and booking. Anything sensitive or unusual is handed to you. You approve the wording before launch.',
  },
  {
    question: 'What does it cost?',
    answer:
      'Setup starts from £950, plus £350/month for care, checks and optimisation. Final scope depends on your channels and setup and is confirmed in writing after the free breakdown — before you commit to anything.',
  },
  {
    question: 'Do you guarantee more jobs?',
    answer:
      'No — nobody honest can. What the system does is stop enquiries going unanswered: missed calls get a text back, after-hours messages get a reply, quotes get followed up, and finished jobs get review requests. Faster, consistent response is how local businesses stop losing work they already earned.',
  },
];

interface FaqSectionProps {
  items: FaqItem[];
  heading?: string;
  onNavigate?: (path: RoutePath, hash?: string) => void;
  showBreakdownCta?: boolean;
}

export function FaqSection({
  items,
  heading = 'Questions, Answered Honestly.',
  onNavigate,
  showBreakdownCta = false,
}: FaqSectionProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section id="faq" className="bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
          FREQUENTLY ASKED QUESTIONS
        </p>
        <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
          {heading}
        </h2>

        <div className="mt-14 divide-y divide-[#F5F1E8]/10 border-t border-b border-[#F5F1E8]/10">
          {items.map((item) => (
            <details key={item.question} className="group py-6">
              <summary className="cursor-pointer list-none font-serif text-xl font-medium text-[#F5F1E8] marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
              </summary>
              <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#A7A198]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        {showBreakdownCta && (
          <div className="mt-14 border border-[#C6A15B]/35 bg-[#171717] p-8 text-center sm:p-10">
            <h3 className="font-serif text-2xl font-medium text-[#F5F1E8] sm:text-3xl">
              Start With a Free Written Breakdown.
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#A7A198]">
              Tell us about your business and we will reply with a short, specific breakdown of
              what we would change first — yours to keep, with no obligation.
            </p>
            <a
              href="/#contact"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/', '#contact');
                }
              }}
              className="mt-7 inline-flex items-center gap-2.5 bg-[#C6A15B] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors min-h-[46px]"
            >
              <span>Request Your Free Breakdown</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
