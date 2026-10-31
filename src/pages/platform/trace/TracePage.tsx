import { Hero } from './Hero';
import { RecallSection } from './RecallSection';
import { EvidencePanel } from './EvidencePanel';
import { Features } from './Features';
import { CTA } from '../../../components/Closing';
import { usePageMeta } from '../../../lib/usePageMeta';

export default function TracePage() {
  usePageMeta({
    title: 'TierraTrace Trace — End-to-end traceability',
    description: 'Connect product and material journeys across suppliers, manufacturing, distribution and downstream stakeholders.',
    path: '/platform/trace',
  });
  return (
    <>
      <Hero />
      <RecallSection />
      <EvidencePanel />
      <Features />
      <CTA />
    </>
  );
}
