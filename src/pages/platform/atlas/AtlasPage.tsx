import { useId, useState, useEffect, type CSSProperties } from 'react';
import { ArrowRight, ChevronDown, Database, FileSearch, FileX2, Globe, Sprout } from 'lucide-react';
import atlasHeroBg from '../../../assets/atlas/atlas-hero.avif';
import { SmartLink } from '../../../components/ui';
import { AtlasFeaturesSection } from './AtlasFeaturesSection';
import { AtlasWorkflowSection } from './AtlasWorkflowSection';
import { AtlasWorkspaceDemo } from './AtlasWorkspaceDemo';
import './atlas.css';

const HERO_WIDTH = 1920;
const HERO_HEIGHT = 1095;

const CHALLENGES = [
  {
    id: 'data-quality',
    icon: Database,
    title: 'Unreliable Datasets Undermine Sourcing Decisions',
    body: 'Demonstrating deforestation-free origins depends on accurate ground truth, yet many freely available maps are stale, coarse, or inconsistent. Relying on incomplete spatial layers creates false flags, slows supplier onboarding, and can hold up legitimate shipments.',
  },
  {
    id: 'legality-checks',
    icon: FileSearch,
    title: 'Regional Legality Checks Strain Internal Teams',
    body: 'Validating compliance with local land-use and forestry regulations requires nuanced jurisdictional knowledge. Reviewing land tenure records, permits, and harvest documentation takes more than automated rules—and gaps in review can leave organizations exposed to penalties.',
  },
  {
    id: 'fragmented-workflows',
    icon: FileX2,
    title: 'Fragmented Workflows Stall Due Diligence at Scale',
    body: 'Meeting EUDR obligations spans sourcing, legal, sustainability, and IT—yet critical plot coordinates and supplier records are often scattered across separate tools. Without a unified system, assembling evidence for Due Diligence Statements and staying audit-ready becomes a recurring bottleneck.',
  },
] as const;

const AUDIENCES = [
  {
    id: 'operators-traders',
    icon: Globe,
    title: 'EUDR Operators & Traders',
    intro: 'TierraTrace Atlas enables Operators and Traders to:',
    variant: 'light' as const,
    points: [
      {
        lead: 'Trace commodity origins with precision:',
        text: 'Access high-resolution geolocation and plot-mapping tools to verify where commodities are produced.',
      },
      {
        lead: 'Surface land-use risks early:',
        text: 'Use continuous spatial analysis to identify deforestation signals and potential sourcing risks before they escalate.',
      },
      {
        lead: 'Prepare Due Diligence Statements smoothly:',
        text: 'Organize plot coordinates, risk assessments, and supporting records for EU TRACES submissions and DDS review.',
      },
      {
        lead: 'Streamline compliance workflows:',
        text: 'Reduce manual spreadsheet reconciliation with structured supplier data collection and automated checks.',
      },
      {
        lead: 'Turn spatial data into clear reports:',
        text: 'Generate audit-ready summaries to support faster procurement and sustainability decisions.',
      },
    ],
  },
  {
    id: 'producers',
    icon: Sprout,
    title: 'Producers',
    intro: 'With TierraTrace Atlas, Producers are empowered to:',
    variant: 'mint' as const,
    points: [
      {
        lead: 'Capture plot boundaries easily:',
        text: 'Map and share accurate polygon coordinates and production site details using intuitive geospatial tools.',
      },
      {
        lead: 'Demonstrate land-use readiness:',
        text: 'Back up sourcing claims with clear spatial records aligned with EUDR requirements.',
      },
      {
        lead: 'Cut down documentation overhead:',
        text: 'Replace repetitive paperwork with structured, reusable digital records and secure data sharing.',
      },
      {
        lead: 'Collaborate directly with buyers:',
        text: 'Share plot-level updates and supporting evidence with operators and traders in one connected workspace.',
      },
      {
        lead: 'Stay prepared over time:',
        text: 'Monitor land-cover changes across sourcing areas with ongoing visibility and timely alerts.',
      },
    ],
  },
] as const;

const FAQ_LEFT = [
  {
    id: 'composite-products',
    q: 'Can TierraTrace Atlas handle products that contain multiple regulated commodities or composite products?',
    a: 'Yes. TierraTrace Atlas supports composite and multi-ingredient products by linking multiple production plots, polygons, and supplier records to a single product or shipment for structured due diligence.',
  },
  {
    id: 'deforestation-cutoff',
    q: 'How does TierraTrace Atlas detect deforestation or land-use change against the 2020 cut-off date?',
    a: 'Atlas compares historical baseline imagery from before December 31, 2020 against current high-resolution satellite and LiDAR observations to flag canopy loss, clearing, and land-cover transitions at the plot level.',
  },
  {
    id: 'transparent-risk',
    q: 'Is the risk assessment methodology transparent?',
    a: 'Yes. Every plot-level finding is backed by traceable spatial evidence, imagery dates, and clear review indicators so sustainability, procurement, and legal teams can inspect how each flag was generated.',
  },
  {
    id: 'risk-mitigation',
    q: 'What risk mitigation capabilities are included?',
    a: 'Teams can flag plots for manual review, request updated polygon coordinates or supporting legality documents from suppliers, and log mitigation actions alongside each sourcing record.',
  },
  {
    id: 'data-security',
    q: 'How do you protect supply-chain and geospatial data?',
    a: 'Plot coordinates, supplier records, and compliance evidence are protected with role-based access controls, encrypted storage and transit, and isolated workspace permissions.',
  },
  {
    id: 'onboarding-process',
    q: 'What does the onboarding process look like?',
    a: 'We start by mapping your priority commodities and existing supplier records, configure your plot-validation and due-diligence workflows, and connect your team for a guided pilot before scaling across sourcing regions.',
  },
  {
    id: 'audit-support',
    q: 'How does TierraTrace Atlas support audits and inspections?',
    a: 'Atlas organizes plot polygons, satellite change checks, supplier declarations, and review histories into structured, exportable evidence packages so your team stays ready for internal reviews and regulatory audits.',
  },
  {
    id: 'getting-started',
    q: 'How quickly can our team get started with TierraTrace Atlas?',
    a: 'Most teams begin validating initial plot datasets and supplier records within weeks, with rollout timelines tailored to the number of commodities, sourcing regions, and system integrations involved.',
  },
] as const;

const FAQ_RIGHT = [
  {
    id: 'bulk-api',
    q: 'Does TierraTrace Atlas support bulk imports and API integrations?',
    a: 'Yes. You can upload plot boundaries (GeoJSON, Shapefile, KML, CSV) and product catalogs in bulk, or connect directly via APIs for ongoing synchronization.',
  },
  {
    id: 'satellite-sources',
    q: 'What satellite and geospatial data sources do you use?',
    a: 'Atlas combines multi-spectral satellite imagery, LiDAR elevation data, and curated land-cover datasets to provide consistent, analysis-ready visibility across diverse agricultural and forestry regions.',
  },
  {
    id: 'bulk-dds',
    q: 'Can the platform prepare bulk Due Diligence Statements (DDS)?',
    a: 'Yes. Atlas structures validated plot coordinates, commodity details, and risk summaries in bulk so teams can prepare and review high-volume Due Diligence Statements efficiently.',
  },
  {
    id: 'dds-reference',
    q: 'How are DDS reference numbers tracked across our systems?',
    a: 'Reference numbers and submission records can be stored alongside each batch or shipment and exported or synced back to your ERP and procurement tools.',
  },
  {
    id: 'multi-erp',
    q: 'Can TierraTrace Atlas work across multi-ERP environments?',
    a: 'Yes. Atlas is designed to sit alongside multiple ERP, PLM, and supplier portals, normalizing product, supplier, and geolocation records into a single due-diligence layer.',
  },
  {
    id: 'supplier-onboarding',
    q: 'How does TierraTrace Atlas simplify supplier onboarding?',
    a: 'Producers and upstream suppliers can submit plot polygons and supporting documents through guided workflows with immediate geometry checks, reducing back-and-forth emails and spreadsheet errors.',
  },
  {
    id: 'other-regulations',
    q: 'Does the platform also support other sustainability frameworks like CSDDD or CBAM?',
    a: 'Yes. TierraTrace Atlas connects natively with the broader TierraTrace platform—including Digital Product Passports, End-to-End Traceability, and TierraTrace Studio—to support evolving frameworks such as ESPR, CSDDD, and CBAM.',
  },
] as const;

export default function AtlasPage() {
  useEffect(() => {
    document.title = 'TierraTrace Atlas — Geospatial Intelligence by Namo Labs';
  }, []);

  return (
    <div className="at-page">
      <AtlasHero />
      <AtlasChallengeSection />
      <AtlasWorkspaceDemo />
      <AtlasWorkflowSection />
      <AtlasAudiencesSection />
      <AtlasFeaturesSection />
      <AtlasCtaSection />
      <AtlasFaqSection />
    </div>
  );
}

/** Frame 1 — Full-bleed satellite hero with understated lime plot boundaries and left-aligned editorial copy. */
function AtlasHero() {
  return (
    <section className="at-hero" data-hero data-hero-tone="dark" aria-labelledby="at-hero-title">
      <div className="at-hero-bg" aria-hidden="true">
        <div className="at-hero-stage" style={{ '--at-ar': HERO_WIDTH / HERO_HEIGHT } as CSSProperties}>
          <img
            className="at-hero-img"
            src={atlasHeroBg}
            width={HERO_WIDTH}
            height={HERO_HEIGHT}
            alt=""
            fetchPriority="high"
          />
          <svg
            className="at-hero-plots"
            viewBox={`0 0 ${HERO_WIDTH} ${HERO_HEIGHT}`}
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Upper agricultural block outline */}
            <polygon className="at-hero-plot" points="1224,93 1727,240 1676,417 1168,294" />
            {/* Mid-right parcel outline */}
            <polygon className="at-hero-plot--subtle" points="1545,560 1649,578 1610,690 1477,650" />
            {/* Lower agricultural strip outline */}
            <polygon className="at-hero-plot" points="1390,745 1611,760 1558,998 1330,986" />
            {/* Lower-left adjacent parcel */}
            <polygon className="at-hero-plot--subtle" points="1132,858 1314,864 1292,984 1103,978" />
          </svg>
        </div>
        <div className="at-hero-scrim" />
      </div>

      <div className="at-hero-inner">
        <div className="at-hero-copy">
          <h1 id="at-hero-title" className="at-headline">
            <span>TURN GEOSPATIAL</span>
            <span>DATA INTO SUPPLY-</span>
            <span>CHAIN INTELLIGENCE</span>
          </h1>

          <p className="at-lead">
            <span>Combine satellite imagery, LiDAR and spatial analysis</span>
            <span>to understand land-use change, verify plot boundaries</span>
            <span>and assess environmental risk.</span>
          </p>

          <div className="at-actions">
            <SmartLink target="/contact?s=pilot" className="at-btn-primary">
              Request a demo
              <ArrowRight className="at-btn-arrow h-[18px] w-[18px]" aria-hidden="true" />
            </SmartLink>

            <a href="#atlas-challenge" className="at-link-explore">
              Explore Atlas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Frame 2 — Three-column EUDR challenge section on a clean green-and-white surface. */
function AtlasChallengeSection() {
  return (
    <section id="atlas-challenge" className="at-chal" aria-labelledby="at-chal-title">
      <div className="at-chal-inner">
        <header className="at-chal-head">
          <h2 id="at-chal-title" className="at-chal-title">
            Navigating <em>EUDR</em> Readiness Shouldn’t Slow You Down.
          </h2>

          <p className="at-chal-lead">
            Across global sourcing networks, fragmented records and uneven spatial data create bottlenecks that delay
            teams and raise compliance exposure.
          </p>
        </header>

        <div className="at-chal-grid">
          {CHALLENGES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.id} className="at-chal-card">
                <div className="at-chal-icon" aria-hidden="true">
                  <Icon className="h-7 w-7" strokeWidth={1.7} />
                </div>
                <h3 className="at-chal-card-title">{item.title}</h3>
                <p className="at-chal-card-body">{item.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Frame 4 — Two-column audience breakdown for EUDR Operators & Traders and Producers. */
function AtlasAudiencesSection() {
  return (
    <section className="at-aud" aria-label="Built for EUDR Operators, Traders, and Producers">
      <div className="at-aud-inner">
        <div className="at-aud-grid">
          {AUDIENCES.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.id} className={`at-aud-card at-aud-card--${card.variant}`}>
                <div className="at-aud-icon" aria-hidden="true">
                  <Icon className="h-8 w-8" strokeWidth={1.65} />
                </div>
                <h2 className="at-aud-title">{card.title}</h2>
                <p className="at-aud-intro">{card.intro}</p>
                <ul className="at-aud-list">
                  {card.points.map((pt) => (
                    <li key={pt.lead}>
                      <strong>{pt.lead}</strong> {pt.text}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Frame 4b — Rounded TierraTrace emerald-to-charcoal CTA card on a white background. */
function AtlasCtaSection() {
  return (
    <section className="at-cta" aria-labelledby="at-cta-title">
      <div className="at-cta-wrap">
        <div className="at-cta-card">
          <div className="at-cta-bg" aria-hidden="true">
            <svg className="at-cta-grid" viewBox="0 0 640 360" fill="none" preserveAspectRatio="xMaxYMid slice">
              <defs>
                <polygon id="at-cta-pent" points="7,0 13.7,4.8 11.1,12.7 2.9,12.7 0.3,4.8" />
              </defs>
              <g fill="rgba(255, 255, 255, 0.14)">
                <use href="#at-cta-pent" x="210" y="18" />
                <use href="#at-cta-pent" x="224" y="4" />
                <use href="#at-cta-pent" x="440" y="22" />
                <use href="#at-cta-pent" x="506" y="48" />
                <use href="#at-cta-pent" x="520" y="34" />
                <use href="#at-cta-pent" x="556" y="8" />
                <use href="#at-cta-pent" x="296" y="154" />
                <use href="#at-cta-pent" x="310" y="140" />
                <use href="#at-cta-pent" x="382" y="168" />
                <use href="#at-cta-pent" x="396" y="154" />
                <use href="#at-cta-pent" x="410" y="140" />
                <use href="#at-cta-pent" x="588" y="128" />
                <use href="#at-cta-pent" x="602" y="114" />
                <use href="#at-cta-pent" x="616" y="100" />
                <use href="#at-cta-pent" x="116" y="182" />
                <use href="#at-cta-pent" x="130" y="168" />
                <use href="#at-cta-pent" x="60" y="256" />
                <use href="#at-cta-pent" x="74" y="242" />
                <use href="#at-cta-pent" x="206" y="328" />
                <use href="#at-cta-pent" x="220" y="314" />
                <use href="#at-cta-pent" x="234" y="300" />
                <use href="#at-cta-pent" x="488" y="220" />
                <use href="#at-cta-pent" x="524" y="316" />
                <use href="#at-cta-pent" x="538" y="302" />
              </g>
            </svg>
          </div>

          <div className="at-cta-inner">
            <div className="at-cta-copy">
              <h2 id="at-cta-title" className="at-cta-title">
                <span>Experience What Streamlined</span>
                <span>EUDR Readiness Looks Like</span>
              </h2>
              <p className="at-cta-body">
                Whether you’re ready to launch a pilot or want to see how TierraTrace Atlas fits your sourcing
                workflows, our team makes geospatial due diligence simpler, faster, and audit-ready.
              </p>
              <div className="at-cta-actions">
                <SmartLink target="/contact" className="at-cta-btn at-cta-btn--solid">
                  Contact us
                  <ArrowRight className="at-cta-arrow h-4 w-4" aria-hidden="true" />
                </SmartLink>
                <SmartLink target="/contact?s=pilot" className="at-cta-btn at-cta-btn--ghost">
                  Request a pilot
                  <ArrowRight className="at-cta-arrow h-4 w-4" aria-hidden="true" />
                </SmartLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Frame 5 — Two-column FAQs accordion placed directly before the footer. */
function AtlasFaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_LEFT[0].id);
  const uid = useId();

  const renderColumn = (items: readonly { id: string; q: string; a: string }[]) => (
    <div className="at-faq-col">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `${uid}-q-${item.id}`;
        const panelId = `${uid}-a-${item.id}`;
        return (
          <div key={item.id} className={`at-faq-item ${isOpen ? 'is-open' : ''}`}>
            <h3 className="at-faq-q">
              <button
                id={btnId}
                type="button"
                className="at-faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{item.q}</span>
                <ChevronDown className="at-faq-chev h-5 w-5" aria-hidden="true" />
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={btnId} className="at-faq-panel">
                <p>{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="at-faq" aria-labelledby="at-faq-title">
      <div className="at-faq-inner">
        <header className="at-faq-head">
          <h2 id="at-faq-title" className="at-faq-title">
            FAQs
          </h2>
          <p className="at-faq-lead">
            Find clear answers to key questions about how TierraTrace Atlas helps teams manage EUDR due diligence,
            geospatial verification, and audit readiness.
          </p>
        </header>

        <div className="at-faq-grid">
          {renderColumn(FAQ_LEFT)}
          {renderColumn(FAQ_RIGHT)}
        </div>
      </div>
    </section>
  );
}
