const MARQUEE_SERVICES = [
  'Web Design & Development',
  'Shopify & Ecommerce',
  'SEO & Digital Growth',
  'AI Video & Creative Content',
  'Website Speed Optimization',
];

function MarqueeTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center"
    >
      {MARQUEE_SERVICES.map((service) => (
        <li
          key={service}
          className="flex items-center whitespace-nowrap text-xs uppercase tracking-[0.28em] font-medium text-[#E8E2D4]"
        >
          <span className="px-8">{service}</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#C6A15B]" />
        </li>
      ))}
    </ul>
  );
}

export function ServiceMarquee() {
  return (
    <div
      aria-label="Marvel Tech services"
      className="service-marquee relative overflow-hidden border-b border-[#C6A15B]/25 bg-[#0B0B0B] py-5"
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0B0B0B] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0B0B0B] to-transparent"
      />
      <div className="service-marquee-track flex w-max">
        <MarqueeTrack />
        <MarqueeTrack ariaHidden />
      </div>
    </div>
  );
}
