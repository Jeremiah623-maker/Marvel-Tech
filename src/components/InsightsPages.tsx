import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';
import { INSIGHT_ARTICLES, type InsightArticle, type InsightBlock } from '../data/insightsData';

const SITE = 'https://marvel-tech-uk.vercel.app';

interface PageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

/** Render the small inline-markdown subset used in article drafts: **bold** and [text](url). */
function renderInline(text: string, onNavigate: PageProps['onNavigate']): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(pattern)) {
    const idx = match.index ?? 0;
    if (idx > last) parts.push(text.slice(last, idx));
    const token = match[0];
    if (token.startsWith('**')) {
      parts.push(
        <strong key={key++} className="font-semibold text-[#F5F1E8]">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      const linkMatch = token.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (linkMatch) {
        const [, label, url] = linkMatch;
        const internal = url.startsWith(SITE) ? url.slice(SITE.length) || '/' : null;
        if (internal) {
          const [pathPart, hashPart] = internal.split('#');
          parts.push(
            <a
              key={key++}
              href={internal}
              onClick={(e) => {
                e.preventDefault();
                onNavigate((pathPart || '/') as RoutePath, hashPart ? `#${hashPart}` : undefined);
              }}
              className="text-[#C6A15B] underline decoration-[#C6A15B]/40 underline-offset-4 hover:decoration-[#C6A15B] transition-colors"
            >
              {label}
            </a>
          );
        } else {
          parts.push(
            <a
              key={key++}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C6A15B] underline decoration-[#C6A15B]/40 underline-offset-4 hover:decoration-[#C6A15B] transition-colors"
            >
              {label}
            </a>
          );
        }
      }
    }
    last = idx + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function ArticleCard({
  article,
  onNavigate,
}: {
  article: InsightArticle;
  onNavigate: PageProps['onNavigate'];
}) {
  return (
    <article className="premium-card group border border-[#F5F1E8]/10 bg-[#111111] p-8 flex flex-col hover:border-[#C6A15B]/50 transition-colors">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A15B]">{article.kicker}</p>
      <h2 className="mt-4 text-2xl font-light leading-snug text-[#F5F1E8]">
        <a
          href={article.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(article.path);
          }}
          className="hover:text-[#D8BC83] transition-colors"
        >
          {article.title}
        </a>
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-[#A7A198] flex-1">{article.excerpt}</p>
      <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#A7A198]">
        <span>
          {article.readMins} min read
        </span>
        <a
          href={article.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(article.path);
          }}
          className="inline-flex items-center gap-2 text-[#C6A15B] hover:text-[#D8BC83] transition-colors"
          aria-label={`Read: ${article.title}`}
        >
          Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function InsightsIndexPage({ onNavigate }: PageProps) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">Insights</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-light leading-tight text-[#F5F1E8] sm:text-5xl">
        Honest guidance for construction firms that want to be found.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A7A198]">
        Plain-English articles on SEO, local search and what digital growth actually costs — no
        invented statistics, no ranking guarantees, just what we see reviewing construction
        websites and what fixes it.
      </p>
      <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {INSIGHT_ARTICLES.map((article) => (
          <ArticleCard key={article.slug} article={article} onNavigate={onNavigate} />
        ))}
      </div>
    </main>
  );
}

function renderBlock(block: InsightBlock, index: number, onNavigate: PageProps['onNavigate']) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={index} className="mt-12 text-2xl font-light leading-snug text-[#F5F1E8] sm:text-3xl">
          {renderInline(block.text, onNavigate)}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={index} className="mt-8 text-xl font-normal text-[#F5F1E8]">
          {renderInline(block.text, onNavigate)}
        </h3>
      );
    case 'ul':
      return (
        <ul key={index} className="mt-5 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed text-[#CFC9BC]">
              <span aria-hidden="true" className="mt-[0.65em] h-1 w-1 shrink-0 rotate-45 bg-[#C6A15B]" />
              <span>{renderInline(item, onNavigate)}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p key={index} className="mt-5 text-base leading-[1.85] text-[#CFC9BC]">
          {renderInline(block.text, onNavigate)}
        </p>
      );
  }
}

export function InsightArticlePage({
  article,
  onNavigate,
}: {
  article: InsightArticle;
  onNavigate: PageProps['onNavigate'];
}) {
  const related = INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    author: {
      '@type': 'Person',
      '@id': `${SITE}/jeremiah-marvel#person`,
      name: 'Jeremiah Marvel',
      url: `${SITE}/jeremiah-marvel`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Marvel Tech',
      url: SITE,
    },
    mainEntityOfPage: `${SITE}${article.path}`,
  };
  const dateLabel = new Date(`${article.datePublished}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <main className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">
        <a
          href="/insights"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/insights');
          }}
          className="hover:text-[#D8BC83] transition-colors"
        >
          Insights
        </a>{' '}
        <span aria-hidden="true" className="text-[#A7A198]">/</span> {article.kicker}
      </p>
      <h1 className="mt-5 text-4xl font-light leading-tight text-[#F5F1E8] sm:text-5xl">
        {article.title}
      </h1>
      <p className="mt-6 text-xs uppercase tracking-[0.18em] text-[#A7A198]">
        <a
          href="/jeremiah-marvel"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/jeremiah-marvel');
          }}
          className="hover:text-[#D8BC83] transition-colors"
        >
          Jeremiah Marvel
        </a>{' '}
        · Marvel Tech · {dateLabel} · {article.readMins} min read
      </p>
      <div className="mt-10 border-t border-[#C6A15B]/30 pt-4">
        {article.blocks.map((block, i) => renderBlock(block, i, onNavigate))}
      </div>

      <div className="mt-16 border border-[#C6A15B]/40 bg-[#111111] p-8">
        <h2 className="text-2xl font-light text-[#F5F1E8]">Want this looked at for your firm?</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A7A198]">
          Request a free, short written breakdown of what we would change first on your website —
          no obligation, written in plain English.
        </p>
        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', '#contact');
          }}
          className="mt-6 inline-flex items-center gap-2 bg-[#C6A15B] px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors"
        >
          Request Your Free Breakdown <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <h2 className="mt-16 text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">
        More from Insights
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {related.map((a) => (
          <ArticleCard key={a.slug} article={a} onNavigate={onNavigate} />
        ))}
      </div>
    </main>
  );
}
