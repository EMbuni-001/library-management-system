
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useEffect, useState } from 'react';
import api from '../utils/api';

function LandingPage() {
  const { isAuthenticated } = useAuth();
  const { recentlyViewed, clearRecentlyViewed } = useRecentlyViewed();
  const [popularBooks, setPopularBooks] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeaturedBooks() {
      try {
        const response = await api.get('/books', { params: { limit: 10 } });
        const books = response.data?.data || response.data || [];
        
        setNewArrivals(books.slice(0, 5));
        
        const shuffled = [...books].sort(() => 0.5 - Math.random());
        setPopularBooks(shuffled.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch featured books:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchFeaturedBooks();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <section className="bg-gradient-to-br from-teal-600 to-teal-700 dark:from-teal-800 dark:to-teal-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4 sm:text-5xl">
            Welcome to the Library Management System
          </h1>
          <p className="text-lg mb-8 text-teal-50 dark:text-teal-100">
            Browse our catalog, manage your reading list, and reserve study spaces — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Browse Catalog button now links to / (the actual catalog) */}
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-teal-700 font-semibold rounded-lg hover:bg-teal-50 transition-colors duration-200"
            >
              Browse Catalog
            </Link>
            <Link
              to="/reading-list"
              className="inline-flex items-center justify-center px-6 py-3 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-400 transition-colors duration-200 border-2 border-white"
            >
              View Reading List
            </Link>
          </div>
        </div>
      </section>

      {recentlyViewed.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-400">
              Recently Viewed
            </h2>
            <button
              onClick={clearRecentlyViewed}
              className="text-sm text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline underline-offset-2 transition-colors duration-200"
            >
              Clear
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {recentlyViewed.map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-md transition-all duration-200 group"
              >
                <h3 className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-teal-700 dark:group-hover:text-teal-400 line-clamp-2 transition-colors duration-200">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                  {book.author}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {!loading && popularBooks.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12 bg-white dark:bg-slate-800 transition-colors duration-200">
          <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-400 mb-6">
            Popular This Week
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {popularBooks.map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50 p-4 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-md transition-all duration-200 group"
              >
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-teal-700 dark:group-hover:text-teal-400 line-clamp-2 transition-colors duration-200">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  by {book.author}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
                  {book.genre?.name || 'Uncategorized'}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {!loading && newArrivals.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-400 mb-6">
            New Arrivals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {newArrivals.map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-md transition-all duration-200 group"
              >
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-teal-700 dark:group-hover:text-teal-400 line-clamp-2 transition-colors duration-200">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  by {book.author}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
                  {book.genre?.name || 'Uncategorized'}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {!isAuthenticated && (
        <section className="max-w-4xl mx-auto px-4 py-12 text-center">
          <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-400 mb-4">
              Ready to get started?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Create an account to save books to your reading list, borrow books, and reserve study spaces.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors duration-200"
            >
              Create Account
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default LandingPage;