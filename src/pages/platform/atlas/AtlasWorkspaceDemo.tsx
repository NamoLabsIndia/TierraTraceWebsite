import { useCallback, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AlertTriangle,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  FileCheck2,
  Home,
  Image as ImageIcon,
  Info,
  Layers,
  Leaf,
  Map as MapIcon,
  Minus,
  MoreHorizontal,
  Plus,
  Scan,
  Search,
  TrendingUp,
} from 'lucide-react';
import logo from '../../../assets/tierratrace-logo.png';
import atlasBeforeImg from '../../../assets/atlas/atlas-before.webp';
import atlasAfterImg from '../../../assets/atlas/atlas-after.webp';
import './atlas-workspace.css';

type NavTab = 'overview' | 'plots' | 'change' | 'risk' | 'evidence';

type PlotRecord = {
  id: string;
  area: string;
  landCover: string;
  status: string;
  statusTone: 'warn' | 'ok' | 'alert';
  coords: string;
  changeSignal: string;
  geometry: string;
  observations: string;
  supplier: string;
  commodity: string;
  polygon: string;
  changePoly: string;
};

const PLOTS: PlotRecord[] = [
  {
    id: 'AT-PL-02418',
    area: '24.8 ha',
    landCover: 'Mixed forest & cropland',
    status: 'Review needed',
    statusTone: 'warn',
    coords: '2.7624° S, 114.5917° E',
    changeSignal: 'Detected for review',
    geometry: 'Available',
    observations: '4 observations',
    supplier: 'Kalimantan Co-op East',
    commodity: 'Cocoa & Agroforestry',
    polygon: '310,132 426,102 478,256 364,294',
    changePoly: '332,164 416,144 446,232 368,256',
  },
  {
    id: 'AT-PL-02419',
    area: '31.2 ha',
    landCover: 'Cleared cropland',
    status: 'Change flagged',
    statusTone: 'alert',
    coords: '2.7591° S, 114.5832° E',
    changeSignal: 'Canopy clearing',
    geometry: 'Available',
    observations: '6 observations',
    supplier: 'Sungai Growers Union',
    commodity: 'Palm & Cropland',
    polygon: '164,126 286,90 342,248 228,284',
    changePoly: '188,148 278,122 314,226 234,250',
  },
  {
    id: 'AT-PL-02420',
    area: '18.4 ha',
    landCover: 'Dense forest canopy',
    status: 'No change',
    statusTone: 'ok',
    coords: '2.7689° S, 114.5794° E',
    changeSignal: 'Stable canopy',
    geometry: 'Available',
    observations: '5 observations',
    supplier: 'Barito Timber Reserve',
    commodity: 'Certified Timber',
    polygon: '108,298 226,260 282,386 154,412',
    changePoly: '134,312 204,290 232,356 164,376',
  },
  {
    id: 'AT-PL-02421',
    area: '29.5 ha',
    landCover: 'Shade-grown plantation',
    status: 'No change',
    statusTone: 'ok',
    coords: '2.7558° S, 114.6021° E',
    changeSignal: 'Stable canopy',
    geometry: 'Available',
    observations: '4 observations',
    supplier: 'Highland Estate North',
    commodity: 'Arabica Coffee',
    polygon: '448,108 576,78 620,214 494,252',
    changePoly: '472,126 556,106 584,190 506,214',
  },
];

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'plots', label: 'Plots', icon: MapIcon },
  { id: 'change', label: 'Change analysis', icon: TrendingUp },
  { id: 'risk', label: 'Risk review', icon: AlertTriangle },
  { id: 'evidence', label: 'Evidence', icon: Layers },
];

export function AtlasWorkspaceDemo() {
  const [tab, setTab] = useState<NavTab>('plots');
  const [selectedId, setSelectedId] = useState<string>(PLOTS[0].id);
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [timelineSplit, setTimelineSplit] = useState(50);
  const [showSatellite, setShowSatellite] = useState(true);
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [showChangeLayer, setShowChangeLayer] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const selectedPlot = PLOTS.find((p) => p.id === selectedId) ?? PLOTS[0];

  const handleSearch = (val: string) => {
    setQuery(val);
    const trimmed = val.trim().toLowerCase();
    if (!trimmed) return;
    const match = PLOTS.find(
      (p) =>
        p.id.toLowerCase().includes(trimmed) ||
        p.supplier.toLowerCase().includes(trimmed) ||
        p.landCover.toLowerCase().includes(trimmed) ||
        p.commodity.toLowerCase().includes(trimmed),
    );
    if (match) setSelectedId(match.id);
  };

  const updateSplit = useCallback((clientX: number) => {
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setTimelineSplit(Math.min(94, Math.max(6, Math.round(pct))));
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplit(e.clientX);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplit(e.clientX);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section className="at-ws" aria-label="Interactive TierraTrace Atlas Workspace">
      <div className="at-ws-inner">
        <div className="awd">
          {/* Top application bar */}
          <header className="awd-top">
            <div className="awd-brand">
              <img src={logo} alt="TierraTrace" className="awd-logo" width={116} height={52} />
              <span className="awd-divider" aria-hidden="true" />
              <span className="awd-workspace-label">
                Atlas Workspace <ChevronDown className="h-3.5 w-3.5 text-[#5b6660]" aria-hidden="true" />
              </span>
            </div>

            <label className="awd-search">
              <Search className="h-3.5 w-3.5 text-[#6b7871]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search plots, suppliers, locations"
                aria-label="Search plots, suppliers, or locations"
              />
            </label>

            <div className="awd-top-right">
              <button
                type="button"
                className="awd-icon-btn"
                onClick={() => setTab('risk')}
                aria-label="View review alerts"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                <span className="awd-notif-dot" aria-hidden="true" />
              </button>
              <div className="awd-avatar" aria-hidden="true">
                NL
              </div>
            </div>
          </header>

          {/* Main body: sidebar + interactive map + right inspector */}
          <div className="awd-body">
            {/* Left sidebar */}
            <nav className="awd-side" aria-label="Atlas Workspace navigation">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`awd-nav-item ${active ? 'is-active' : ''}`}
                    onClick={() => setTab(item.id)}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Interactive Map Canvas */}
            <div className="awd-stage">
              <div
                className="awd-map"
                style={{ '--awd-split': `${timelineSplit}%` } as CSSProperties}
              >
                <div className="awd-map-pan" style={{ transform: `scale(${zoom})` }}>
                  {showSatellite ? (
                    <>
                      <img
                        className="awd-map-img"
                        src={atlasAfterImg}
                        alt="Satellite view of monitored plots (Sep 2024)"
                        loading="lazy"
                        decoding="async"
                      />
                      <img
                        className="awd-map-img awd-map-img--before"
                        src={atlasBeforeImg}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                      />
                    </>
                  ) : (
                    <div className="awd-map-vector-bg" aria-hidden="true" />
                  )}

                  {/* Interactive Plot Polygons */}
                  <svg
                    className="awd-map-svg"
                    viewBox="0 0 720 440"
                    preserveAspectRatio="xMidYMid slice"
                    role="img"
                    aria-label="Interactive plot boundaries"
                  >
                    {/* Faint parcel grid context */}
                    {showBoundaries &&
                      PLOTS.map((p) => {
                        const isSelected = p.id === selectedPlot.id;
                        return (
                          <g key={p.id}>
                            {showChangeLayer && (
                              <polygon
                                className={`awd-change-poly ${p.statusTone === 'ok' ? 'is-ok' : ''}`}
                                points={p.changePoly}
                              />
                            )}
                            <polygon
                              className={`awd-poly ${isSelected ? 'is-selected' : ''}`}
                              points={p.polygon}
                              role="button"
                              tabIndex={0}
                              aria-label={`Select plot ${p.id}, ${p.landCover}, ${p.area}, status ${p.status}`}
                              aria-pressed={isSelected}
                              onClick={() => {
                                setSelectedId(p.id);
                                if (tab === 'overview') setTab('plots');
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setSelectedId(p.id);
                                  if (tab === 'overview') setTab('plots');
                                }
                              }}
                            >
                              <title>{`${p.id} — ${p.landCover} (${p.area})`}</title>
                            </polygon>
                          </g>
                        );
                      })}
                  </svg>
                </div>

                {/* Map zoom & locate controls */}
                <div className="awd-map-ctrl" role="group" aria-label="Map controls">
                  <button
                    type="button"
                    className="awd-ctrl-btn"
                    onClick={() => {
                      setZoom(1);
                      setSelectedId(PLOTS[0].id);
                    }}
                    aria-label="Center on primary plot"
                  >
                    <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <div className="awd-ctrl-stack">
                    <button
                      type="button"
                      className="awd-ctrl-btn"
                      onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                      aria-label="Zoom in"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="awd-ctrl-btn"
                      onClick={() => setZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                      aria-label="Zoom out"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Coordinates pill + scale bar */}
                <div className="awd-map-meta">
                  <span className="awd-coords">{selectedPlot.coords}</span>
                  <span className="awd-scale" aria-hidden="true">
                    <span>500 m</span>
                    <i />
                  </span>
                </div>

                {/* Bottom dock: Imagery timeline + Layer toggles */}
                <div className="awd-dock">
                  <div className="awd-timeline">
                    <span className="awd-dock-label">Imagery timeline</span>
                    <div
                      ref={sliderRef}
                      className="awd-tl-slider"
                      style={{ '--tl-split': `${timelineSplit}%` } as CSSProperties}
                      onPointerDown={onPointerDown}
                      onPointerMove={onPointerMove}
                      onPointerUp={onPointerUp}
                      onPointerCancel={onPointerUp}
                    >
                      <img className="awd-tl-img" src={atlasAfterImg} alt="" aria-hidden="true" />
                      <img
                        className="awd-tl-img awd-tl-img--before"
                        src={atlasBeforeImg}
                        alt=""
                        aria-hidden="true"
                      />
                      <span className="awd-tl-date awd-tl-date--l">Apr 2023</span>
                      <span className="awd-tl-date awd-tl-date--r">Sep 2024</span>
                      <div className="awd-tl-line" aria-hidden="true" />
                      <div className="awd-tl-knob" aria-hidden="true">
                        <ChevronLeft className="h-3 w-3 -mr-0.5" strokeWidth={2.5} />
                        <ChevronRight className="h-3 w-3 -ml-0.5" strokeWidth={2.5} />
                      </div>
                      <input
                        type="range"
                        min={6}
                        max={94}
                        value={timelineSplit}
                        onChange={(e) => setTimelineSplit(Number(e.target.value))}
                        className="awd-tl-range"
                        aria-label="Compare April 2023 and September 2024 imagery"
                      />
                    </div>
                  </div>

                  <div className="awd-layers">
                    <span className="awd-dock-label">Layers</span>
                    <div className="awd-layer-list">
                      <LayerSwitch
                        icon={ImageIcon}
                        label="Satellite"
                        checked={showSatellite}
                        onChange={() => setShowSatellite((v) => !v)}
                      />
                      <LayerSwitch
                        icon={Scan}
                        label="Plot boundaries"
                        checked={showBoundaries}
                        onChange={() => setShowBoundaries((v) => !v)}
                      />
                      <LayerSwitch
                        icon={Layers}
                        label="Change layer"
                        checked={showChangeLayer}
                        onChange={() => setShowChangeLayer((v) => !v)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right floating inspector panel */}
              <aside className="awd-panel" aria-label="Plot inspector">
                <div className="awd-panel-head">
                  <h3>
                    {tab === 'overview' && 'Workspace overview'}
                    {tab === 'plots' && 'Selected plot'}
                    {tab === 'change' && 'Change analysis'}
                    {tab === 'risk' && 'Risk review'}
                    {tab === 'evidence' && 'Evidence pack'}
                  </h3>
                  <MoreHorizontal className="h-4 w-4 text-[#6b7871]" aria-hidden="true" />
                </div>

                {tab === 'overview' && (
                  <div className="awd-panel-body">
                    <div className="awd-kv">
                      <span>Monitored plots</span>
                      <strong>{PLOTS.length} parcels</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Total mapped area</span>
                      <strong>103.9 ha</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Needs review</span>
                      <span className="awd-pill awd-pill--warn">2 plots</span>
                    </div>
                    <p className="awd-subhead">Select a plot</p>
                    <div className="awd-plot-picks">
                      {PLOTS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          className={`awd-pick ${p.id === selectedPlot.id ? 'is-selected' : ''}`}
                          onClick={() => {
                            setSelectedId(p.id);
                            setTab('plots');
                          }}
                        >
                          <span>{p.id}</span>
                          <em>{p.area}</em>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {tab === 'plots' && (
                  <div className="awd-panel-body">
                    <div className="awd-kv">
                      <span>Plot ID</span>
                      <strong>{selectedPlot.id}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Area</span>
                      <strong>{selectedPlot.area}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Land cover</span>
                      <strong>{selectedPlot.landCover}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Status</span>
                      <span className={`awd-pill awd-pill--${selectedPlot.statusTone}`}>{selectedPlot.status}</span>
                    </div>

                    <p className="awd-subhead">Analysis signals</p>
                    <div className="awd-signals">
                      <button
                        type="button"
                        className="awd-signal-row"
                        onClick={() => {
                          setShowChangeLayer(true);
                          setTab('change');
                        }}
                      >
                        <Leaf className="h-3.5 w-3.5 text-[#17803a]" aria-hidden="true" />
                        <span className="awd-signal-name">Land-cover change</span>
                        <span className="awd-signal-val">
                          {selectedPlot.changeSignal} <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </button>

                      <button
                        type="button"
                        className="awd-signal-row"
                        onClick={() => setShowBoundaries((v) => !v)}
                      >
                        <Scan className="h-3.5 w-3.5 text-[#17803a]" aria-hidden="true" />
                        <span className="awd-signal-name">Boundary geometry</span>
                        <span className="awd-signal-val">
                          {selectedPlot.geometry} <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </button>

                      <button type="button" className="awd-signal-row" onClick={() => setTab('evidence')}>
                        <ImageIcon className="h-3.5 w-3.5 text-[#17803a]" aria-hidden="true" />
                        <span className="awd-signal-name">Imagery history</span>
                        <span className="awd-signal-val">
                          {selectedPlot.observations} <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {tab === 'change' && (
                  <div className="awd-panel-body">
                    <div className="awd-kv">
                      <span>Plot ID</span>
                      <strong>{selectedPlot.id}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Baseline</span>
                      <strong>Apr 2023</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Latest pass</span>
                      <strong>Sep 2024</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Signal</span>
                      <span className={`awd-pill awd-pill--${selectedPlot.statusTone}`}>
                        {selectedPlot.changeSignal}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="awd-action-btn"
                      onClick={() => setShowChangeLayer((v) => !v)}
                    >
                      {showChangeLayer ? 'Hide change overlay' : 'Highlight change on map'}
                    </button>
                  </div>
                )}

                {tab === 'risk' && (
                  <div className="awd-panel-body">
                    <div className="awd-kv">
                      <span>Supplier</span>
                      <strong>{selectedPlot.supplier}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Commodity</span>
                      <strong>{selectedPlot.commodity}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Review status</span>
                      <span className={`awd-pill awd-pill--${selectedPlot.statusTone}`}>{selectedPlot.status}</span>
                    </div>
                    <p className="awd-subhead">Checks</p>
                    <div className="awd-check-note">
                      <FileCheck2 className="h-3.5 w-3.5 text-[#17803a] shrink-0" aria-hidden="true" />
                      <span>2020 baseline & polygon topology check complete.</span>
                    </div>
                  </div>
                )}

                {tab === 'evidence' && (
                  <div className="awd-panel-body">
                    <div className="awd-kv">
                      <span>Plot ID</span>
                      <strong>{selectedPlot.id}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>GeoJSON</span>
                      <strong>WGS84 · Valid</strong>
                    </div>
                    <div className="awd-kv">
                      <span>Observations</span>
                      <strong>{selectedPlot.observations}</strong>
                    </div>
                    <div className="awd-kv">
                      <span>DDS Package</span>
                      <span className="awd-pill awd-pill--ok">Ready</span>
                    </div>
                  </div>
                )}

                <div className="awd-panel-foot">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Illustrative data · Click any plot on map</span>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LayerSwitch({
  icon: Icon,
  label,
  checked,
  onChange,
}: {
  icon: typeof Layers;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className="awd-layer-row"
      onClick={onChange}
    >
      <Icon className="h-3.5 w-3.5 text-[#425048] shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <span className={`awd-switch ${checked ? 'is-on' : ''}`} aria-hidden="true">
        <i />
      </span>
    </button>
  );
}
