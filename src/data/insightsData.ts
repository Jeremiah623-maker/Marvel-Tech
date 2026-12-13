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
  },
  {
    "slug": "why-authors-books-dont-show-up-on-google",
    "path": "/insights/why-authors-books-dont-show-up-on-google",
    "title": "Why Your Books Don't Show Up on Google — and How Dedicated Pages Fix It",
    "titleTag": "Why Authors' Books Don't Show Up on Google | Marvel Tech",
    "description": "Readers search their problem, not your name. Why authors stay invisible on Google, and how dedicated book and topic pages turn searches into readers and buyers.",
    "kicker": "SEO for Authors",
    "excerpt": "Your books share one homepage and Google can't rank what it can't see. Dedicated book and topic pages change that.",
    "readMins": 4,
    "blocks": [
      {
        "type": "p",
        "text": "You wrote the book. You built the website. Yet when a reader searches for help with the exact problem your book solves, Google shows other authors, other books, and big retailer listings — and your work is nowhere to be seen."
      },
      {
        "type": "p",
        "text": "This is one of the most common patterns we find when reviewing author websites, and it is rarely a talent problem. It is a structure problem. Google ranks pages, not people, and most author sites give Google almost nothing to rank."
      },
      {
        "type": "h2",
        "text": "The real problem: readers search problems, not names"
      },
      {
        "type": "p",
        "text": "Unless a reader already knows you, they do not search your name. They search the problem they are living with: grief after losing a parent, anxiety at work, leadership under pressure, how to write a memoir. If your website has no page that clearly answers that search, Google cannot match you to it — however good the book is."
      },
      {
        "type": "p",
        "text": "The typical author homepage lists every book in a row, a short biography, and a contact form. That page is trying to rank for everything, which in practice means it ranks for almost nothing. Ten books sharing one homepage compete with each other instead of each winning its own search."
      },
      {
        "type": "h2",
        "text": "Fix 1: One dedicated page per book"
      },
      {
        "type": "p",
        "text": "Each book deserves its own page, written around the reader rather than around the publication announcement."
      },
      {
        "type": "ul",
        "items": [
          "**Name the problem the book solves** in the heading, in the words readers actually use when they search.",
          "**Show who it is for and what changes** after reading it — specific outcomes beat generic praise.",
          "**Include chapter themes, endorsements, and formats** so the page is genuinely useful, not a thin sales stub.",
          "**Make buying effortless** with clear retailer links or a direct order path. \"Email to order\" loses readers who were ready to buy.",
          "**Give the page its own title** that pairs the book with its topic, so Google understands exactly what it is about."
        ]
      },
      {
        "type": "p",
        "text": "A dedicated page can rank for the book title, the topic, and the problem — three doors into your work instead of one crowded homepage."
      },
      {
        "type": "h2",
        "text": "Fix 2: Topic pages for the searches behind the books"
      },
      {
        "type": "p",
        "text": "Books are one asset. Your expertise is another. Topic pages — substantial, helpful pages about the subjects you write and speak on — capture readers who have never heard your name but urgently need what you know."
      },
      {
        "type": "ul",
        "items": [
          "**Choose topics from real reader questions**: the ones audiences ask after talks, in emails, and in reviews.",
          "**Write each page to genuinely help**, then naturally introduce the book, speaking, or coaching that goes deeper.",
          "**Link topic pages to book pages** and back, so Google sees a connected body of expertise rather than isolated posts.",
          "**Keep titles descriptive.** A page titled with the reader's problem will outperform a clever headline Google cannot interpret."
        ]
      },
      {
        "type": "p",
        "text": "This is how an author becomes findable between book launches, instead of depending entirely on social media reach and word of mouth."
      },
      {
        "type": "h2",
        "text": "Fix 3: Make the rest of the site support discovery"
      },
      {
        "type": "ul",
        "items": [
          "**A speaking page** if you speak — organisers search for speakers by topic and location, and many author sites never mention speaking at all.",
          "**Clear author identity signals**: consistent name, photo, biography, and book details across your site and profiles.",
          "**Working contact routes.** A broken contact page or placeholder text quietly costs enquiries you never hear about.",
          "**Reviews and endorsements beside each book**, where a deciding reader actually looks."
        ]
      },
      {
        "type": "h2",
        "text": "A simple order to build in"
      },
      {
        "type": "p",
        "text": "You do not need to rebuild everything at once. Start with your flagship book: one complete page that names its problem, its reader, and its buying path. Then add the topic page your audiences ask about most, linked to that book. Then work through the backlist, one title at a time, and add speaking and media pages as the structure grows. Each page is a permanent asset that keeps working between launches, interviews, and social posts — unlike a feed post that fades in a day. Authors who build this structure stop renting all of their visibility from platforms they do not control, and start owning the searches their readers already make."
      },
      {
        "type": "h2",
        "text": "An honest note"
      },
      {
        "type": "p",
        "text": "No honest provider can guarantee rankings or book sales. Google's results depend on competition and factors nobody controls. What dedicated book and topic pages do is remove the most common reason good authors are invisible: there is simply no page for Google to rank against the searches readers make every day."
      },
      {
        "type": "h2",
        "text": "Where Marvel Tech fits"
      },
      {
        "type": "p",
        "text": "We help authors and coaches build exactly this structure — see our [SEO for authors and coaches](https://marvel-tech-uk.vercel.app/seo-for-authors-and-coaches) page, or check [pricing](https://marvel-tech-uk.vercel.app/pricing). Every engagement starts with a free, short written breakdown of what we would change on your site and why. [Request your free breakdown](https://marvel-tech-uk.vercel.app/#contact) and judge the thinking for yourself."
      },
      {
        "type": "p",
        "text": "Jeremiah Marvel Marvel Tech — United Kingdom Digital Excellence, Crafted for Growth"
      }
    ],
    "datePublished": "2026-12-13"
  },
  {
    "slug": "seo-for-life-coaches-get-found-in-your-city",
    "path": "/insights/seo-for-life-coaches-get-found-in-your-city",
    "title": "SEO for Life Coaches: How to Get Found in Your City",
    "titleTag": "SEO for Life Coaches: Get Found in Your City | Marvel Tech",
    "description": "Clients search for a coach in their city, not your name. How life and executive coaches build local pages, service pages, and proof that Google can rank.",
    "kicker": "SEO for Coaches",
    "excerpt": "Your city is missing from your homepage story — and so are the clients searching there. Here's the fix.",
    "readMins": 3,
    "blocks": [
      {
        "type": "p",
        "text": "A prospective client in your city is searching right now: \"life coach near me\", \"executive coach in [your city]\", \"career coach for senior leaders\". Google shows a handful of coaches. If you are not among them, that enquiry — often a high-value, long-term client — goes to someone else."
      },
      {
        "type": "p",
        "text": "When we review coach websites, the pattern repeats: a beautiful homepage about transformation, a biography full of credentials, and almost nothing that tells Google where the coach works, whom they serve, or what specific problems they solve. The expertise is real. The signals are missing."
      },
      {
        "type": "h2",
        "text": "The real problem: Google can't match what you never say"
      },
      {
        "type": "p",
        "text": "Google ranks pages against searches. A homepage that never names your city cannot rank for city searches. A services section that lists \"coaching\" in general cannot rank for executive coaching, career transition, or leadership presence — the specific searches clients actually make."
      },
      {
        "type": "p",
        "text": "Many coaches assume clients find them through referrals and social media alone. Referrals matter, but the referred prospect still Googles you before booking a call — and the stranger searching with intent and budget is the client your competitors are quietly winning."
      },
      {
        "type": "h2",
        "text": "Fix 1: Put your city in the story"
      },
      {
        "type": "ul",
        "items": [
          "**Name your base clearly** on the homepage and about page: where you are, where you coach in person, and where you work online.",
          "**Build a dedicated city page** — \"Executive Coaching in [Your City]\" — with local proof, client types, and how sessions work.",
          "**Set up and maintain your Google Business Profile** with the right categories, services, photos, and reviews, so you can appear in map results.",
          "**Keep details consistent** across your website and profiles. Mixed names, numbers, or locations create doubt in Google and in clients."
        ]
      },
      {
        "type": "p",
        "text": "Only claim places you genuinely serve. One strong page for your real city beats thin pages for twenty cities you rarely visit."
      },
      {
        "type": "h2",
        "text": "Fix 2: One page per service and audience"
      },
      {
        "type": "p",
        "text": "\"Coaching\" is not a search. Clients search their situation."
      },
      {
        "type": "ul",
        "items": [
          "**Separate pages for each offer**: executive coaching, career coaching, leadership development, group programs — each written around that client's problem.",
          "**Name the audience** on each page: senior leaders, founders, professionals in transition. Specificity is what converts.",
          "**Describe the process and outcomes** honestly, without guaranteed-result language no ethical coach would make.",
          "**Link pages together** so Google understands your full expertise, and every page carries a clear, low-friction next step — a discovery call, not a maze."
        ]
      },
      {
        "type": "h2",
        "text": "Fix 3: Put proof where decisions happen"
      },
      {
        "type": "ul",
        "items": [
          "**Credentials in headings, not footnotes.** Qualifications, institutions, and years of practice should be visible where a scanning client looks.",
          "**Testimonials beside the relevant service**, attributed properly, rather than buried on a page few visitors open.",
          "**Helpful topic content** answering the questions clients ask before they hire — presence, judgement, difficult conversations, career crossroads.",
          "**A working contact route** with a reply-time expectation. Broken forms and placeholder text cost enquiries silently."
        ]
      },
      {
        "type": "h2",
        "text": "Reviews: the local signal coaches neglect"
      },
      {
        "type": "p",
        "text": "For local searches, reviews carry unusual weight. A coach with a steady flow of recent, genuine Google reviews looks active and trusted beside a competitor with none — to Google and to the client choosing between you. Ask systematically after good outcomes, make leaving a review effortless with a direct link, and reply to every review professionally. Never invent or incentivise reviews dishonestly; apart from the ethics, platforms remove them and clients can tell. The same discipline applies on your website: real words from real clients, attributed as fully as confidentiality allows, placed beside the service they describe."
      },
      {
        "type": "h2",
        "text": "An honest note"
      },
      {
        "type": "p",
        "text": "Nobody can guarantee rankings or a full client roster, and any provider promising either should be questioned hard. What local and service pages do is make you matchable: when a client in your city searches for exactly what you do, Google finally has a page that proves you are the answer."
      },
      {
        "type": "h2",
        "text": "Where Marvel Tech fits"
      },
      {
        "type": "p",
        "text": "We build this structure for coaches and authors — see [SEO for authors and coaches](https://marvel-tech-uk.vercel.app/seo-for-authors-and-coaches) and our [pricing](https://marvel-tech-uk.vercel.app/pricing). Start with a free, short written breakdown of your site: what is missing, what it costs you, and what we would fix first. [Request your free breakdown](https://marvel-tech-uk.vercel.app/#contact)."
      },
      {
        "type": "p",
        "text": "Jeremiah Marvel Marvel Tech — United Kingdom Digital Excellence, Crafted for Growth"
      }
    ],
    "datePublished": "2026-12-13"
  },
  {
    "slug": "ai-video-ads-for-shopify-stores-product-videos-that-sell",
    "path": "/insights/ai-video-ads-for-shopify-stores-product-videos-that-sell",
    "title": "AI Video Ads for Shopify Stores: Product Videos That Actually Sell",
    "titleTag": "AI Video Ads for Shopify Stores | Marvel Tech",
    "description": "Static product photos compete against video everywhere. How Shopify stores use AI video ads — hooks, angles, and variations — to stop the scroll and sell.",
    "kicker": "AI Video Ads",
    "excerpt": "Your product photos are competing against video in every feed. AI video ads close that gap without a film crew.",
    "readMins": 3,
    "blocks": [
      {
        "type": "p",
        "text": "Open Instagram or TikTok and watch how products are sold now: movement, demonstration, a hook in the first second. Then look at most Shopify product pages — static photos on a white background, waiting for a customer who has been trained by video to expect more."
      },
      {
        "type": "p",
        "text": "That gap is where sales leak. Not because the product is weak, but because the creative never earns the click. AI video ads exist to close that gap quickly and affordably — if they are built around selling, not just looking impressive."
      },
      {
        "type": "h2",
        "text": "Why static imagery struggles"
      },
      {
        "type": "p",
        "text": "A photo shows what a product looks like. Video shows what it does, how it feels to use, the problem it solves, and the moment it solves it. In a feed, motion stops the scroll; on a product page, demonstration answers the questions photos leave open — size, texture, application, result."
      },
      {
        "type": "p",
        "text": "Traditional product video solved this, but at a cost and speed most independent stores cannot sustain: shoots, models, locations, editing, and reshoots for every variation. So stores posted photos and hoped. AI-assisted production changes the economics — which is precisely why it needs a strategy, not just a tool."
      },
      {
        "type": "h2",
        "text": "What makes an AI video ad sell"
      },
      {
        "type": "ul",
        "items": [
          "**A hook in the first second.** The opening frame must name the problem or show the transformation. If viewers need patience to understand the product, they are already gone.",
          "**One angle per video.** Problem-solution, demonstration, comparison, unboxing, routine — each video argues one reason to buy, clearly.",
          "**The product in use, not just on display.** Hands, context, scale, and result build the confidence a packshot cannot.",
          "**Captions and text on screen**, because much viewing happens muted, and the message must survive silence.",
          "**A clear next step** matched to the store: the exact product, the offer, and where to tap."
        ]
      },
      {
        "type": "h2",
        "text": "Variations are the real advantage"
      },
      {
        "type": "p",
        "text": "The deepest advantage of AI video is not one beautiful ad. It is testing. The same product can carry several hooks, openings, and angles, produced fast enough to learn which message your audience actually responds to — then put budget behind the winner instead of guessing."
      },
      {
        "type": "ul",
        "items": [
          "**Test hooks first**: different opening lines against the same footage reveal what your buyers care about.",
          "**Test angles second**: problem, proof, and lifestyle versions of the same product speak to different buyers.",
          "**Refresh before fatigue**: when performance fades, new variations revive a proven product without a new shoot.",
          "**Feed every channel**: product pages, Instagram, TikTok, and ads can share one creative pipeline instead of four separate efforts."
        ]
      },
      {
        "type": "h2",
        "text": "Start with your best products, not your whole catalogue"
      },
      {
        "type": "p",
        "text": "The smartest first move is narrow: choose the products with proven demand, healthy margins, and a clear visual story, and build video around those. A hero product with several tested hooks teaches you more — about your audience, your angles, and your store — than thin creative spread across fifty listings. Once a winning angle emerges, extend it to bundles, collections, and seasonal campaigns, and let the product page itself carry the video so paid clicks land on proof, not just photos. Stores that treat video as a testing system, rather than a one-off asset, are the ones that keep improving month after month."
      },
      {
        "type": "h2",
        "text": "What AI video will not do — honestly"
      },
      {
        "type": "p",
        "text": "No honest provider can guarantee sales, return on ad spend, or viral reach. Creative is one variable among product, price, offer, targeting, and the store experience itself. A weak product page will waste good video; exaggerated claims will damage trust and can breach advertising rules. AI video works when the fundamentals are sound and the creative finally matches the product's quality."
      },
      {
        "type": "p",
        "text": "It also is not a replacement for authenticity where that matters — real reviews, real customer content, and honest product information still carry weight no generated video should fake."
      },
      {
        "type": "h2",
        "text": "Where Marvel Tech fits"
      },
      {
        "type": "p",
        "text": "We create AI video ad packages for Shopify and ecommerce stores — hooks, angles, and variations built for testing. See [AI video ads for Shopify stores](https://marvel-tech-uk.vercel.app/ai-video-ads-for-shopify-stores) and [pricing](https://marvel-tech-uk.vercel.app/pricing), with packages from £300. Start with a free, short written breakdown of the video concepts we would create for your best products. [Request your free breakdown](https://marvel-tech-uk.vercel.app/#contact)."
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
