import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import atlasAfterImg from '../../../assets/atlas/atlas-after.webp';
import { SmartLink } from '../../../components/ui';
import './atlas-features.css';

const FEATURES = [
  {
    id: 'supplier-intake',
    title: 'Guided Supplier Data Intake',
    body: 'Bring upstream producers and traders onto structured intake workflows with zero friction. Gather plot polygons, tenure records, and sourcing declarations in one secure place—with built-in geometry validation at upload.',
    preview: 'map' as const,
  },
  {
    id: 'dds-traces',
    title: 'Due Diligence & TRACES Workflows',
    body: 'Assemble, validate, and track Due Diligence Statements without spreadsheet bottlenecks. Organize batch-level geolocation evidence and reference numbers for smooth EU TRACES reporting across sourcing regions.',
    preview: 'dds' as const,
  },
  {
    id: 'legality-review',
    title: 'Structured Legality Verification',
    body: 'Evaluate land titles, forestry permits, and regional compliance records through traceable review workflows. Every decision and supporting document is logged and exportable to back up supplier due diligence.',
    preview: 'legal' as const,
  },
  {
    id: 'erp-api',
    title: 'Seamless ERP & API Connectivity',
    body: 'Connect procurement, PLM, and compliance systems through flexible APIs and bulk imports. Keep supplier profiles, purchase orders, and plot risk flags synchronized automatically without duplicate entry.',
    preview: 'erp' as const,
  },
] as const;

export function AtlasFeaturesSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section className="af" aria-labelledby="af-title">
      <div className="af-inner">
        <div className="af-head">
          <div className="af-head-copy">
            <h2 id="af-title" className="af-title">
              <span>More Than Canopy</span>
              <span>Monitoring: Your Complete EUDR Stack</span>
            </h2>
            <p className="af-lead">
              Satellite intelligence is just the starting point. TierraTrace Atlas unites supplier data intake, legality
              review, ERP connectivity, and Due Diligence Statement preparation in one connected, audit-ready workspace.
            </p>
          </div>

          <div className="af-nav" aria-label="Scroll feature cards">
            <button type="button" className="af-nav-btn" onClick={() => scrollByCard(-1)} aria-label="Previous feature">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" className="af-nav-btn" onClick={() => scrollByCard(1)} aria-label="Next feature">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div ref={trackRef} className="af-grid">
          {FEATURES.map((item) => (
            <article key={item.id} className="af-card">
              <div className="af-visual" aria-hidden="true">
                <FeaturePreview kind={item.preview} />
              </div>

              <div className="af-body">
                <h3 className="af-card-title">{item.title}</h3>
                <p className="af-card-text">{item.body}</p>
                <SmartLink target="/contact" className="af-more">
                  <span>Learn more</span>
                  <span className="af-more-circle" aria-hidden="true">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </SmartLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Realistic dark-mode TierraTrace Atlas UI previews inside each feature card header. */
function FeaturePreview({ kind }: { kind: 'map' | 'dds' | 'legal' | 'erp' }) {
  if (kind === 'map') {
    return (
      <div className="af-ui af-ui--map">
        <div className="af-ui-sidebar">
          <div className="af-ui-side-head">Plot Intake</div>
          <div className="af-ui-side-item is-active">
            <span className="af-ui-sdot" />
            <span>PLT-402 · Cocoa</span>
          </div>
          <div className="af-ui-side-item">
            <span className="af-ui-sdot af-ui-sdot--dim" />
            <span>PLT-403 · Coffee</span>
          </div>
          <div className="af-ui-side-item">
            <span className="af-ui-sdot af-ui-sdot--dim" />
            <span>PLT-404 · Rubber</span>
          </div>
          <div className="af-ui-side-foot">GeoJSON Valid</div>
        </div>
        <div className="af-ui-mapframe">
          <img src={atlasAfterImg} alt="" loading="lazy" decoding="async" />
          <svg viewBox="0 0 200 120" className="af-ui-mapsvg" preserveAspectRatio="xMidYMid slice">
            <polygon
              points="78,28 134,22 146,84 90,94 68,62"
              fill="rgba(49, 195, 90, 0.24)"
              stroke="#31c35a"
              strokeWidth="1.6"
            />
            <circle cx="78" cy="28" r="2.2" fill="#ffffff" />
            <circle cx="134" cy="22" r="2.2" fill="#ffffff" />
            <circle cx="146" cy="84" r="2.2" fill="#ffffff" />
            <circle cx="90" cy="94" r="2.2" fill="#ffffff" />
            <circle cx="68" cy="62" r="2.2" fill="#ffffff" />
          </svg>
          <span className="af-ui-maptag">Polygon OK</span>
          <span className="af-ui-mapcoord">7.4812° N, 3.9104° E</span>
        </div>
      </div>
    );
  }

  if (kind === 'dds') {
    return (
      <div className="af-ui af-ui--dds">
        <div className="af-ui-topbar">
          <div className="af-ui-title-wrap">
            <span className="af-ui-dot" />
            <span className="af-ui-title">EU TRACES · DDS Batch</span>
          </div>
          <span className="af-ui-pill">Ready</span>
        </div>
        <div className="af-ui-form">
          <div className="af-ui-field">
            <span className="af-ui-label">Commodity</span>
            <span className="af-ui-input">HS 1801 · Raw Cocoa Beans</span>
          </div>
          <div className="af-ui-field-row">
            <div className="af-ui-field">
              <span className="af-ui-label">Reference ID</span>
              <span className="af-ui-input">DDS-2026-8841</span>
            </div>
            <div className="af-ui-field">
              <span className="af-ui-label">Plot Geodata</span>
              <span className="af-ui-input">142 polygons</span>
            </div>
          </div>
          <div className="af-ui-submit">
            <span className="af-ui-hint">GeoJSON attached</span>
            <span className="af-ui-btn">Submit DDS</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'legal') {
    return (
      <div className="af-ui af-ui--legal">
        <div className="af-ui-topbar">
          <span className="af-ui-title">Legality Assessment</span>
          <span className="af-ui-pill">Audit Log</span>
        </div>
        <div className="af-ui-checklist">
          <div className="af-ui-checkrow">
            <span className="af-ui-checkbadge">
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            <span className="af-ui-checktext">Land Tenure Certificate</span>
            <span className="af-ui-tag">Reviewed</span>
          </div>
          <div className="af-ui-checkrow">
            <span className="af-ui-checkbadge">
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            <span className="af-ui-checktext">Forestry Harvest Permit</span>
            <span className="af-ui-tag">Reviewed</span>
          </div>
          <div className="af-ui-checkrow">
            <span className="af-ui-checkbadge af-ui-checkbadge--dim">
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            <span className="af-ui-checktext">Regional Tax Clearance</span>
            <span className="af-ui-tag af-ui-tag--dim">Attached</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="af-ui af-ui--erp">
      <div className="af-ui-topbar">
        <span className="af-ui-title">ERP Sync · Orders</span>
        <span className="af-ui-pill">Live API</span>
      </div>
      <div className="af-ui-table">
        <div className="af-ui-row af-ui-row--head">
          <span>Batch</span>
          <span>Origin</span>
          <span>Status</span>
        </div>
        {[
          { batch: 'PO-9041', origin: 'Côte d’Ivoire', status: 'Synced', ok: true },
          { batch: 'PO-9042', origin: 'Colombia', status: 'Synced', ok: true },
          { batch: 'PO-9043', origin: 'Indonesia', status: 'Review', ok: false },
        ].map((r) => (
          <div key={r.batch} className="af-ui-row">
            <span className="af-ui-mono">{r.batch}</span>
            <span className="af-ui-cell">{r.origin}</span>
            <span className={`af-ui-status ${r.ok ? 'is-ok' : 'is-warn'}`}>{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
