import { EDITORIAL_TESTIMONIALS, PROCESS_STEPS } from '../data/marvelTechData';

export function TrustAndProcessSection() {
  const featuredQuote = EDITORIAL_TESTIMONIALS[0];

  return (
    <>
      {/* LUXURY TRUST & TESTIMONIAL SECTION */}
      <section className="bg-[#171717] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
            TRUST &amp; REPUTATION
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
            Built on Trust. Defined by Quality.
          </h2>

          <div className="mt-14 border-t border-b border-[#F5F1E8]/10 py-12 sm:py-14">
            <span
              aria-hidden="true"
              className="block font-serif text-5xl leading-none text-[#C6A15B]"
            >
              &ldquo;
            </span>
            <blockquote className="mx-auto mt-4 max-w-2xl font-serif text-2xl font-normal italic leading-relaxed text-[#F5F1E8] sm:text-3xl">
              {featuredQuote.quote}
            </blockquote>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#C6A15B]">
                {featuredQuote.attribution}
              </p>
              <p className="mt-1.5 text-xs text-[#A7A198]">{featuredQuote.context}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SIMPLE WORKING PROCESS */}
      <section id="process" className="bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
              OUR PROCESS
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
              A Thoughtful Approach to Every Project.
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="flex flex-col">
                <div className="flex items-center gap-4">
                  <span className="text-xs tracking-[0.2em] font-medium text-[#C6A15B] tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <div className="h-px flex-1 bg-[#C6A15B]/35" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-medium text-[#F5F1E8]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A7A198]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
