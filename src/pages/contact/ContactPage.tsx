import { usePageMeta } from '../../lib/usePageMeta';
import { Contact, Pilot } from '../home/PilotContact';

/** Contact + pilot programme, in the homepage's editorial design; the form fields are unchanged. */
export default function ContactPage() {
  usePageMeta({
    title: 'Contact — TierraTrace',
    description: 'Talk to the TierraTrace team, or apply for a pilot programme for digital product passports, traceability and sustainability reporting.',
    path: '/contact',
  });
  return (
    <>
      <Contact />
      <Pilot />
    </>
  );
}
