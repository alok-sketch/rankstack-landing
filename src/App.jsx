import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { RouterProvider, useRouter } from './lib/router';
import { saveStoredAudit } from './lib/auditStore';
import { HomePage } from './pages/HomePage';
import { AppPage } from './pages/AppPage';
import { SampleReportPage } from './pages/SampleReportPage';
import { SeoGeoPage } from './pages/SeoGeoPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { VisibilityGuidePage } from './pages/VisibilityGuidePage';
import { SeoChecklistPage } from './pages/SeoChecklistPage';
import { AiCrawlersPage } from './pages/AiCrawlersPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppShell() {
  const [auditData, setAuditData] = useState(null);
  const [latestLiveAudit, setLatestLiveAudit] = useState(null);
  const heroInputRef = useRef(null);
  const previewRef = useRef(null);
  const { path, navigate } = useRouter();

  const handleRunAuditClick = () => {
    if (path === '/') {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setTimeout(() => {
        heroInputRef.current?.focus();
      }, 300);
      return;
    }
    navigate('/app');
  };

  const handleAuditComplete = (result) => {
    setAuditData(result);
    if (result?.audit) {
      saveStoredAudit(result.audit);
      setLatestLiveAudit(result.audit);
      navigate('/app');
    }
  };

  const renderPage = () => {
    switch (path) {
      case '/':
        return (
          <HomePage
            auditData={auditData}
            heroInputRef={heroInputRef}
            previewRef={previewRef}
            onAuditComplete={handleAuditComplete}
            onRunAuditClick={handleRunAuditClick}
          />
        );
      case '/app':
        return <AppPage initialAudit={latestLiveAudit} />;
      case '/sample-report':
        return <SampleReportPage onRunAuditClick={() => navigate('/app')} />;
      case '/seo-geo':
        return <SeoGeoPage onRunAuditClick={() => navigate('/app')} />;
      case '/visibility-guide':
        return <VisibilityGuidePage onRunAuditClick={() => navigate('/app')} />;
      case '/seo-checklist':
        return <SeoChecklistPage onRunAuditClick={() => navigate('/app')} />;
      case '/ai-crawlers':
        return <AiCrawlersPage onRunAuditClick={() => navigate('/app')} />;
      case '/pricing':
        return <PricingPage onRunAuditClick={() => navigate('/app')} />;
      case '/about':
        return <AboutPage onRunAuditClick={() => navigate('/app')} />;
      case '/contact':
        return <ContactPage />;
      case '/privacy':
        return <PrivacyPage />;
      case '/terms':
        return <TermsPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#18181B]">
      <Navbar onRunAuditClick={handleRunAuditClick} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default function App({ initialPath = '/', initialSearch = '' }) {
  return (
    <RouterProvider initialPath={initialPath} initialSearch={initialSearch}>
      <AppShell />
    </RouterProvider>
  );
}
