import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/marvelTechData';

interface SelectedWorkSectionProps {
  onSelectServiceForInquiry: (serviceName: string) => void;
}

const CATEGORIES = ['All', 'Web Design', 'Shopify', 'SEO', 'AI Video'] as const;

export function SelectedWorkSection({ onSelectServiceForInquiry }: SelectedWorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [comparisonView, setComparisonView] = useState<'after' | 'before'>('after');

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="work" className="bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
              PORTFOLIO
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
              Selected Work.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A7A198] sm:text-base">
              Live websites and work samples across hospitality, local services and experience-led
              brands — each presented with a direct route to explore the finished work.
            </p>
          </div>

          {/* Quiet Typographic Category Filter */}
          <div
            role="tablist"
            aria-label="Filter selected work"
            className="flex flex-wrap items-center gap-6"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-1.5 text-xs uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    isActive
                      ? 'text-[#F5F1E8] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-[#C6A15B]'
                      : 'text-[#A7A198] hover:text-[#F5F1E8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious Visual Showcase Grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article key={project.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => {
                  setComparisonView('after');
                  setSelectedProject(project);
                }}
                className="relative aspect-[16/10] w-full overflow-hidden border border-[#F5F1E8]/10 bg-[#171717] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/40 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500"
                />
              </button>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A7A198]">
                    {project.category} · {project.classification}
                    {project.location ? ` · ${project.location}` : ''}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#F5F1E8]">
                    {project.title}
                  </h3>
                  {project.sector && (
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#C6A15B]">
                      {project.sector}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setComparisonView('after');
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#C6A15B] hover:text-[#D8BC83] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {project.summary && (
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A7A198]">
                  {project.summary}
                </p>
              )}

              {project.highlights && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} highlights`}>
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="border border-[#F5F1E8]/10 bg-[#171717] px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-[#A7A198]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}

              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] underline decoration-[#C6A15B] decoration-1 underline-offset-8 transition-colors hover:text-[#D8BC83]"
                >
                  Visit Live Website
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Editorial Case Study Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="luxury-case-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/90 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#F5F1E8]/15 bg-[#171717] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#F5F1E8]/10 pb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
                  {selectedProject.category} · {selectedProject.classification}
                  {selectedProject.location ? ` · ${selectedProject.location}` : ''}
                </p>
                {selectedProject.sector && (
                  <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#A7A198]">
                    {selectedProject.sector}
                  </p>
                )}
                <h3
                  id="luxury-case-title"
                  className="mt-3 font-serif text-3xl font-medium text-[#F5F1E8]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project view"
                className="flex h-10 w-10 items-center justify-center border border-[#F5F1E8]/15 text-[#A7A198] hover:border-[#C6A15B] hover:text-[#F5F1E8] transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 overflow-hidden border border-[#F5F1E8]/10 bg-[#0B0B0B]">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A7A198]">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  01 · Overview
                </h4>
                <p className="mt-2 text-[#F5F1E8]/90">{selectedProject.caseStudy.overview}</p>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  02 · The Challenge
                </h4>
                <p className="mt-2">{selectedProject.caseStudy.challenge}</p>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  03 · Our Approach
                </h4>
                <p className="mt-2">{selectedProject.caseStudy.approach}</p>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  04 · The Solution
                </h4>
                <p className="mt-2">{selectedProject.caseStudy.solution}</p>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  05 · Outcome
                </h4>
                <p className="mt-2 text-[#F5F1E8]/90">{selectedProject.caseStudy.outcome}</p>
              </div>
            </div>

            {selectedProject.beforeAfter && (
              <div className="mt-8 border-t border-[#F5F1E8]/10 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h4 className="font-serif text-xl text-[#F5F1E8]">
                    Before &amp; After Transformation
                  </h4>
                  <div className="flex items-center border border-[#F5F1E8]/15 bg-[#0B0B0B]">
                    <button
                      type="button"
                      onClick={() => setComparisonView('before')}
                      className={`px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] transition-colors ${
                        comparisonView === 'before'
                          ? 'bg-[#F5F1E8]/15 text-[#F5F1E8]'
                          : 'text-[#A7A198] hover:text-[#F5F1E8]'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setComparisonView('after')}
                      className={`px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] transition-colors ${
                        comparisonView === 'after'
                          ? 'bg-[#C6A15B] text-[#0B0B0B] font-semibold'
                          : 'text-[#A7A198] hover:text-[#F5F1E8]'
                      }`}
                    >
                      After
                    </button>
                  </div>
                </div>

                <div className="mt-4 border border-[#F5F1E8]/10 bg-[#0B0B0B] p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C6A15B]">
                    {comparisonView === 'before'
                      ? selectedProject.beforeAfter.beforeTitle
                      : selectedProject.beforeAfter.afterTitle}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#A7A198]">
                    {(comparisonView === 'before'
                      ? selectedProject.beforeAfter.beforePoints
                      : selectedProject.beforeAfter.afterPoints
                    ).map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 bg-[#C6A15B] shrink-0" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F1E8]/10 pt-6">
              <p className="text-xs text-[#A7A198]">{selectedProject.tools.join(' · ')}</p>
              <div className="flex flex-wrap gap-3">
                {selectedProject.externalUrl && (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#C6A15B]/60 px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#F5F1E8] hover:border-[#C6A15B] hover:text-[#D8BC83] transition-colors"
                  >
                    Visit Live Website
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                type="button"
                onClick={() => {
                  const categoryToService: Record<string, string> = {
                    'Web Design': 'Website Design & Development',
                    Shopify: 'Shopify Store Design & Development',
                    SEO: 'SEO & Organic Growth',
                    'AI Video': 'AI Video Ads & Social Media Reels',
                  };
                  const target = categoryToService[selectedProject.category] ?? 'Website Design & Development';
                  setSelectedProject(null);
                  onSelectServiceForInquiry(target);
                }}
                className="bg-[#C6A15B] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors"
              >
                  Inquire About Similar Work
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
