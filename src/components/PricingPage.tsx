import { ArrowRight, Check } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';

interface PricingPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onSelectServiceForInquiry: (serviceName: string) => void;
}

interface PackageTier {
  name: string;
  price: string;
  unit: string;
  summary: string;
  features: string[];
  featured?: boolean;
  inquiryService: string;
}

interface PackageGroup {
  kicker: string;
  title: string;
  intro: string;
  tiers: PackageTier[];
}

const PACKAGE_GROUPS: PackageGroup[] = [
  {
    kicker: 'Websites',
    title: 'A premium home for your business',
    intro:
      'Bespoke websites and Shopify stores built for clarity, speed and enquiries — not templates dressed up as strategy.',
    tiers: [
      {
        name: 'Launch',
        price: '£850',
        unit: 'from',
        summary: 'A premium business website that makes a serious first impression.',
        features: [
          'Premium business website, up to 8 pages',
          'Mobile-first, fast-loading design',
          'Contact and inquiry system built in',
          'Core pages structured for search',
          'Launch support and handover',
        ],
        inquiryService: 'Website Design & Development',
      },
      {
        name: 'Growth',
        price: '£1,450',
        unit: 'from',
        summary: 'Everything in Launch, built to be found as well as admired.',
        features: [
          'Everything in Launch',
          'Dedicated service and location pages',
          'SEO foundations: titles, structure, internal links',
          'Google Business Profile setup',
          'Free-breakdown style review of your current presence',
        ],
        featured: true,
        inquiryService: 'Website Design & Development',
      },
      {
        name: 'Shopify Store',
        price: '£1,200',
        unit: 'from',
        summary: 'An elevated Shopify storefront designed to convert browsers into buyers.',
        features: [
          'Shopify store design and setup',
          'Product and collection setup',
          'Conversion-focused product pages',
          'Payment and shipping configuration',
          'Mobile-first shopping experience',
        ],
        inquiryService: 'Shopify Store Design & Development',
      },
    ],
  },
  {
    kicker: 'SEO & Growth',
    title: 'Be found by the people already searching',
    intro:
      'Steady, honest organic growth: technical precision, useful pages and local visibility — reported clearly, never dressed up with invented numbers.',
    tiers: [
      {
        name: 'Essential',
        price: '£450',
        unit: 'per month',
        summary: 'The foundations fixed and maintained, month after month.',
        features: [
          'Technical SEO fixes and monitoring',
          'On-page optimisation of core pages',
          'Google Business Profile management',
          'Clear monthly report',
        ],
        inquiryService: 'SEO & Organic Growth',
      },
      {
        name: 'Growth',
        price: '£750',
        unit: 'per month',
        summary: 'Foundations plus the pages that win local searches.',
        features: [
          'Everything in Essential',
          'New service, location and topic pages',
          'Local SEO: map presence and consistency',
          'Reviews system to build visible proof',
          'Clear monthly report and priorities',
        ],
        featured: true,
        inquiryService: 'SEO & Organic Growth',
      },
      {
        name: 'Dominate',
        price: '£1,200',
        unit: 'per month',
        summary: 'A full growth partnership for competitive markets.',
        features: [
          'Everything in Growth',
          'Authority building and digital PR foundations',
          'Competitor tracking and response',
          'Priority support and faster turnaround',
          'Clear monthly report and strategy call',
        ],
        inquiryService: 'SEO & Organic Growth',
      },
    ],
  },
  {
    kicker: 'AI Video Ads',
    title: 'Creative that stops the scroll',
    intro:
      'AI-assisted product video ads and short-form creative, tailored to your brand and built for testing what actually resonates.',
    tiers: [
      {
        name: 'Starter',
        price: '£300',
        unit: 'from',
        summary: 'A first set of video ads to test your market.',
        features: ['3 AI video ads', 'Tailored to your product and brand', 'Formats for social placements'],
        inquiryService: 'AI Video Ads & Social Media Reels',
      },
      {
        name: 'Campaign',
        price: '£700',
        unit: 'from',
        summary: 'Enough creative to find your winners.',
        features: [
          '8 AI video ads',
          'Variations for A/B testing',
          'Hooks and angles tailored per audience',
          'Formats for social placements',
        ],
        featured: true,
        inquiryService: 'AI Video Ads & Social Media Reels',
      },
      {
        name: 'Monthly Creative',
        price: '£900',
        unit: 'per month',
        summary: 'Ongoing video content without an in-house team.',
        features: [
          'Fresh video ads every month',
          'New angles based on what performs',
          'Seasonal and campaign creative',
          'Priority turnaround',
        ],
        inquiryService: 'AI Video Ads & Social Media Reels',
      },
    ],
  },
  {
    kicker: 'Marvel Response System',
    title: 'Never miss another job',
    intro:
      'Missed calls, WhatsApp, Instagram and website enquiries answered fast in English or Spanish, qualified, booked, followed up and turned into Google reviews — built and looked after for you, while you stay on the tools.',
    tiers: [
      {
        name: 'Free Breakdown',
        price: '£0',
        unit: 'to start',
        summary: 'See exactly where enquiries are leaking before you spend anything.',
        features: [
          'Review of your calls, messages and form follow-up',
          'The specific leaks costing you jobs, in writing',
          'Exact setup scope and quote confirmed',
          'Yours to keep, no obligation',
        ],
        inquiryService: 'Marvel Response System',
      },
      {
        name: 'System Setup',
        price: '£950',
        unit: 'from, one-time',
        summary: 'Your response system connected, trained and tested.',
        features: [
          'Missed-call text-back, WhatsApp, Instagram and form response',
          'Trained on your services, prices guidance and areas',
          'English and Spanish customer replies',
          'Booking, reminders and quote follow-up built in',
          'Tested with you before launch',
        ],
        inquiryService: 'Marvel Response System',
      },
      {
        name: 'Care & Optimisation',
        price: '£350',
        unit: 'per month',
        summary: 'Looked after monthly so it keeps catching work.',
        features: [
          'Monthly checks of conversations and follow-ups',
          'Reply and sequence optimisation',
          'Google review requests after finished jobs',
          'Old customer and lead reactivation campaigns',
          'Clear monthly summary of what it caught',
        ],
        featured: true,
        inquiryService: 'Marvel Response System',
      },
    ],
  },
];

function TierCard({
  tier,
  onSelectServiceForInquiry,
}: {
  tier: PackageTier;
  onSelectServiceForInquiry: (serviceName: string) => void;
}) {
  return (
    <article
      className={`premium-card relative flex flex-col border p-8 transition-colors ${
        tier.featured
          ? 'border-[#C6A15B]/70 bg-[#14110B]'
          : 'border-[#F5F1E8]/10 bg-[#111111] hover:border-[#C6A15B]/40'
      }`}
    >
      {tier.featured && (
        <p className="absolute -top-3 left-8 bg-[#C6A15B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0B0B0B]">
          Most Popular
        </p>
      )}
      <h3 className="text-sm uppercase tracking-[0.22em] text-[#C6A15B]">{tier.name}</h3>
      <p className="mt-5 flex items-baseline gap-2">
        <span className="text-4xl font-light text-[#F5F1E8]">{tier.price}</span>
        <span className="text-xs uppercase tracking-[0.14em] text-[#A7A198]">{tier.unit}</span>
      </p>
      <p className="mt-4 text-sm leading-relaxed text-[#A7A198]">{tier.summary}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-relaxed text-[#CFC9BC]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onSelectServiceForInquiry(tier.inquiryService)}
        className={`mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] ${
          tier.featured
            ? 'bg-[#C6A15B] text-[#0B0B0B] hover:bg-[#D8BC83]'
            : 'border border-[#C6A15B]/60 text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B0B0B]'
        }`}
      >
        Start with {tier.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </article>
  );
}

export function PricingPage({ onNavigate, onSelectServiceForInquiry }: PricingPageProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Marvel Tech Pricing',
    url: 'https://marvel-tech-uk.vercel.app/pricing',
    itemListElement: PACKAGE_GROUPS.flatMap((group) =>
      group.tiers.map((tier) => ({
        '@type': 'Offer',
        name: `${group.kicker} — ${tier.name}`,
        priceCurrency: 'GBP',
        price: tier.price.replace(/[^0-9]/g, ''),
        description: tier.summary,
      }))
    ),
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">Pricing</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-light leading-tight text-[#F5F1E8] sm:text-5xl">
        Premium work, honest pricing.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A7A198]">
        Clear starting prices for websites, SEO, AI video and the Marvel Response System — no invented results, no ranking or
        sales guarantees, just serious work scoped properly. Every engagement starts with a free
        written breakdown of where you stand, so you know exactly what you are paying for before
        you commit.
      </p>

      {PACKAGE_GROUPS.map((group) => (
        <section key={group.kicker} className="mt-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">{group.kicker}</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-light leading-snug text-[#F5F1E8] sm:text-4xl">
            {group.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A7A198]">{group.intro}</p>
          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {group.tiers.map((tier) => (
              <TierCard
                key={tier.name}
                tier={tier}
                onSelectServiceForInquiry={onSelectServiceForInquiry}
              />
            ))}
          </div>
        </section>
      ))}

      <section className="mt-20 border border-[#F5F1E8]/10 bg-[#111111] p-8 lg:p-12">
        <h2 className="text-2xl font-light text-[#F5F1E8] sm:text-3xl">
          Not sure which package fits?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A7A198]">
          Start with the free breakdown. We review your website and search presence, show you the
          problems costing you enquiries, and recommend the smallest package that fixes them.
          Prices are in GBP; US clients are quoted in USD at similar rates. Final quotes depend on
          scope — confirmed in writing before any work begins.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', '#contact');
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#C6A15B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#D8BC83] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
          >
            Request Your Free Breakdown <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="/insights/how-much-does-seo-cost-small-construction-business"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/insights/how-much-does-seo-cost-small-construction-business');
            }}
            className="inline-flex min-h-[44px] items-center justify-center border border-[#F5F1E8]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
          >
            How SEO Pricing Works
          </a>
        </div>
      </section>
    </main>
  );
}
