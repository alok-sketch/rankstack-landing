import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { SampleReportPage } from './pages/SampleReportPage';
import { SeoGeoPage } from './pages/SeoGeoPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppShell() {
  const [auditData, setAuditData] = useState(null);
  const heroInputRef = useRef(null);
  const previewRef = useRef(null);
  const { path, navigate } = useRouter();

  const focusHeroAudit = () => {
    if (path !== '/') {
      navigate('/');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        heroInputRef.current?.focus();
      }, 120);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      heroInputRef.current?.focus();
    }, 350);
  };

  const handleAuditComplete = (result, shouldScrollToPreview = false) => {
    setAuditData(result);
    if (shouldScrollToPreview && previewRef.current) {
      previewRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
            onRunAuditClick={focusHeroAudit}
          />
        );
      case '/sample-report':
        return <SampleReportPage onRunAuditClick={focusHeroAudit} />;
      case '/seo-geo':
        return <SeoGeoPage onRunAuditClick={focusHeroAudit} />;
      case '/pricing':
        return <PricingPage onRunAuditClick={focusHeroAudit} />;
      case '/about':
        return <AboutPage onRunAuditClick={focusHeroAudit} />;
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
      <Navbar onRunAuditClick={focusHeroAudit} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
