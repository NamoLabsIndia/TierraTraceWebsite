import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import atlasHeroBg from '../../../assets/atlas/atlas-hero.avif';
import atlasBeforeImg from '../../../assets/atlas/atlas-before.webp';
import atlasAfterImg from '../../../assets/atlas/atlas-after.webp';
import { SmartLink } from '../../../components/ui';
import './atlas.css';

const HERO_WIDTH = 1920;
const HERO_HEIGHT = 1095;

export default function AtlasPage() {
  useEffect(() => {
    document.title = 'TierraTrace Atlas — Geospatial Intelligence by Namo Labs';
  }, []);

  return (
    <div className="at-page">
      <AtlasHero />
      <AtlasDifferentiator />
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
          <p className="at-eyebrow">
            <span className="at-eyebrow-bar" aria-hidden="true" />
            GEOSPATIAL INTELLIGENCE BY NAMO LABS
          </p>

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

            <a href="#atlas-changes" className="at-link-explore">
              Explore Atlas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Frame 2 — Solid dark forest-green differentiator section with interactive Before/After satellite comparison. */
function AtlasDifferentiator() {
  return (
    <section id="atlas-changes" className="at-diff" aria-labelledby="at-diff-title">
      <div className="at-diff-inner">
        <div className="at-diff-copy">
          <div className="at-diff-accent" aria-hidden="true" />
          <h2 id="at-diff-title" className="at-diff-title">
            <span>See the changes</span>
            <span>behind the map</span>
          </h2>
          <p className="at-diff-body">
            Track land-use change over time with high-resolution, analysis-ready imagery to understand what’s changing,
            where, and how it may affect your supply chain.
          </p>
        </div>

        <SatelliteCompareCard />
      </div>
    </section>
  );
}

/** Interactive Before / After satellite comparison card with pointer drag and keyboard range control. */
function SatelliteCompareCard() {
  const [split, setSplit] = useState(50);
  const cardRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(96, Math.max(4, Math.round(pct * 10) / 10)));
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      ref={cardRef}
      className="at-compare"
      style={{ '--split': `${split}%` } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <img
        className="at-compare-img at-compare-img--after"
        src={atlasAfterImg}
        alt="Satellite view after land-use change showing cleared areas and agricultural plots"
        loading="lazy"
        decoding="async"
      />
      <img
        className="at-compare-img at-compare-img--before"
        src={atlasBeforeImg}
        alt="Satellite view before land-use change showing dense green forest"
        loading="lazy"
        decoding="async"
      />

      <div className="at-compare-line" aria-hidden="true" />
      <div className="at-compare-handle" aria-hidden="true">
        <ChevronLeft className="h-4 w-4 -mr-0.5" strokeWidth={2.4} />
        <ChevronRight className="h-4 w-4 -ml-0.5" strokeWidth={2.4} />
      </div>

      <span className="at-compare-badge at-compare-badge--before" aria-hidden="true">
        BEFORE
      </span>
      <span className="at-compare-badge at-compare-badge--after" aria-hidden="true">
        AFTER
      </span>

      <input
        type="range"
        min={4}
        max={96}
        step={1}
        value={Math.round(split)}
        onChange={(e) => setSplit(Number(e.target.value))}
        className="at-compare-range"
        aria-label="Compare before and after satellite imagery"
      />
    </div>
  );
}
