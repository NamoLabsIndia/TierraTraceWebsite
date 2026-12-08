import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Nav } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { ScrollManager } from './components/layout/ScrollManager';
import Home from './pages/home/Home';
// Every other route loads on demand so the first visit doesn't download all product demos.
const AtlasPage = lazy(() => import('./pages/platform/atlas/AtlasPage'));
const StudioPage = lazy(() => import('./pages/platform/studio/StudioPage'));
const PassportPage = lazy(() => import('./pages/platform/passport/PassportPage'));
const TracePage = lazy(() => import('./pages/platform/trace/TracePage'));
const CarbonPage = lazy(() => import('./pages/platform/carbon/CarbonPage'));
const VerifyPage = lazy(() => import('./pages/platform/verify/VerifyPage'));
const InsightsPage = lazy(() => import('./pages/platform/insights/InsightsPage'));
const ConnectPage = lazy(() => import('./pages/platform/connect/ConnectPage'));
const ContactPage = lazy(() => import('./pages/contact/ContactPage'));
const InsightPostPage = lazy(() => import('./pages/insights/InsightPostPage'));
const InsightsIndexPage = lazy(() => import('./pages/insights/InsightsIndexPage'));
const InsightArticlePage = lazy(() => import('./pages/insights/InsightArticlePage'));
const SupportPage = lazy(() => import('./pages/support/SupportPage'));
const HelpCenterPage = lazy(() => import('./pages/support/HelpCenterPage'));
const HelpArticlePage = lazy(() => import('./pages/support/HelpArticlePage'));
const DocsPage = lazy(() => import('./pages/support/DocsPage'));
const LegalPage = lazy(() => import('./pages/support/LegalPage'));
const CreditsPage = lazy(() => import('./pages/CreditsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const NewsroomPage = lazy(() => import('./pages/NewsroomPage'));

export default function App() {
  return (
    <div className="tt-wash min-h-screen">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-tt-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* full-screen placeholder keeps the footer below the fold until the page arrives (no layout shift) */}
        <Suspense fallback={<div className="min-h-screen" aria-busy />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/platform/atlas" element={<AtlasPage />} />
            <Route path="/platform/studio" element={<StudioPage />} />
            <Route path="/platform/passport" element={<PassportPage />} />
            <Route path="/solutions/digital-product-passport" element={<Navigate to="/platform/passport" replace />} />
            <Route path="/platform/trace" element={<TracePage />} />
            <Route path="/platform/carbon" element={<CarbonPage />} />
            <Route path="/platform/verify" element={<VerifyPage />} />
            <Route path="/platform/insights" element={<InsightsPage />} />
            <Route path="/platform/connect" element={<ConnectPage />} />
            <Route path="/insights" element={<InsightsIndexPage />} />
            <Route path="/insights/:slug" element={<InsightPostPage />} />
            <Route path="/insights/:category/:article" element={<InsightArticlePage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/help" element={<HelpCenterPage />} />
            <Route path="/help/:slug" element={<HelpArticlePage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/docs/:slug" element={<DocsPage />} />
            <Route path="/privacy" element={<LegalPage key="privacy" which="privacy" />} />
            <Route path="/terms" element={<LegalPage key="terms" which="terms" />} />
            <Route path="/credits" element={<CreditsPage />} />
            <Route path="/newsroom" element={<NewsroomPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
