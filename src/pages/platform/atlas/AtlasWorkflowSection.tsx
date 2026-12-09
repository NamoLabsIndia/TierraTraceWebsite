import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Compass,
  Layers,
  Leaf,
  Minus,
  Plus,
  Satellite,
  Scan,
} from 'lucide-react';
import atlasHeroBg from '../../../assets/atlas/atlas-hero.avif';
import atlasAfterImg from '../../../assets/atlas/atlas-after.webp';
import atlasLidarImg from '../../../assets/atlas/atlas-lidar.webp';
import atlasLandcoverImg from '../../../assets/atlas/atlas-landcover.webp';
import './atlas-workflow.css';

const STEPS = [
  { id: 0, label: 'Connect imagery and plot data' },
  { id: 1, label: 'Analyze change over time' },
  { id: 2, label: 'Review plot-level findings' },
  { id: 3, label: 'Share evidence for decisions' },
] as const;

const SOURCES = [
  {
    id: 'satellite',
    label: 'Satellite imagery',
    image: atlasHeroBg,
    alt: 'Natural-color satellite imagery of forest and agricultural fields',
    icon: Satellite,
  },
  {
    id: 'lidar',
    label: 'LiDAR',
    image: atlasLidarImg,
    alt: 'LiDAR digital elevation hillshade terrain model',
    icon: Layers,
  },
  {
    id: 'landcover',
    label: 'Land-cover data',
    image: atlasLandcoverImg,
    alt: 'Classified land-cover data mosaic',
    icon: Leaf,
  },
] as const;

type LayerKey = 'boundary' | 'landCover' | 'changeLayer';

const FINDINGS: {
  id: string;
  label: string;
  badge: string;
  tone: 'neutral' | 'lime' | 'warm';
  layer: LayerKey;
  icon: typeof Leaf;
}[] = [
  { id: 'land-use', label: 'Land-use change', badge: 'Review', tone: 'neutral', layer: 'changeLayer', icon: Leaf },
  { id: 'boundary', label: 'Plot boundary', badge: 'Highlighted', tone: 'lime', layer: 'boundary', icon: Scan },
  {
    id: 'signal',
    label: 'Environmental signal',
    badge: 'Needs review',
    tone: 'warm',
    layer: 'landCover',
    icon: AlertTriangle,
  },
];

export function AtlasWorkflowSection() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    boundary: true,
    landCover: true,
    changeLayer: false,
  });

  const toggleLayer = (key: LayerKey) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="aw" aria-labelledby="aw-title">
      <div className="aw-bg" aria-hidden="true" />

      <div className="aw-inner">
        <header className="aw-head">
          <h2 id="aw-title" className="aw-title">
            How TierraTrace Atlas turns space data into ground-level decisions
          </h2>
          <p className="aw-lead">
            Atlas combines satellite imagery, LiDAR and geospatial data to help teams understand land-use change, verify
            plot boundaries and assess environmental risk.
          </p>
        </header>

        {/* Wide left-to-right interactive workflow */}
        <div className="aw-flow" onMouseLeave={() => setActiveStage(null)}>
          {/* Stage 1: Inputs */}
          <div
            className={`aw-stage aw-sources ${activeStage === 0 ? 'is-focused' : ''}`}
            onMouseEnter={() => setActiveStage(0)}
          >
            {SOURCES.map((src) => {
              const Icon = src.icon;
              return (
                <div key={src.id} className="aw-source-card">
                  <img className="aw-source-img" src={src.image} alt={src.alt} loading="lazy" decoding="async" />
                  <div className="aw-source-scrim" aria-hidden="true" />
                  <div className="aw-source-meta">
                    <Icon className="aw-source-icon" aria-hidden="true" />
                    <span>{src.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Connector 1 -> 2 (3-to-1 merge) */}
          <div className="aw-conn aw-conn--merge" aria-hidden="true">
            <svg viewBox="0 0 60 320" preserveAspectRatio="none" className="aw-conn-svg">
              <path className="aw-wire" d="M 0 54 H 20 Q 28 54 28 62 V 152 Q 28 160 36 160 H 54" />
              <path className="aw-wire" d="M 0 160 H 54" />
              <path className="aw-wire" d="M 0 266 H 20 Q 28 266 28 258 V 168 Q 28 160 36 160 H 54" />
              <path className="aw-pulse" d="M 0 54 H 20 Q 28 54 28 62 V 152 Q 28 160 36 160 H 54" />
              <path className="aw-pulse aw-pulse--d1" d="M 0 160 H 54" />
              <path className="aw-pulse aw-pulse--d2" d="M 0 266 H 20 Q 28 266 28 258 V 168 Q 28 160 36 160 H 54" />
              <circle className="aw-dot" cx="54" cy="160" r="3.5" />
            </svg>
          </div>

          {/* Stage 2: Spatial Analysis Hub */}
          <div
            className={`aw-stage aw-hub ${activeStage === 1 ? 'is-focused' : ''}`}
            onMouseEnter={() => setActiveStage(1)}
          >
            <div className="aw-hub-icon" aria-hidden="true">
              <svg viewBox="0 0 64 56" fill="none">
                <path
                  d="M32 36L8 24L32 12L56 24L32 36Z"
                  fill="rgba(198, 248, 66, 0.16)"
                  stroke="rgba(198, 248, 66, 0.45)"
                  strokeWidth="1.4"
                  transform="translate(0 12)"
                />
                <path
                  d="M32 36L8 24L32 12L56 24L32 36Z"
                  fill="rgba(198, 248, 66, 0.34)"
                  stroke="rgba(198, 248, 66, 0.72)"
                  strokeWidth="1.4"
                  transform="translate(0 6)"
                />
                <path d="M32 28L8 16L32 4L56 16L32 28Z" fill="#c6f842" />
              </svg>
            </div>
            <p className="aw-hub-title">TierraTrace Atlas</p>
            <p className="aw-hub-sub">Spatial analysis</p>
          </div>

          {/* Connector 2 -> 3 */}
          <div className="aw-conn aw-conn--line" aria-hidden="true">
            <svg viewBox="0 0 48 24" preserveAspectRatio="none" className="aw-conn-svg">
              <line className="aw-wire" x1="0" y1="12" x2="42" y2="12" />
              <line className="aw-pulse aw-pulse--d1" x1="0" y1="12" x2="42" y2="12" />
              <circle className="aw-dot" cx="42" cy="12" r="3.5" />
            </svg>
          </div>

          {/* Stage 3: Plot-level findings */}
          <div
            className={`aw-stage aw-findings ${activeStage === 2 ? 'is-focused' : ''}`}
            onMouseEnter={() => setActiveStage(2)}
          >
            {FINDINGS.map((item) => {
              const Icon = item.icon;
              const isLayerOn = layers[item.layer];
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`aw-finding-row ${isLayerOn ? 'is-layer-on' : ''}`}
                  onClick={() => toggleLayer(item.layer)}
                  aria-pressed={isLayerOn}
                >
                  <span className="aw-finding-icon" aria-hidden="true">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="aw-finding-label">{item.label}</span>
                  <span className={`aw-badge aw-badge--${item.tone}`}>{item.badge}</span>
                </button>
              );
            })}
          </div>

          {/* Connector 3 -> 4 */}
          <div className="aw-conn aw-conn--line" aria-hidden="true">
            <svg viewBox="0 0 48 24" preserveAspectRatio="none" className="aw-conn-svg">
              <line className="aw-wire" x1="0" y1="12" x2="42" y2="12" />
              <line className="aw-pulse aw-pulse--d2" x1="0" y1="12" x2="42" y2="12" />
              <circle className="aw-dot" cx="42" cy="12" r="3.5" />
            </svg>
          </div>

          {/* Stage 4: Realistic geospatial map */}
          <div
            className={`aw-stage aw-map-card ${activeStage === 3 ? 'is-focused' : ''}`}
            onMouseEnter={() => setActiveStage(3)}
          >
            <div className="aw-map-viewport">
              <div className="aw-map-canvas" style={{ transform: `scale(${zoom})` }}>
                <img
                  className="aw-map-img"
                  src={atlasAfterImg}
                  alt="Geospatial satellite map with one highlighted agricultural plot boundary"
                  loading="lazy"
                  decoding="async"
                />

                {/* Vector map layers aligned to the satellite image */}
                <svg className="aw-map-svg" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice">
                  {/* Subtle land-cover tint overlay */}
                  <g className={`aw-map-layer ${layers.landCover ? 'is-visible' : ''}`}>
                    <polygon
                      points="0,0 245,0 198,178 145,250 185,360 0,360"
                      fill="rgba(36, 138, 78, 0.2)"
                      stroke="rgba(134, 239, 172, 0.28)"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Subtle change-layer highlight */}
                  <g className={`aw-map-layer ${layers.changeLayer ? 'is-visible' : ''}`}>
                    <polygon
                      points="240,68 320,96 312,175 215,152"
                      fill="rgba(245, 158, 11, 0.18)"
                      stroke="rgba(251, 191, 36, 0.8)"
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                    />
                  </g>

                  {/* Single highlighted plot boundary */}
                  <g className={`aw-map-layer ${layers.boundary ? 'is-visible' : ''}`}>
                    <polygon
                      className="aw-plot-poly"
                      points="318,162 414,142 448,224 358,266 306,222"
                    />
                    <circle cx="318" cy="162" r="3" fill="#c6f842" />
                    <circle cx="414" cy="142" r="3" fill="#c6f842" />
                    <circle cx="448" cy="224" r="3" fill="#c6f842" />
                    <circle cx="358" cy="266" r="3" fill="#c6f842" />
                    <circle cx="306" cy="222" r="3" fill="#c6f842" />
                  </g>
                </svg>
              </div>

              {/* Minimal map zoom controls */}
              <div className="aw-map-controls" role="group" aria-label="Map zoom controls">
                <button
                  type="button"
                  className="aw-map-btn"
                  onClick={() => setZoom((z) => Math.min(1.36, +(z + 0.12).toFixed(2)))}
                  aria-label="Zoom in"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="aw-map-btn"
                  onClick={() => setZoom((z) => Math.max(1, +(z - 0.12).toFixed(2)))}
                  aria-label="Zoom out"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="aw-map-btn"
                  onClick={() => setZoom(1)}
                  aria-label="Reset map view"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Simple interactive layer legend */}
              <div className="aw-legend" role="group" aria-label="Map layers">
                {(
                  [
                    { key: 'boundary', label: 'Plot boundary' },
                    { key: 'landCover', label: 'Land cover' },
                    { key: 'changeLayer', label: 'Change layer' },
                  ] as const
                ).map((layer) => {
                  const checked = layers[layer.key];
                  return (
                    <button
                      key={layer.key}
                      type="button"
                      className={`aw-legend-item ${checked ? 'is-checked' : ''}`}
                      onClick={() => toggleLayer(layer.key)}
                      aria-pressed={checked}
                    >
                      <span
                        className={`aw-check ${checked ? 'is-checked' : ''} ${layer.key === 'boundary' && checked ? 'is-lime' : ''}`}
                        aria-hidden="true"
                      >
                        {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      <span>{layer.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean qualitative plot summary footer (no fake statistics) */}
            <div className="aw-map-footer">
              <div className="aw-map-thumb" aria-hidden="true">
                <img src={atlasHeroBg} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="aw-map-summary">
                <p className="aw-map-summary-title">Plot details</p>
                <p className="aw-map-summary-line">Land cover: Cropland</p>
                <p className="aw-map-summary-line">Boundary: Highlighted for review</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 connected steps */}
        <ol className="aw-steps" aria-label="TierraTrace Atlas workflow steps">
          {STEPS.map((step, i) => (
            <li
              key={step.id}
              className={`aw-step ${activeStage === i ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveStage(i)}
              onMouseLeave={() => setActiveStage(null)}
            >
              <span className="aw-step-node" aria-hidden="true">
                <span className="aw-step-dot" />
              </span>
              <span className="aw-step-label">{step.label}</span>
            </li>
          ))}
        </ol>

        {/* Bottom illustrative caption */}
        <p className="aw-caption">
          <span className="aw-caption-rule" aria-hidden="true" />
          <span>Illustrative Atlas workflow</span>
          <span className="aw-caption-rule" aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
