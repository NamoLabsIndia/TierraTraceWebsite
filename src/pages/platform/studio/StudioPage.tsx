import { CTA } from '../../../components/Closing';
import { usePageMeta } from '../../../lib/usePageMeta';
import { StudioHero } from './StudioHero';
import { StudioWorkspaceSection } from './StudioWorkspaceSection';
import { StudioAudiencesSection, StudioCapabilitiesSection, StudioFrameworksSection } from './StudioSections';

export default function StudioPage() {
  usePageMeta({
    title: 'TierraTrace Studio — AI Compliance & Reporting Canvas',
    description: 'A simple 6-step procedure for all companies to collect, analyse, report and comply with global sustainability standards.',
    path: '/platform/studio',
  });

  return (
    <>
      <StudioHero />
      <StudioFrameworksSection />
      <StudioCapabilitiesSection />
      <StudioWorkspaceSection />
      <StudioAudiencesSection />
      <CTA />
    </>
  );
}
