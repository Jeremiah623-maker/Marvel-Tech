import { ArrowLeft, Info } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { SERVICE_PAGES, type RoutePath } from '../data/marvelTechData';
import { FaqSection, SEO_FAQS, RESPONSE_FAQS } from './FaqSection';

interface ServiceDetailPageProps {
  path: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
  onStartProjectForService: (serviceTitle: string) => void;
}

const SERVICE_SWITCHER: { slug: RoutePath; label: string; inquiryName: string }[] = [
  {
    slug: '/services/website-design-development',
    label: 'Web Design & Development',
    inquiryName: 'Website Design & Development',
  },
  {
    slug: '/services/shopify-store-development',
    label: 'Shopify & Ecommerce',
    inquiryName: 'Shopify Store Design & Development',
  },
  {
    slug: '/services/seo-organic-growth',
    label: 'SEO & Digital Growth',
    inquiryName: 'SEO & Organic Growth',
  },
  {
    slug: '/services/ai-video-ads-reels',
    label: 'AI Video & Creative Content',
    inquiryName: 'AI Video Ads & Social Media Reels',
  },
  {
    slug: '/services/website-speed-optimization',
    label: 'Website Speed Optimization',
    inquiryName: 'Website Speed Optimization',
  },
  {
    slug: '/services/marvel-response-system',
    label: 'Marvel Response System',
    inquiryName: 'Marvel Response System',
  },
];

export function ServiceDetailPage({
  path,
  onNavigate,
  onStartProjectForService,
}: ServiceDetailPageProps) {
  const service = SERVICE_PAGES[path];
  if (!service) {
    return null;
  }

  const currentMapping = SERVICE_SWITCHER.find((item) => item.slug === path);
  const inquiryValue = currentMapping?.inquiryName ?? 'Website Design & Development';

  return (
    <main className="bg-[#0B0B0B] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <a
          href="/#services"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', '#services');
          }}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A7A198] hover:text-[#F5F1E8] transition-colors min-h-[40px]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
          <span>Back to Services</span>
        </a>

        {/* Hero Split */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#C6A15B]">
              {service.kicker}
            </p>
            <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-5 font-serif text-xl italic text-[#D8BC83]">{service.subtitle}</p>
            <p className="mt-5 text-base leading-relaxed text-[#A7A198]">{service.overview}</p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onStartProjectForService(inquiryValue)}
                className="bg-[#C6A15B] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors min-h-[46px]"
              >
                Start a Project
              </button>
              <a
                href="/#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#work');
                }}
                className="text-xs uppercase tracking-[0.16em] text-[#F5F1E8] hover:text-[#C6A15B] transition-colors min-h-[44px] inline-flex items-center"
              >
                View Selected Work
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full overflow-hidden border border-[#F5F1E8]/10 bg-[#171717]">
              <ResilientImage
                src={service.image}
                alt={service.imageAlt}
                priority
                className="h-full min-h-[280px] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {service.note && (
          <div className="mt-12 flex items-start gap-3 border border-[#C6A15B]/35 bg-[#171717] p-6 text-sm text-[#A7A198]">
            <Info className="mt-0.5 h-4 w-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
            <p>{service.note}</p>
          </div>
        )}

        {/* Audience & Deliverables */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 border border-[#F5F1E8]/10 bg-[#171717] p-8">
            <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">Ideal For</h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-[#A7A198]">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 bg-[#C6A15B] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 border border-[#F5F1E8]/10 bg-[#171717] p-8">
            <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">Capabilities Included</h2>
            <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 text-sm text-[#A7A198]">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 bg-[#C6A15B] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Workflow */}
        <div className="mt-20 border-t border-[#F5F1E8]/10 pt-16">
          <h2 className="font-serif text-3xl font-medium text-[#F5F1E8]">Execution Approach</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflowSteps.map((step, idx) => (
              <div key={step.title}>
                <div className="flex items-center gap-3">
                  <span className="text-xs tracking-[0.2em] text-[#C6A15B] tabular-nums">
                    0{idx + 1}
                  </span>
                  <div className="h-px flex-1 bg-[#C6A15B]/35" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#F5F1E8]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7A198]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Other Services */}
        <div className="mt-20 border-t border-[#F5F1E8]/10 pt-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">Explore Other Disciplines</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {SERVICE_SWITCHER.filter((item) => item.slug !== path).map((item) => (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.slug);
                }}
                className="border border-[#F5F1E8]/15 bg-[#171717] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#A7A198] hover:border-[#C6A15B] hover:text-[#F5F1E8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      {(path === '/services/seo-organic-growth' ||
        path === '/services/ai-video-ads-reels' ||
        path === '/services/shopify-store-development') && (
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mt-20 border-t border-[#F5F1E8]/10 pt-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">Who We Help</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {(path === '/services/seo-organic-growth'
                ? [
                    { slug: '/seo-for-construction-companies' as RoutePath, label: 'SEO for Construction Companies' },
                    { slug: '/seo-for-authors-and-coaches' as RoutePath, label: 'SEO for Authors & Coaches' },
                  ]
                : [
                    { slug: '/ai-video-ads-for-shopify-stores' as RoutePath, label: 'AI Video Ads for Shopify Stores' },
                  ]
              ).map((item) => (
                <a
                  key={item.slug}
                  href={item.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.slug);
                  }}
                  className="border border-[#F5F1E8]/15 bg-[#171717] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#A7A198] hover:border-[#C6A15B] hover:text-[#F5F1E8] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
      {path === '/services/seo-organic-growth' && (
        <FaqSection items={SEO_FAQS} heading="SEO Questions, Answered Honestly." onNavigate={onNavigate} showBreakdownCta />
      )}
      {path === '/services/marvel-response-system' && (
        <FaqSection items={RESPONSE_FAQS} heading="Response System Questions, Answered Honestly." onNavigate={onNavigate} showBreakdownCta />
      )}
    </main>
  );
}
