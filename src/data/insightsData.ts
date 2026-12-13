// Marvel Tech Insights articles. Content approved by Jerry 2026-12-13.
// No invented statistics or pricing; honest caveats retained from drafts.
import type { RoutePath } from './marvelTechData';

export type InsightBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'ul'; items: string[] };

export interface InsightArticle {
  slug: string;
  path: RoutePath;
  title: string;
  titleTag: string;
  description: string;
  kicker: string;
  excerpt: string;
  readMins: number;
  datePublished: string;
  blocks: InsightBlock[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    "slug": "why-builders-dont-show-up-on-google",
    "path": "/insights/why-builders-dont-show-up-on-google",
    "title": "Why Construction Firms Don't Show Up on Google — and the 3 Fixes That Matter Most",
    "titleTag": "Why Builders Don't Show Up on Google — 3 Fixes That Matter | Marvel Tech",
    "description": "Your building firm does great work, but Google sends enquiries to competitors. Here are the three fixes that matter most: service pages, local signals, and visible proof.",
    "kicker": "SEO Foundations",
    "excerpt": "Why great building work stays invisible on Google — and the three fixes that account for most of the difference.",
    "readMins": 4,
    "blocks": [
      {
        "type": "p",
        "text": "You do good work. Your customers recommend you. Yet when a homeowner in your town searches \"extensions near me\" or \"builders in [your area]\", Google shows your competitors first — and the enquiry goes to them before you ever knew it existed."
      },
      {
        "type": "p",
        "text": "This is rarely because your work is worse. In our experience reviewing construction websites, it is usually because Google has nothing clear to rank. The good news: the causes are fixable, and three fixes account for most of the difference."
      },
      {
        "type": "h2",
        "text": "The real problem: Google ranks pages, not businesses"
      },
      {
        "type": "p",
        "text": "Google does not rank your company in the abstract. It ranks individual pages against individual searches. When someone searches \"loft conversions in Poole\", Google looks for the page that most clearly answers that exact need, in that exact place, from a business it trusts."
      },
      {
        "type": "p",
        "text": "If your website mentions loft conversions once, inside a long sentence listing eight services on your About page, Google has almost nothing to work with. A competitor with one dedicated page — \"Loft Conversions in Poole\", with photos, process, and reviews — will usually win that click, even if your craftsmanship is better."
      },
      {
        "type": "h2",
        "text": "Fix 1: One dedicated page per service"
      },
      {
        "type": "p",
        "text": "This is the single highest-impact change most construction firms can make."
      },
      {
        "type": "ul",
        "items": [
          "**Create a page for each core service** — extensions, loft conversions, refurbishments, roofing, kitchens and bathrooms — starting with your highest-value work.",
          "**Write each page around the search**, not around your company history: what the service involves, typical timescales, what affects cost, recent project examples, and the areas you cover.",
          "**Link to these pages clearly** from your homepage, navigation, and About page, using descriptive link text (\"Loft conversions in Poole\", not \"click here\").",
          "**Give each page its own title and heading** that match how homeowners actually search."
        ]
      },
      {
        "type": "p",
        "text": "A services list tells Google you do everything. Dedicated pages prove it, one search at a time."
      },
      {
        "type": "h2",
        "text": "Fix 2: Build clear local signals"
      },
      {
        "type": "p",
        "text": "Construction is a local purchase. Homeowners want someone nearby, and Google knows it. Yet many builders' websites barely mention where they work — a town name in the footer, or coverage buried in a team bio."
      },
      {
        "type": "ul",
        "items": [
          "**Name your service areas properly.** A dedicated \"Areas We Cover\" section or page, listing the towns you genuinely serve.",
          "**Use location-led headings** on service pages where it reads naturally: \"Extensions in Bournemouth and Poole\", not keyword stuffing.",
          "**Show local project proof.** Name projects by area (\"Kitchen extension, Canford Cliffs\") with photos. This is evidence Google and homeowners both understand.",
          "**Keep your details consistent** — business name, phone number, and service area should match across your website and your Google Business Profile. Inconsistency creates doubt in both audiences.",
          "**Make contact low-risk.** A landline or clearly presented contact options alongside your mobile, plus a simple enquiry form, reassures cautious homeowners."
        ]
      },
      {
        "type": "p",
        "text": "One caution: only claim areas you truly serve. Thin, duplicated pages for twenty towns you rarely visit tend to underperform and can look spammy. Depth in your real patch beats breadth you cannot back up."
      },
      {
        "type": "h2",
        "text": "Fix 3: Put proof where homeowners actually look"
      },
      {
        "type": "p",
        "text": "Reviews and project evidence often exist — but on the wrong pages, or nowhere visible at all. A homeowner landing on your extensions page should not have to hunt for reassurance."
      },
      {
        "type": "ul",
        "items": [
          "**Surface reviews on service pages**, not only on a separate testimonials page few people visit.",
          "**Ask for reviews systematically** after every completed job, and reply to them. A steady flow of recent reviews signals an active, trusted business — to Google and to readers.",
          "**Show the work.** Before-and-after photos, brief project write-ups, and the problems you solved. Specific beats generic every time.",
          "**Put experience in context.** \"25 years in the trade\" is a genuine asset — it carries more weight beside project proof and reviews than alone in a bio."
        ]
      },
      {
        "type": "h2",
        "text": "What this will not do — an honest note"
      },
      {
        "type": "p",
        "text": "No honest provider can guarantee rankings. Google's results depend on competition, location, search history, and factors no agency controls. What these three fixes do is remove the most common reasons good firms are invisible: no pages to rank, no local signals to match, and no proof to convert the click into an enquiry. That is the foundation everything else builds on."
      },
      {
        "type": "p",
        "text": "Results also take time. Technical fixes can be made quickly, but search visibility typically builds over weeks and months of consistent signals — which is precisely why starting with the foundations matters."
      },
      {
        "type": "h2",
        "text": "Where to start"
      },
      {
        "type": "p",
        "text": "If you would like to know which of these gaps is costing your firm the most, we offer a free, short written breakdown of exactly what we would change first on your website — no obligation, and no generic report. You can see how we approach [SEO for construction firms](https://marvel-tech-uk.vercel.app/services/seo-organic-growth), or [request your free breakdown](https://marvel-tech-uk.vercel.app/#contact) and we will send it over."
      },
      {
        "type": "p",
        "text": "Jeremiah Marvel Marvel Tech — United Kingdom Digital Excellence, Crafted for Growth"
      }
    ],
    "datePublished": "2026-12-13"
  },
  {
    "slug": "google-business-profile-for-builders-checklist",
    "path": "/insights/google-business-profile-for-builders-checklist",
    "title": "Google Business Profile for Builders: A Complete, Honest Checklist",
    "titleTag": "Google Business Profile for Builders: A Complete Checklist | Marvel Tech",
    "description": "Your Google Business Profile is often the first thing homeowners see. A complete, honest checklist for builders and construction firms — setup, categories, reviews, photos, and what to avoid.",
    "kicker": "Local Search",
    "excerpt": "The free listing that wins the local click: setup, categories, reviews, photos, and what to avoid.",
    "readMins": 4,
    "blocks": [
      {
        "type": "p",
        "text": "When a homeowner searches \"builders near me\", the first results are usually not websites at all. They are the map listings — the businesses Google shows with ratings, photos, and a call button. That listing is your Google Business Profile, and for many construction firms it generates more enquiries than the website itself."
      },
      {
        "type": "p",
        "text": "It is also free. Yet a large share of profiles we review are incomplete, inconsistent, or quietly working against the business. This checklist covers what to set up, what to maintain, and what to avoid."
      },
      {
        "type": "h2",
        "text": "First, claim and verify your profile"
      },
      {
        "type": "p",
        "text": "Search for your business name on Google Maps. If a listing exists, claim it; if not, create one at google.com/business. Verification usually involves a code sent by post, phone, or email, or a short video process. Use an account you control long-term — not a former employee's login, and not an agency's. Ownership of this asset should always stay with you."
      },
      {
        "type": "p",
        "text": "Choose the right profile type. Most builders serve customers at the customer's location, so a **service-area business** is usually correct: you list the areas you cover without publishing a home address. Only show a street address if customers genuinely visit your premises."
      },
      {
        "type": "h2",
        "text": "The essentials checklist"
      },
      {
        "type": "p",
        "text": "**Business name.** Use your real trading name exactly as it appears on your website, invoices, and signage. Do not stuff keywords into the name (\"Smith Builders — Extensions Loft Conversions Poole\") — it breaches Google's guidelines and risks suspension."
      },
      {
        "type": "p",
        "text": "**Primary category.** This is one of the strongest signals Google uses. Choose the category closest to your main work — for example \"General contractor\", \"Construction company\", or a trade-specific category such as \"Roofing contractor\" — then add secondary categories for other genuine services. More is not better; relevance is."
      },
      {
        "type": "p",
        "text": "**Service areas.** List the towns and areas you truly serve. Be honest and specific. Claiming a 50-mile radius you cannot realistically cover dilutes your relevance where you actually want work."
      },
      {
        "type": "p",
        "text": "**Phone number and website.** Use a number that gets answered, and link to your website — ideally a relevant page. Make sure the same number appears on your website. Consistency builds trust with Google and homeowners alike."
      },
      {
        "type": "p",
        "text": "**Opening hours.** Set realistic hours, including when you take calls. An unanswered phone at a listed \"open\" time costs enquiries and can attract poor reviews."
      },
      {
        "type": "p",
        "text": "**Services list.** Add your core services with short, plain-English descriptions. This helps Google match you to specific searches and helps homeowners confirm you do what they need."
      },
      {
        "type": "p",
        "text": "**Business description.** A few honest sentences: what you do, where, how long you have traded, and how you work. Write for the homeowner first; keywords second, and only where natural."
      },
      {
        "type": "h2",
        "text": "Photos: show real work"
      },
      {
        "type": "p",
        "text": "Profiles with genuine project photos earn more trust than stock imagery. Add:"
      },
      {
        "type": "ul",
        "items": [
          "Finished projects, ideally labelled by type and area",
          "Work in progress, showing care and professionalism",
          "Your team and vehicles, if sign-written",
          "Before-and-after pairs where you have them"
        ]
      },
      {
        "type": "p",
        "text": "Upload new photos regularly rather than once. A profile that looks active reads as a business that is busy — because it is."
      },
      {
        "type": "h2",
        "text": "Reviews: the engine of the profile"
      },
      {
        "type": "p",
        "text": "Reviews influence both visibility and whether a homeowner calls you or the firm below you. The approach is simple, but it must be systematic:"
      },
      {
        "type": "ul",
        "items": [
          "**Ask every satisfied customer**, ideally as the job completes and goodwill is highest. A direct review link by text or email removes friction.",
          "**Reply to every review**, positive or negative — briefly, professionally, and without arguing. Future customers read your replies as carefully as the reviews.",
          "**Never buy reviews or offer incentives for them.** It breaches Google's policies, risks removal or suspension, and homeowners can usually tell.",
          "**Expect the occasional unfair review.** A calm, factual response often does more for your reputation than a perfect score."
        ]
      },
      {
        "type": "p",
        "text": "Steady, recent reviews beat a burst of old ones. Build the ask into your completion process so it happens without thinking."
      },
      {
        "type": "h2",
        "text": "Keep it alive"
      },
      {
        "type": "p",
        "text": "An accurate profile that never changes slowly loses ground to competitors who maintain theirs."
      },
      {
        "type": "ul",
        "items": [
          "Post occasional updates: completed projects, availability, seasonal services.",
          "Answer questions in the Q&A section before homeowners have to ask — service areas, typical timescales, how quotations work.",
          "Check the profile monthly for suggested edits. Google and the public can propose changes to your details; wrong information can appear without you noticing.",
          "Update hours for holidays."
        ]
      },
      {
        "type": "h2",
        "text": "What to avoid"
      },
      {
        "type": "ul",
        "items": [
          "Keyword-stuffed business names or fake locations — the fastest route to suspension.",
          "Multiple profiles for the same business in different towns.",
          "Review gating (only inviting happy customers to review publicly) — against policy and corrosive to trust.",
          "Letting an agency own your profile. Partners should have manager access; you keep ownership."
        ]
      },
      {
        "type": "h2",
        "text": "An honest note on results"
      },
      {
        "type": "p",
        "text": "A complete profile improves your chances of appearing in local and map results, but nobody can guarantee a position. Competition, distance from the searcher, review strength, and your website's quality all play a part. The profile and the website work together: the profile wins the local click, the website — with clear [service pages and local proof](https://marvel-tech-uk.vercel.app/services/seo-organic-growth) — turns it into an enquiry."
      },
      {
        "type": "p",
        "text": "If you would like a free, short written breakdown of how your profile and website currently look to Google — and what we would fix first — [request it here](https://marvel-tech-uk.vercel.app/#contact). No obligation, and written in plain English."
      },
      {
        "type": "p",
        "text": "Jeremiah Marvel Marvel Tech — United Kingdom Digital Excellence, Crafted for Growth"
      }
    ],
    "datePublished": "2026-12-13"
  },
  {
    "slug": "how-much-does-seo-cost-small-construction-business",
    "path": "/insights/how-much-does-seo-cost-small-construction-business",
    "title": "How Much Does SEO Cost for a Small Construction Business?",
    "titleTag": "How Much Does SEO Cost for a Small Construction Business? | Marvel Tech",
    "description": "SEO pricing explained for builders and small construction firms: the common pricing models, what actually drives cost, red flags to avoid, and how to judge value without guarantees.",
    "kicker": "Honest Pricing",
    "excerpt": "Pricing models, cost drivers and red flags — how to judge any SEO quote on its merits, without guarantees.",
    "readMins": 4,
    "blocks": [
      {
        "type": "p",
        "text": "It is usually the first question, and the honest answer is: it depends — but not in the evasive way you may have heard before. SEO pricing varies because the work varies. This guide explains the common pricing models, what actually drives cost up or down, and the red flags that should make you walk away, so you can judge any quote — including ours — on its merits."
      },
      {
        "type": "h2",
        "text": "The three common pricing models"
      },
      {
        "type": "p",
        "text": "**Monthly retainer.** The most common model for ongoing SEO. You pay a fixed monthly fee for a defined scope of work: technical fixes, service-page creation, local optimisation, content, review support, and reporting. Retainers suit firms that want steady, compounding visibility rather than a one-off push."
      },
      {
        "type": "p",
        "text": "**Fixed-price project.** A defined piece of work for a set fee — for example, building out service and service-area pages, fixing technical issues, or a full website restructure. Projects suit firms whose foundations are the problem: fix them properly once, then decide whether ongoing support is worthwhile."
      },
      {
        "type": "p",
        "text": "**Hourly or day-rate consulting.** You buy expertise by the hour, often for audits, strategy, or training your own team. Useful for direction, less suited to implementation unless you have in-house capacity."
      },
      {
        "type": "p",
        "text": "Many firms combine them: a fixed-price foundation project first, then a smaller retainer to build on it. That sequence is often better value than a large retainer spent compensating for a weak website."
      },
      {
        "type": "h2",
        "text": "What actually drives the cost"
      },
      {
        "type": "p",
        "text": "**Your starting point.** A firm with no service pages, an incomplete Google Business Profile, and a slow website needs foundational work before anything else. A firm with solid foundations needs refinement and content. The first quote should be higher than the second — and a provider who prices both the same has not looked properly."
      },
      {
        "type": "p",
        "text": "**Competition in your patch.** Ranking for \"builders in [small town]\" is a different task from ranking in a major city where dozens of firms invest in marketing. Honest pricing reflects the market you are actually in."
      },
      {
        "type": "p",
        "text": "**Scope of services and areas.** One trade in one town is a smaller job than extensions, loft conversions, and refurbishments across five towns. Each service-and-area combination needs its own page, proof, and maintenance."
      },
      {
        "type": "p",
        "text": "**Who does the work.** Freelancers, small studios, and large agencies have different overheads. Bigger is not automatically better; what matters is who actually works on your account, how they communicate, and whether reporting shows real work."
      },
      {
        "type": "p",
        "text": "**Content and proof.** Writing service pages, project write-ups, and guides takes skilled time. If you can supply project photos and details promptly, costs fall. If everything must be chased and created from nothing, they rise."
      },
      {
        "type": "h2",
        "text": "What you should expect for your money"
      },
      {
        "type": "p",
        "text": "Whatever the model, a professional engagement should include:"
      },
      {
        "type": "ul",
        "items": [
          "A clear written scope: what will be done, in what order, and why",
          "Foundations first — service pages, local signals, Google Business Profile, technical health",
          "Transparent reporting you can understand: work completed, visibility and enquiry trends, next steps",
          "Ownership of your assets: your website, domain, analytics, and Business Profile stay yours",
          "Plain-English communication, with a named person accountable for the work"
        ]
      },
      {
        "type": "h2",
        "text": "Red flags to walk away from"
      },
      {
        "type": "ul",
        "items": [
          "**Guaranteed rankings or lead numbers.** Nobody controls Google. Guarantees signal either inexperience or dishonesty.",
          "**\"Secret methods\" or refusal to explain the work.** Legitimate SEO is explainable.",
          "**Very cheap, very fast promises.** Building visibility takes skilled hours; pricing that cannot cover them means the work is automated, outsourced without oversight, or not happening.",
          "**Long lock-in contracts with no exit.** Confidence is shown through results and service, not handcuffs.",
          "**They own your website or profile.** If leaving means losing your online presence, you are renting your own business.",
          "**Reporting full of jargon and vanity metrics** with no connection to enquiries."
        ]
      },
      {
        "type": "h2",
        "text": "How to judge value"
      },
      {
        "type": "p",
        "text": "SEO is an investment in enquiries, not in rankings for their own sake. A useful way to think about it: what is one additional good project worth to your firm, and how many would the work need to generate over a year to pay for itself? For most construction businesses, the maths is not demanding — but it only works if the foundations are right and the provider is honest about timescales. Visibility typically builds over weeks and months, not days, and anyone promising otherwise should be asked hard questions."
      },
      {
        "type": "p",
        "text": "Also weigh the cost of invisibility. Every month your competitors take the searches in your patch, they build reviews, proof, and momentum that make them harder to displace later."
      },
      {
        "type": "h2",
        "text": "Where Marvel Tech fits"
      },
      {
        "type": "p",
        "text": "We scope work around your starting point rather than selling identical packages: a free, short written breakdown first, so you can see exactly what we would change and why before spending anything. From there, pricing is tailored to the work your firm actually needs — explained in plain English, with no ranking guarantees and no lock-in pressure. You can read more about our [SEO approach for construction firms](https://marvel-tech-uk.vercel.app/services/seo-organic-growth), or [request your free breakdown](https://marvel-tech-uk.vercel.app/#contact) and judge the thinking for yourself."
      },
      {
        "type": "p",
        "text": "Jeremiah Marvel Marvel Tech — United Kingdom Digital Excellence, Crafted for Growth"
      }
    ],
    "datePublished": "2026-12-13"
  }
];

export const INSIGHT_BY_PATH: Record<string, InsightArticle> = Object.fromEntries(
  INSIGHT_ARTICLES.map((a) => [a.path, a])
);
