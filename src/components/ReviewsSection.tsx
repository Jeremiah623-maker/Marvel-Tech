import { Star } from 'lucide-react';
import { CLIENT_REVIEWS, type ClientReview } from '../data/marvelTechData';

function StarRow({ rating }: { rating?: number }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={
        rating ? `Rated ${rating} out of 5 stars` : 'Star rating will appear with verified reviews'
      }
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={
            rating && star <= rating
              ? 'h-4 w-4 fill-[#C6A15B] text-[#C6A15B]'
              : 'h-4 w-4 text-[#F5F1E8]/25'
          }
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: ClientReview }) {
  return (
    <figure className="flex flex-col bg-[#171717] p-8 lg:p-10">
      {review.rating ? <StarRow rating={review.rating} /> : null}
      <blockquote className="mt-6 flex-1">
        <p className="text-base leading-relaxed text-[#F5F1E8]">“{review.quote}”</p>
        {review.translatedQuote ? (
          <p className="mt-4 text-sm leading-relaxed text-[#A7A198]">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
              Translation —{' '}
            </span>
            “{review.translatedQuote}”
          </p>
        ) : null}
      </blockquote>
      <figcaption className="mt-8">
        <p className="font-serif text-lg font-medium text-[#F5F1E8]">
          {review.reviewerName}
          {review.source ? ` — via ${review.source}` : ''}
        </p>
        {review.businessName || review.roleOrLocation ? (
          <p className="mt-1 text-sm text-[#A7A198]">
            {review.businessName}
            {review.businessName && review.roleOrLocation ? ' — ' : ''}
            {review.roleOrLocation}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}

function PlaceholderCard() {
  return (
    <div className="flex flex-col bg-[#171717] p-8 lg:p-10" aria-label="Review placeholder">
      <StarRow />
      <p className="mt-6 flex-1 text-base leading-relaxed text-[#A7A198]">
        Client review coming soon — verified reviews will be published here with client
        permission.
      </p>
      <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-[#A7A198]">
        Verified review pending
      </p>
    </div>
  );
}

export function ReviewsSection() {
  const hasReviews = CLIENT_REVIEWS.length > 0;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
            CLIENT REVIEWS
          </p>
          <h2
            id="reviews-heading"
            className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl"
          >
            What Clients Say.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A7A198]">
            {hasReviews
              ? 'Verified feedback from clients, published with their permission and attributed to its source.'
              : 'Verified client reviews are being gathered and will be published here with client permission — unedited and attributed. We would rather show real feedback than fill this space with anything else.'}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px border border-[#F5F1E8]/10 bg-[#F5F1E8]/10 md:grid-cols-3">
          {CLIENT_REVIEWS.map((review) => (
            <ReviewCard
              key={`${review.reviewerName}-${review.businessName ?? ''}-${review.source ?? ''}`}
              review={review}
            />
          ))}
          {Array.from({ length: Math.max(0, 3 - CLIENT_REVIEWS.length) }, (_, slot) => (
            <PlaceholderCard key={`placeholder-${slot}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
