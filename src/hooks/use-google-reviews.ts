type GoogleReviewSummary = {
  rating: number;
  totalReviews: number;
};

// BoldREMO's verified Google Business Profile summary, returned synchronously so
// the reviews badge renders immediately with no layout shift and no external API
// dependency. Google Places does not support hidden-address service-area
// businesses, so the live lookup could not be relied on.
const VERIFIED_GOOGLE_REVIEW_SUMMARY: GoogleReviewSummary = {
  rating: 5.0,
  totalReviews: 41,
};

export function useGoogleReviews(): GoogleReviewSummary {
  return VERIFIED_GOOGLE_REVIEW_SUMMARY;
}
