import React, { useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import { DynamicBackground } from './components/DynamicBackground';
import { AuthProvider } from './context/AuthContext';


// Lazy Load Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Gallery from './pages/DesignInspirationsPage';

// Lazy Load Pages (Lower priority/Utility)
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const BookConsultation = lazy(() => import('./pages/BookConsultation'));
const Estimate = lazy(() => import('./pages/Estimate'));
const AITools = lazy(() => import('./pages/AITools'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const Login = lazy(() => import('./pages/Login'));
const Account = lazy(() => import('./pages/Account'));
const LocationLanding = lazy(() => import('./pages/LocationLanding'));
const MumbaiLanding = lazy(() => import('./pages/MumbaiLanding'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const NotFound = lazy(() => import('./pages/NotFound'));
// Admin Pages
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const AdminBootstrap = lazy(() => import('./pages/admin/AdminBootstrap'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminLeads = lazy(() => import('./pages/admin/Leads'));
const AdminLeadDetails = lazy(() => import('./pages/admin/LeadDetails'));
const AdminProjects = lazy(() => import('./pages/admin/Projects'));
const AdminProjectForm = lazy(() => import('./pages/admin/ProjectForm'));
const AdminFinancials = lazy(() => import('./pages/admin/Financials'));
const AdminContent = lazy(() => import('./pages/admin/Content'));
const AdminTeam = lazy(() => import('./pages/admin/Team'));
const AdminServices = lazy(() => import('./pages/admin/Services'));
const AdminSettings = lazy(() => import('./pages/admin/Settings'));
const AdminChatInquiries = lazy(() => import('./pages/admin/ChatInquiries'));
const AdminCallLogs = lazy(() => import('./pages/admin/CallLogs'));
const AdminMediaLibrary = lazy(() => import('./pages/admin/MediaLibrary'));
const AppearanceSettings = lazy(() => import('./pages/admin/AppearanceSettings'));
const AdminInspirations = lazy(() => import('./pages/admin/InspirationManager'));
const InspirationDetail = lazy(() => import('./pages/InspirationDetail'));
const GalleryMediaDetail = lazy(() => import('./pages/GalleryMediaDetail'));

// Admin Staff Management Pages
const AdminStaffDirectory = lazy(() => import('./pages/admin/staff/StaffDirectory'));
const AdminAttendance = lazy(() => import('./pages/admin/staff/Attendance'));
const AdminSalary = lazy(() => import('./pages/admin/staff/Salary'));
const AdminAdvances = lazy(() => import('./pages/admin/staff/Advances'));
const AdminSiteAllocation = lazy(() => import('./pages/admin/staff/SiteAllocation'));
const AdminReports = lazy(() => import('./pages/admin/staff/Reports'));
const AdminExpenses = lazy(() => import('./pages/admin/staff/Expenses'));
const AdminBulkImport = lazy(() => import('./pages/admin/staff/BulkImport'));

import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import CustomCursor from './components/luxury/CustomCursor';
import PremiumLoader from './components/luxury/PremiumLoader';
import MobileStickyCTA from './components/luxury/MobileStickyCTA';
import FloatingWhatsApp from './components/luxury/FloatingWhatsApp';

import { COMPANY_NAME } from './constants';
import { useCompanyData, normalizeBrandText } from './hooks/useCompanyData';
import { motion, AnimatePresence } from 'framer-motion';
import { SmoothScroll, useLenis } from './components/luxury/SmoothScroll';
import GlobalScrollEffects from './components/luxury/GlobalScrollEffects';
import CinematicOverlay from './components/luxury/CinematicOverlay';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { PerformanceProvider } from './context/PerformanceContext';
import { ToastProvider } from './context/ToastContext';
import { db, analytics } from './lib/firebase';
import { logEvent } from 'firebase/analytics';
import { doc, onSnapshot } from 'firebase/firestore';


// Listen for chunk load errors and force a refresh
const ChunkErrorListener = ({ children }: { children: React.SuspenseProps['children'] }) => {
  useEffect(() => {
    const handleError = (error: ErrorEvent | PromiseRejectionEvent) => {
      const message = 'message' in error ? error.message : (error as any).reason?.message;
      if (
        message?.includes('Failed to fetch dynamically imported module') ||
        message?.includes('error loading dynamically imported module') ||
        message?.includes('Importing a module script failed')
      ) {
        console.warn('Chunk loading failed. Forcing a hard reload to sync with new deployment...');
        window.location.reload();
      }
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleError);
    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleError);
    };
  }, []);

  return <>{children}</>;
};

// Scroll to top on route change or handle hash anchor navigation smoothly
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    // Check if there is a hash (anchor) in the URL
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          if (lenis) {
            lenis.scrollTo(element, { offset: -80, duration: 1.2 });
          } else {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, 150);
      return () => clearTimeout(timer);
    } else {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }
    }
  }, [pathname, hash, lenis]);

  return null;
};

// Loading Component
const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] w-full">
    <div className="w-12 h-12 border-4 border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin"></div>
  </div>
);


const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [isInitialLoading, setIsInitialLoading] = useState(() => {
    return !sessionStorage.getItem('styled_spaces_loaded');
  });
  const { name } = useCompanyData();
 
  useEffect(() => {
    if (isInitialLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isInitialLoading]);

  const handleLoadingComplete = () => {
    setIsInitialLoading(false);
    sessionStorage.setItem('styled_spaces_loaded', 'true');
  };

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'master'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.siteTitle) document.title = normalizeBrandText(data.siteTitle, 'Styled Spaces');
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (analytics && !isAdminRoute) {
      try {
        logEvent(analytics, 'page_view', {
          page_path: location.pathname + location.search,
          page_title: document.title,
        });
      } catch {}
    }
  }, [location.pathname, location.search, isAdminRoute]);

  // Track the last opened gallery, service, or project page so the image viewer back button returns to it
  useEffect(() => {
    const isMediaViewer =
      location.pathname.startsWith('/gallery/item') ||
      location.pathname.startsWith('/gallery/media');
    if (
      !isMediaViewer &&
      (location.pathname.startsWith('/services') ||
        location.pathname.startsWith('/gallery') ||
        location.pathname.startsWith('/projects'))
    ) {
      sessionStorage.setItem('last_opened_service_page', location.pathname + location.search);
    }
  }, [location.pathname, location.search]);

  return (
    <>
      <AnimatePresence>
        {isInitialLoading && (
          <PremiumLoader onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>
      <div className="flex flex-col min-h-screen relative">
      <DynamicBackground />

      {!isAdminRoute && <CustomCursor />}
      <GlobalScrollEffects />
      {!isAdminRoute && <CinematicOverlay />}
      {!isAdminRoute && <Header />}

      <main className="flex-grow overflow-x-hidden">
        <div key={location.pathname} className="page-transition">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:id" element={<ServiceDetail />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/portfolio" element={<Navigate to="/projects" replace />} />
              <Route path="/book-consultation" element={<BookConsultation />} />
              <Route path="/consultation" element={<Navigate to="/book-consultation" replace />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/gallery/:category" element={<Gallery />} />
              <Route path="/gallery/item/:itemId" element={<InspirationDetail />} />
              <Route path="/gallery/media" element={<GalleryMediaDetail />} />
              <Route path="/case-study/:id" element={<CaseStudy />} />
              <Route path="/estimate" element={<Estimate />} />
              <Route path="/ai-tools" element={<AITools />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/interior-designer-mumbai" element={<MumbaiLanding />} />
              <Route path="/locations/:locationName" element={<LocationLanding />} />
              <Route path="/interior-designers-:locationName" element={<LocationLanding />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/terms-and-conditions" element={<Navigate to="/terms" replace />} />
              <Route path="/privacy-policy" element={<Privacy />} />
              <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
              <Route path="/sitemap" element={<Sitemap />} />
              <Route path="/login" element={<Login />} />
              <Route path="/account" element={<Account />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/bootstrap" element={<AdminBootstrap />} />

              <Route path="/admin" element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }>
                <Route index element={<AdminDashboard />} />
                <Route path="dashboard" element={<Navigate to="/admin" replace />} />
                <Route path="leads" element={<AdminLeads />} />
                <Route path="leads/:id" element={<AdminLeadDetails />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="projects/new" element={<AdminProjectForm />} />
                <Route path="projects/edit/:id" element={<AdminProjectForm />} />
                <Route path="financials" element={<AdminFinancials />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="services/:id" element={<AdminServices />} />
                <Route path="team" element={<AdminTeam />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="chat-inquiries" element={<AdminChatInquiries />} />
                <Route path="appearance" element={<AppearanceSettings />} />
                <Route path="call-logs" element={<AdminCallLogs />} />
                <Route path="media" element={<AdminMediaLibrary />} />
                <Route path="inspirations" element={<AdminInspirations />} />
                
                {/* Staff Module Routes */}
                <Route path="staff" element={<AdminStaffDirectory />} />
                <Route path="staff/attendance" element={<AdminAttendance />} />
                <Route path="staff/salary" element={<AdminSalary />} />
                <Route path="staff/advances" element={<AdminAdvances />} />
                <Route path="staff/site-allocation" element={<AdminSiteAllocation />} />
                <Route path="staff/reports" element={<AdminReports />} />
                <Route path="staff/expenses" element={<AdminExpenses />} />
                <Route path="staff/import" element={<AdminBulkImport />} />
              </Route>

              {/* Legacy Routes - Redirect */}
              <Route path="/admin-portal" element={<Navigate to="/admin/login" replace />} />
              <Route path="/admin-dashboard" element={<Navigate to="/admin/dashboard" replace />} />

              {/* 404 Fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && !location.pathname.startsWith('/gallery/item') && !location.pathname.startsWith('/gallery/media') && <MobileStickyCTA />}
      {!isAdminRoute && <FloatingWhatsApp />}
    </div>
    </>
  );
};

const App: React.FC = () => {
  return (
    <PerformanceProvider>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <Router>
              <ScrollToTop />
              <SmoothScroll>
                <ChunkErrorListener>
                  <AppContent />
                </ChunkErrorListener>
              </SmoothScroll>
            </Router>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </PerformanceProvider>
  );
};

export default App;
