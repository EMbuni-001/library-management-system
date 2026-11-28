
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../utils/api';
import AddToReadingListButton from '../components/AddToReadingListButton';

// Helper function to render star icons based on the numeric rating
function renderStars(rating) {
  const stars = [];
  const numericRating = Number(rating) || 0;
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span
        key={i}
        className={`text-lg ${
          i <= numericRating ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'
        }`}
        aria-hidden="true"
      >
        ★
      </span>
    );
  }
  return stars;
}

// Number of reviews shown before the "Show all" toggle appears
const INITIAL_REVIEW_COUNT = 3;

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAllReviews, setShowAllReviews] = useState(false);

  useEffect(() => {
    // If the visitor clicks between books quickly, this flag lets us
    // ignore the response from the request we no longer care about.
    let active = true;
    async function fetchBook() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/books/${id}`);
        if (active) {
          setBook(response.data);
          // Reset the review toggle when switching between books
          setShowAllReviews(false);
        }
      } catch (err) {
        if (active) {
          setError('Could not load this book. It may have been removed.');
          setBook(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    fetchBook();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
          <div className="h-8 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-4 h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-8 h-24 w-full rounded bg-slate-100 dark:bg-slate-700/50" />
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-base text-red-600 dark:text-red-400">
          {error || 'Book not found.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:bg-teal-500 dark:hover:bg-teal-600 dark:focus-visible:ring-offset-slate-900"
        >
          Back to catalog
        </Link>
      </div>
    );
  }

  // Prevent repeated reviews by filtering for unique IDs
  const uniqueReviews = book.reviews.filter(
    (review, index, self) => index === self.findIndex((r) => r.id === review.id)
  );

  // Determine which reviews to display based on toggle state
  const hasMoreReviews = uniqueReviews.length > INITIAL_REVIEW_COUNT;
  const displayedReviews = hasMoreReviews && !showAllReviews
    ? uniqueReviews.slice(0, INITIAL_REVIEW_COUNT)
    : uniqueReviews;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        to="/"
        className="inline-flex items-center text-sm font-medium text-teal-700 underline-offset-2 transition-colors duration-200 hover:text-teal-800 hover:underline dark:text-teal-400 dark:hover:text-teal-300"
      >
        Back to catalog
      </Link>
      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-200 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight text-teal-700 dark:text-teal-400 sm:text-3xl">
          {book.title}
        </h1>
        <p className="mt-2 text-base text-slate-700 dark:text-slate-300 sm:text-lg">
          by {book.author}
        </p>
        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-100 py-6 dark:border-slate-700 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Genre
            </dt>
            <dd className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              {book.genre?.name || 'Uncategorised'}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              ISBN
            </dt>
            <dd className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              {book.isbn}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Total copies
            </dt>
            <dd className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              {book.totalCopies}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Available copies
            </dt>
            <dd className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              {book.availableCopies}
            </dd>
          </div>
        </dl>
        {book.description && (
          <p className="mt-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            {book.description}
          </p>
        )}
        <div className="mt-8">
          <AddToReadingListButton book={book} className="w-full sm:w-auto" />
        </div>
        {uniqueReviews.length > 0 ? (
          <section className="mt-10 border-t border-slate-100 pt-6 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-teal-700 dark:text-teal-400">
              Reviews ({uniqueReviews.length})
            </h2>
            {/* aria-live announces list changes to screen readers */}
            <ul
              className="mt-4 space-y-4"
              aria-live="polite"
              id="reviews-list"
            >
              {displayedReviews.map((review) => (
                <li
                  key={review.id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors duration-200 dark:border-slate-700 dark:bg-slate-900/40"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex">{renderStars(review.rating)}</div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      ({review.rating}/5)
                    </span>
                  </div>
                  {review.comment && (
                    <p className="mt-2 text-sm italic text-slate-700 dark:text-slate-300">
                      "{review.comment}"
                    </p>
                  )}
                </li>
              ))}
            </ul>
            {/* Toggle button only appears when there are more than 3 reviews */}
            {hasMoreReviews && (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllReviews((prev) => !prev)}
                  aria-expanded={showAllReviews}
                  aria-controls="reviews-list"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-200 hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-600 dark:text-slate-300 dark:hover:border-teal-500 dark:hover:bg-slate-700 dark:hover:text-teal-300"
                >
                  {showAllReviews ? (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Show fewer reviews
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Show all reviews
                    </>
                  )}
                </button>
              </div>
            )}
          </section>
        ) : (
          <section className="mt-10 border-t border-slate-100 pt-6 dark:border-slate-700 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No reviews yet. Be the first to share your thoughts!
            </p>
          </section>
        )}
      </article>
    </div>
  );
}

export default BookDetail;