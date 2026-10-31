import { usePageMeta } from '../../lib/usePageMeta';
import { LandingHero } from './LandingHero';
import { AboutSection } from './sections/AboutSection';
import { MissionSection } from './sections/MissionSection';
import { SolutionsSection } from './sections/SolutionsSection';
import { ApproachSection } from './sections/ApproachSection';
import { InsightsSection } from './sections/InsightsSection';
import { StandardsSection } from './sections/StandardsSection';
import { ComplianceSection } from './sections/ComplianceSection';
import './sections/sections.css';

/** Homepage: hero, then the editorial sections (header, footer + closing CTA come from the app shell). */
export default function Home() {
  usePageMeta({
    title: 'TierraTrace — Digital Product Passports, Traceability & Sustainability Intelligence',
    description:
      'A unified platform to create digital product passports, enable end-to-end traceability and unlock sustainability intelligence.',
    path: '/',
  });
  return (
    <>
      <LandingHero />
      <AboutSection />
      <MissionSection />
      <SolutionsSection />
      <ApproachSection />
      <ComplianceSection />
      <StandardsSection />
      <InsightsSection />
    </>
  );
}
