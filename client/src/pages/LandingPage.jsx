
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';
import api from '../utils/api';

function LandingPage() {
  const { isAuthenticated } = useAuth();
  const { count } = useReadingList();
  const [books, setBooks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await api.get('/books', { params: { limit: 12 } });
        const fetchedBooks = response.data?.data || response.data || [];
        setBooks(fetchedBooks);
      } catch (error) {
        console.error('Failed to fetch featured books:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchBooks();
  }, []);

  useEffect(() => {
    if (books.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.min(5, books.length));
    }, 5000);
    return () => clearInterval(interval);
  }, [books.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.min(5, books.length));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.min(5, books.length)) % Math.min(5, books.length));
  };

  const carouselBooks = books.slice(0, 5);
  const upcomingBooks = books.slice(5, 12);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="animate-pulse text-teal-600 dark:text-teal-400 font-medium">Loading library...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            Welcome to Your Library
          </h1>
          <p className="text-lg sm:text-xl text-teal-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover your next great read, manage your personal collection, and reserve quiet study spaces effortlessly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* FIXED: Points to "/" (the catalog) instead of "/catalog" */}
            <Link
              to="/"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-teal-800 font-semibold rounded-lg shadow-md hover:bg-teal-50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Browse Catalog
            </Link>
            <Link
              to="/reading-list"
              className="inline-flex items-center justify-center px-8 py-3 bg-teal-600 text-white font-semibold rounded-lg border-2 border-teal-500 shadow-md hover:bg-teal-500 hover:border-teal-400 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              My Reading List ({count})
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Book Carousel */}
      {carouselBooks.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 text-center">
            Featured This Week
          </h2>
          
          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl shadow-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {carouselBooks.map((book) => (
                  <div key={book.id} className="w-full flex-shrink-0 p-6 sm:p-10">
                    <div className="flex flex-col sm:flex-row items-center gap-8">
                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="text-2xl sm:text-3xl font-bold text-teal-700 dark:text-teal-400 mb-2">
                          {book.title}
                        </h3>
                        <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                          by {book.author}
                        </p>
                        {book.genre?.name && (
                          <span className="inline-block px-3 py-1 text-xs font-semibold text-teal-700 bg-teal-100 dark:text-teal-300 dark:bg-teal-900/40 rounded-full mb-4">
                            {book.genre.name}
                          </span>
                        )}
                        {book.description && (
                          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                            {book.description}
                          </p>
                        )}
                        <Link
                          to={`/books/${book.id}`}
                          className="inline-flex items-center px-6 py-2.5 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                        >
                          View Details
                        </Link>
                      </div>
                      <div className="w-40 h-56 sm:w-48 sm:h-64 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg shadow-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-20 h-20 text-white opacity-80" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Controls */}
            {carouselBooks.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 p-3 rounded-full shadow-lg hover:bg-teal-50 dark:hover:bg-slate-600 hover:text-teal-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  aria-label="Previous book"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 p-3 rounded-full shadow-lg hover:bg-teal-50 dark:hover:bg-slate-600 hover:text-teal-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  aria-label="Next book"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {carouselBooks.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-teal-600 dark:bg-teal-400 w-8'
                      : 'bg-slate-300 dark:bg-slate-600 w-2 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Books Grid */}
      {upcomingBooks.length > 0 && (
        <section className="container mx-auto px-4 py-16 bg-white dark:bg-slate-800/50 border-y border-slate-200 dark:border-slate-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 text-center">
            Upcoming & New Arrivals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {upcomingBooks.map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
                className="group block p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 line-clamp-2 transition-colors">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  by {book.author}
                </p>
                {book.genre?.name && (
                  <p className="mt-2 text-xs font-medium text-teal-600 dark:text-teal-400 uppercase tracking-wide">
                    {book.genre.name}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Quick Actions Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 text-center">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* FIXED: Points to "/" (the catalog) instead of "/catalog" */}
          <Link 
            to="/" 
            className="group flex flex-col items-center text-center p-8 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            <div className="w-16 h-16 mb-4 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center group-hover:bg-teal-200 dark:group-hover:bg-teal-800/50 transition-colors duration-200">
              <svg className="w-8 h-8 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              Browse Catalog
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Explore our extensive collection of books
            </p>
          </Link>

          <Link 
            to="/reading-list" 
            className="group flex flex-col items-center text-center p-8 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            <div className="w-16 h-16 mb-4 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center group-hover:bg-teal-200 dark:group-hover:bg-teal-800/50 transition-colors duration-200">
              <svg className="w-8 h-8 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              Reading List
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              {count} {count === 1 ? 'book' : 'books'} saved for later
            </p>
          </Link>

          {!isAuthenticated ? (
            <Link 
              to="/register" 
              className="group flex flex-col items-center text-center p-8 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-16 h-16 mb-4 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center group-hover:bg-teal-200 dark:group-hover:bg-teal-800/50 transition-colors duration-200">
                <svg className="w-8 h-8 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                Join Now
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Create your free account today
              </p>
            </Link>
          ) : (
            <Link 
              to="/bookings" 
              className="group flex flex-col items-center text-center p-8 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-16 h-16 mb-4 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center group-hover:bg-teal-200 dark:group-hover:bg-teal-800/50 transition-colors duration-200">
                <svg className="w-8 h-8 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                Book a Space
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Reserve a quiet study room or booth
              </p>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

export default LandingPage;