import { Hero } from '../components/Hero';
import { ProblemSection } from '../components/ProblemSection';
import { HowItWorks } from '../components/HowItWorks';
import { FeaturesBento } from '../components/FeaturesBento';
import { SampleReport } from '../components/SampleReport';
import { SeoGeoSection } from '../components/SeoGeoSection';
import { Pricing } from '../components/Pricing';
import { FaqSection } from '../components/FaqSection';
import { FinalCta } from '../components/FinalCta';
import { usePageMeta } from '../lib/usePageMeta';

export function HomePage({ auditData, heroInputRef, previewRef, onAuditComplete, onRunAuditClick }) {
  usePageMeta({
    title: 'RankStack — Find the gaps. Fix what matters first.',
    description:
      'Compare your page with competitors across SEO and AI search (GEO) and get a prioritised fix list.',
    path: '/',
  });

  return (
    <>
      <Hero
        auditData={auditData}
        heroInputRef={heroInputRef}
        previewRef={previewRef}
        onAuditComplete={(res) => onAuditComplete(res, false)}
      />
      <ProblemSection />
      <HowItWorks />
      <FeaturesBento />
      <SampleReport />
      <SeoGeoSection />
      <Pricing onRunAuditClick={onRunAuditClick} />
      <FaqSection />
      <FinalCta onAuditComplete={(res) => onAuditComplete(res, true)} />
    </>
  );
}

