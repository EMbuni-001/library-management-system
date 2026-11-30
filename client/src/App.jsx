
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ReadingListProvider } from './context/ReadingListContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import MyBorrowsPage from './pages/MyBorrowsPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminBorrowRequests from './pages/AdminBorrowRequests';
import AdminBookings from './pages/AdminBookings';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ErrorBoundary>
          <AuthProvider>
            <ReadingListProvider>
              <RecentlyViewedProvider>
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-teal-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
                >
                  Skip to main content
                </a>
                
                <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200 flex flex-col">
                  <Navbar />
                  
                  <main id="main-content" className="container mx-auto px-4 py-8 flex-1">
                    <Routes>
                      {/* ASSIGNMENT DELIVERABLE: HomePage (catalog) at root, also serves as Home */}
                      <Route path="/" element={<HomePage />} />
                      
                      {/* ENHANCEMENT: Dedicated landing page with hero, carousel, and quick actions */}
                      <Route path="/landing" element={<LandingPage />} />
                      
                      {/* Other routes */}
                      <Route path="/books/:id" element={<BookDetail />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />
                      <Route path="/reading-list" element={<ReadingListPage />} />
                      
                      <Route
                        path="/bookings"
                        element={
                          <ProtectedRoute>
                            <SpaceBookingPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/my-borrows"
                        element={
                          <ProtectedRoute>
                            <MyBorrowsPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/my-bookings"
                        element={
                          <ProtectedRoute>
                            <MyBookingsPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/admin/dashboard"
                        element={
                          <ProtectedRoute>
                            <AdminDashboard />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/admin/borrow-requests"
                        element={
                          <ProtectedRoute>
                            <AdminBorrowRequests />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/admin/bookings"
                        element={
                          <ProtectedRoute>
                            <AdminBookings />
                          </ProtectedRoute>
                        }
                      />

                      {/* 404 catch-all */}
                      <Route
                        path="*"
                        element={
                          <div className="text-center py-16">
                            <h1 className="text-2xl font-bold text-teal-700 dark:text-teal-400 mb-2">
                              Page not found
                            </h1>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">
                              The page you're looking for doesn't exist.
                            </p>
                            <a
                              href="/"
                              className="bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 inline-block"
                            >
                              Return to catalog
                            </a>
                          </div>
                        }
                      />
                    </Routes>
                  </main>

                  {/* Global Footer */}
                  <footer className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-6 transition-colors duration-200">
                    <p className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-600 dark:text-slate-400">
                      Need help? Contact the library team at{' '}
                      <a 
                        href="mailto:library@example.com" 
                        className="text-teal-600 dark:text-teal-400 hover:underline font-medium"
                      >
                        library@example.com
                      </a>
                    </p>
                  </footer>
                </div>
              </RecentlyViewedProvider>
            </ReadingListProvider>
          </AuthProvider>
        </ErrorBoundary>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;