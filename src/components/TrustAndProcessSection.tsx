import { PROCESS_STEPS } from '../data/marvelTechData';

const COMMITMENTS = [
  {
    title: 'Transparent Reporting',
    description:
      'Every engagement is documented in plain English — what was changed, why it matters, and what we will measure next. You always know exactly where things stand.',
  },
  {
    title: 'No Ranking Guarantees',
    description:
      'Search rankings depend on algorithms, competition, and content value over time. We implement disciplined best practice and report honestly — we never promise positions nobody can control.',
  },
  {
    title: 'Direct Partnership',
    description:
      'You work directly with the studio, not through layers of account management. Questions get straight answers, and decisions are made with you, not around you.',
  },
  {
    title: 'Clear Scope, Clear Process',
    description:
      'Scope, milestones, and deliverables are agreed before work begins. No vague retainers, no surprise line items — a thoughtful process from discovery to handover.',
  },
];

export function TrustAndProcessSection() {
  return (
    <>
      {/* TRUST & COMMITMENTS */}
      <section className="bg-[#171717] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
              TRUST &amp; REPUTATION
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
              Built on Trust. Defined by Quality.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A7A198]">
              We would rather earn confidence through how we work than ask you to take it on
              faith. These are the commitments behind every Marvel Tech engagement.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-px border border-[#F5F1E8]/10 bg-[#F5F1E8]/10 sm:grid-cols-2">
            {COMMITMENTS.map((item) => (
              <div key={item.title} className="premium-card bg-[#171717] p-8 lg:p-10">
                <div className="h-px w-10 bg-[#C6A15B]/70" aria-hidden="true" />
                <h3 className="mt-6 font-serif text-2xl font-medium text-[#F5F1E8]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A7A198]">{item.description}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs leading-relaxed text-[#A7A198]">
            Client commentary is published only with explicit permission. As verified reviews
            arrive, they will appear here — unedited and attributed.
          </p>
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
