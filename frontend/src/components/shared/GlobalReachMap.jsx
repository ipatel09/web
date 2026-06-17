import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  ClipboardList,
  FileText,
  CheckCircle,
  Factory,
  Ship,
  BadgeCheck,
  FileSpreadsheet,
  MapPinned,
  Leaf,
  ShieldCheck,
  ClipboardCheck,
  FileArchive,
  FileCog,
  FlaskConical,
  UtensilsCrossed,
  Popcorn,
  Soup,
  Globe,
  Package,
  Boxes,
  PackagePlus,
  Tag,
  Scale,
  FileCheck,
  RefreshCcw,
  ShipWheel,
} from 'lucide-react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  useMapContext,
} from 'react-simple-maps';

// ─────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const INDIA_GREEN = '#0b4b2e';
const ORANGE = '#f58220';
const ROUTE_COLOR = '#9aa38f';
const GOLD = '#d4a843';

// Origin — Mahuva, Gujarat, India
const SOURCE = {
  coords: [71.8, 21.1],
  name: 'MKG International',
  location: 'Mahuva, Gujarat, India',
  products: ['Dehydrated Onion', 'Dehydrated Garlic'],
};

const DESTINATIONS = [
  { coords: [-95.712, 37.09],    country: 'USA',            region: 'North America', flag: '🇺🇸', products: ['Dehydrated Onion', 'Dehydrated Garlic'] },
  { coords: [-106.346, 56.130],  country: 'Canada',         region: 'North America', flag: '🇨🇦', products: ['Dehydrated Onion', 'Dehydrated Garlic'] },
  { coords: [-3.436, 55.378],    country: 'United Kingdom', region: 'Europe',       flag: '🇬🇧', products: ['Dehydrated Garlic'] },
  { coords: [10.4515, 51.1657],  country: 'Germany',        region: 'Europe',       flag: '🇩🇪', products: ['Dehydrated Garlic'] },
  { coords: [53.847, 23.424],    country: 'UAE',            region: 'Middle East',  flag: '🇦🇪', products: ['Dehydrated Onion', 'Dehydrated Garlic'] },
  { coords: [133.775, -25.274],  country: 'Australia',      region: 'Oceania',      flag: '🇦🇺', products: ['Dehydrated Onion', 'Dehydrated Garlic'] },
];

const REGION_COVERAGE = ['North America', 'Europe', 'Middle East', 'Oceania'];

const STATS = [
  { value: 2, suffix: '+', label: 'Product Categories' },
  { value: 6, suffix: '+', label: 'Countries Served' },
  { value: 100, suffix: '%', label: 'Quality Checked' },
  { icon: 'headset', label: 'Customer Support', sub: '24/7' },
  { icon: 'package', label: 'Packaging Support', sub: 'Bulk' },
  { label: 'Documentation Ready Supply', isCheck: true },
];

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

function getCurvedPath(start, end) {
  const midX = (start[0] + end[0]) / 2;
  const midY = (start[1] + end[1]) / 2;
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const dist = Math.sqrt(dx * dx + dy * dy);
  // Gentle arc: minimum 20px for short routes, maximum 80px for long routes
  // SVG Y is inverted: negative Y moves up
  const arcHeight = Math.min(Math.max(dist * 0.12, 20), 80);
  const offsetY = -arcHeight;
  return `M ${start[0]} ${start[1]} Q ${midX} ${midY + offsetY} ${end[0]} ${end[1]}`;
}

// ─────────────────────────────────────────────────────────────
// Radar Ring — periodic expanding ring for India marker
// ─────────────────────────────────────────────────────────────

function RadarRing({ staggerDelay }) {
  const [key, setKey] = useState(0);

  useEffect(() => {
    let intervalId = null;
    const timeoutId = setTimeout(() => {
      setKey(1);
      intervalId = setInterval(() => {
        setKey((k) => k + 1);
      }, 3500);
    }, staggerDelay);
    return () => {
      clearTimeout(timeoutId);
      if (intervalId !== null) clearInterval(intervalId);
    };
  }, [staggerDelay]);

  return (
    <motion.circle
      key={key}
      r={4}
      fill="none"
      stroke={GOLD}
      strokeWidth={2}
      opacity={0.5}
      initial={{ r: 4, opacity: 0.5, strokeWidth: 2 }}
      animate={{ r: 42, opacity: 0, strokeWidth: 0.3 }}
      transition={{ duration: 2.5, ease: 'easeOut' }}
    />
  );
}

// ─────────────────────────────────────────────────────────────
// IndiaOriginMarker — enhanced origin marker with radar rings
// ─────────────────────────────────────────────────────────────

function IndiaOriginMarker({ onMouseEnter, onMouseLeave }) {
  return (
    <Marker
      coordinates={SOURCE.coords}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ default: { cursor: 'pointer' } }}
    >
      {/* Soft ambient glow underlay */}
      <circle r={24} fill={GOLD} opacity={0.06} filter="url(#india-glow)" />

      {/* 3 staggered radar rings expanding outward every few seconds */}
      <RadarRing staggerDelay={0} />
      <RadarRing staggerDelay={1200} />
      <RadarRing staggerDelay={2400} />

      {/* Pulse ring */}
      <circle r={18} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.2} className="animate-ping" />

      {/* Glow ring */}
      <circle r={13} fill="none" stroke={GOLD} strokeWidth={2.5} opacity={0.35} filter="url(#india-glow)" />

      {/* Gold outer ring */}
      <circle r={10} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.85} />

      {/* Green center */}
      <circle r={8} fill={INDIA_GREEN} />

      {/* Inner gold dot */}
      <circle r={3} fill={GOLD} opacity={0.95} />
    </Marker>
  );
}

// ─────────────────────────────────────────────────────────────
// AnimatedCounter — IntersectionObserver + rAF
// ─────────────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix = '', visible = false }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const startTime = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - t) * (1 - t);
      setCount(Math.floor(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value]);

  return (
    <span className="font-display text-3xl font-bold text-amber-400">
      {visible ? count : 0}{suffix}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// Tooltip Components
// ─────────────────────────────────────────────────────────────

function CheckIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

function CountryTooltip({ data, visible, x, y, onMouseEnter, onMouseLeave }) {
  if (!visible || !data) return null;
  const isIndia = data === SOURCE;

  if (isIndia) {
    return (
      <div
        className="absolute z-50 pointer-events-none"
        style={{ left: x, top: y, transform: 'translate(-50%, -100%)', marginTop: -10 }}
      >
        <div className="bg-green-950 text-white rounded-xl px-4 py-3 shadow-xl border border-green-700/50 min-w-[170px] backdrop-blur-sm">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <p className="font-semibold text-sm">{data.name}</p>
          </div>
          <p className="text-[10px] text-green-300 leading-relaxed">
            {data.location}
          </p>
          <div className="border-t border-green-800 pt-1.5 mt-1.5">
            <p className="text-[10px] text-green-400 font-medium mb-1">Premium Exporter of</p>
            <p className="text-[11px] text-green-100 flex items-center gap-1">
              <span className="w-1 h-1 bg-amber-400 rounded-full flex-shrink-0" />
              {data.products.join(' & ')}
            </p>
          </div>
        </div>
        <div className="flex justify-center -mt-px">
          <div className="w-3 h-3 bg-green-950 border-r border-b border-green-700/50 rotate-45 -mt-1.5" />
        </div>
      </div>
    );
  }

  // ── Premium destination country card — hoverable to keep route highlighted ──
  return (
    <motion.div
      className="absolute z-50"
      style={{ left: x, top: y, transform: 'translate(-50%, -100%)', marginTop: -10 }}
      key={data.country}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, scale: 0.88, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="bg-white rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.12),0_1px_4px_-1px_rgba(0,0,0,0.06)] border border-gray-100 min-w-[180px] overflow-hidden">
        {/* Flag + Country header */}
        <div className="flex items-center gap-2.5 px-4 pt-3 pb-2">
          <span className="text-xl leading-none">{data.flag}</span>
          <p className="font-semibold text-sm text-gray-900">{data.country}</p>
        </div>

        {/* Products */}
        <div className="px-4 pb-2">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Products</p>
          <div className="space-y-1">
            {data.products.map((p) => (
              <p key={p} className="text-[12px] text-gray-700 flex items-center gap-1.5">
                <span className="text-green-600 flex-shrink-0">
                  <CheckIcon className="w-3 h-3" />
                </span>
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Container Support */}
        <div className="px-4 pb-3">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Container Support</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {['20ft FCL', '40ft FCL'].map((c) => (
              <p key={c} className="text-[12px] text-gray-700 flex items-center gap-1.5">
                <span className="text-green-600 flex-shrink-0">
                  <CheckIcon className="w-3 h-3" />
                </span>
                {c}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Downward-pointing arrow */}
      <div className="flex justify-center -mt-px">
        <div className="w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45 -mt-1.5" />
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Map Routes — uses useMapContext for projected coords
// ─────────────────────────────────────────────────────────────

const glowFilter = (
  <defs>
    <filter id="india-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="marker-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

function MapRoutes({ destinations, activeCountry }) {
  const { projection } = useMapContext();
  const [routes, setRoutes] = useState([]);
  const [particles, setParticles] = useState([]);
  const pathCache = useRef({});
  const animRef = useRef(null);

  // ── Compute projected routes from current destinations ──
  useEffect(() => {
    if (!projection) return;
    const start = projection(SOURCE.coords);
    const computed = destinations.map((d) => {
      const end = projection(d.coords);
      return { ...d, path: getCurvedPath(start, end) };
    });
    setRoutes(computed);
  }, [projection, destinations]);

    // ── Compute perpendicular offset for organic wobble ──
  function getPointWithWobble(pathStr, progress, phase, amplitude) {
    if (!pathCache.current[pathStr]) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('d', pathStr);
      pathCache.current[pathStr] = el;
    }
    const pathEl = pathCache.current[pathStr];

    const len = pathEl.getTotalLength();
    const t = Math.max(0, Math.min(1, progress));
    const pos = pathEl.getPointAtLength(t * len);

    // Get a nearby point to compute tangent direction
    const epsilon = 0.003;
    const nearT = Math.min(t + epsilon, 1);
    const nearPos = pathEl.getPointAtLength(nearT * len);

    const dx = nearPos.x - pos.x;
    const dy = nearPos.y - pos.y;
    const mag = Math.sqrt(dx * dx + dy * dy);

    if (mag < 0.001) return { x: pos.x, y: pos.y };

    // Perpendicular (normalised)
    const px = -dy / mag;
    const py = dx / mag;

    // Sine oscillation along the path for organic drift
    const offset = Math.sin(t * Math.PI * 8 + phase) * amplitude;

    return {
      x: pos.x + px * offset,
      y: pos.y + py * offset,
    };
  }

  // ── Initialize particles & start requestAnimationFrame loop ──
  useEffect(() => {
    if (routes.length === 0) return;

    // Flush stale path cache from previous route set
    pathCache.current = {};

    // Seed 1–3 particles per route with staggered starts & organic params
    const initial = [];
    routes.forEach((route, idx) => {
      const count = 2 + Math.floor(Math.random() * 2); // 2 or 3 particles per route
      for (let i = 0; i < count; i++) {
        initial.push({
          id: `${route.country}-${i}`,
          routeIdx: idx,
          progress: Math.random(),
          duration: 3000 + Math.random() * 7000,     // 3–10s
          maxOpacity: 0.5 + Math.random() * 0.5,      // 0.5–1.0
          speedMod: 0.8 + Math.random() * 0.5,         // 0.8–1.3
          delayRemaining: 0,                            // 0 = moving, >0 = resting
          stagger: Math.random() * 4000,                // staggered start delay 0–4s
          phase: Math.random() * Math.PI * 2,           // random phase for wobble
          amplitude: 0.5 + Math.random() * 2.5,         // wobble amplitude 0.5–3px
          radius: 1.5 + Math.random() * 2,              // particle size 1.5–3.5
        });
      }
    });
    setParticles(initial);

    // Animation loop — advances particle progress each frame
    let lastTime = performance.now();
    const tick = (now) => {
      const delta = Math.min(now - lastTime, 100); // Cap to avoid jumps
      lastTime = now;

      setParticles((prev) =>
        prev.map((p) => {
          // Particle waiting for its staggered start
          if (p.stagger > 0) {
            const nextStagger = p.stagger - delta;
            return nextStagger <= 0
              ? { ...p, stagger: 0, progress: 0 }
              : { ...p, stagger: nextStagger };
          }

          // Particle resting at destination — count down the delay
          if (p.delayRemaining > 0) {
            const nextDelay = p.delayRemaining - delta;
            if (nextDelay <= 0) {
              // Re-spawn with fresh randomised parameters for variety
              return {
                ...p,
                progress: 0,
                delayRemaining: 0,
                duration: 3000 + Math.random() * 7000,
                maxOpacity: 0.5 + Math.random() * 0.5,
                speedMod: 0.8 + Math.random() * 0.5,
                phase: Math.random() * Math.PI * 2,
                amplitude: 0.5 + Math.random() * 2.5,
                radius: 1.5 + Math.random() * 2,
              };
            }
            return { ...p, delayRemaining: nextDelay };
          }

          // Particle in transit — advance along the path
          let progress = p.progress + (delta / p.duration) * p.speedMod;

          // Arrived at destination — enter rest period before respawn
          if (progress >= 1) {
            return {
              ...p,
              progress: 1,
              delayRemaining: 1500 + Math.random() * 5000, // 1.5–6.5s
            };
          }

          return { ...p, progress };
        }),
      );

      animRef.current = requestAnimationFrame(tick);
    };

    // Small delay before starting the animation loop so particles settle into initial state
    const startTimeout = setTimeout(() => {
      animRef.current = requestAnimationFrame(tick);
    }, 50);

    return () => {
      cancelAnimationFrame(animRef.current);
      clearTimeout(startTimeout);
    };
  }, [routes]);



  return (
    <>
      <style>{`
        @keyframes routeFlow {
          from { stroke-dashoffset: 8; }
          to { stroke-dashoffset: 0; }
        }
        .route-line {
          animation: routeFlow 0.8s linear infinite;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {glowFilter}
      {routes.map((r, routeIdx) => {
        const routeParticles = particles.filter((p) => p.routeIdx === routeIdx);
        const isActiveRoute = activeCountry?.country === r.country;
        const isDimmed = activeCountry !== null && !isActiveRoute;
        const routeOpacity = isActiveRoute ? 1 : (isDimmed ? 0.18 : 0.55);
        const routeWidth = isActiveRoute ? 2 : 1;
        return (
          <g key={r.country}>
            {/* Dashed trade route line with flowing animation */}
            <path
              d={r.path}
              stroke={ROUTE_COLOR}
              strokeWidth={routeWidth}
              fill="none"
              opacity={routeOpacity}
              strokeDasharray="4 4"
              strokeLinecap="round"
              className="route-line"
              style={{ transition: 'opacity 0.3s ease-out, stroke-width 0.3s ease-out' }}
            />

            {/* Active route glow overlay */}
            {isActiveRoute && (
              <path
                d={r.path}
                stroke={ORANGE}
                strokeWidth={5}
                fill="none"
                opacity={0.25}
                strokeLinecap="round"
                filter="url(#route-glow)"
                style={{ transition: 'opacity 0.3s ease-out' }}
              />
            )}

            {/* Animated particles — JS-driven for per-loop randomization */}
            {routeParticles.map((p) => {
              // Skip while waiting for staggered start or resting at destination
              if (p.stagger > 0 || p.delayRemaining > 0) return null;

              // Organic position with perpendicular wobble
              const pos = getPointWithWobble(r.path, p.progress, p.phase, p.amplitude);

              // Smooth sine-based fade-in / fade-out (0–20% and 80–100%)
              let fade = 1;
              const fadeZone = 0.2;
              if (p.progress < fadeZone) {
                fade = 0.5 * (1 - Math.cos((p.progress / fadeZone) * Math.PI));
              } else if (p.progress > 1 - fadeZone) {
                fade = 0.5 * (1 - Math.cos(((1 - p.progress) / fadeZone) * Math.PI));
              }
              const dimFactor = isDimmed ? 0.3 : 1;
              const opacity = p.maxOpacity * fade * dimFactor;

              return (
                <circle
                  key={p.id}
                  cx={pos.x}
                  cy={pos.y}
                  r={p.radius}
                  fill={ORANGE}
                  stroke="#fff"
                  strokeWidth={0.8}
                  opacity={opacity}
                  style={{ transition: 'opacity 0.3s ease-out' }}
                />
              );
            })}
          </g>
        );
      })}
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// Map Content — inner component with useMapContext
// ─────────────────────────────────────────────────────────────

function MapInner({ destinations, onMarkerEnter, onMarkerLeave, onMarkerClick, selectedCountry, activeCountry, onIndiaEnter, onIndiaLeave }) {
  return (
    <>
      {/* Layer 1: Base map (countries) — rendered first, stays underneath */}
      <Geographies geography={GEO_URL}>
        {({ geographies }) =>
          geographies.map((geo) => {
            const isIndia = geo.properties.name === 'India';
            return (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill={isIndia ? INDIA_GREEN : '#f7f7f4'}
                stroke={isIndia ? INDIA_GREEN : '#d9d9d4'}
                strokeWidth={0.5}
                style={{
                  default: { outline: 'none' },
                  hover: { outline: 'none', fill: isIndia ? INDIA_GREEN : '#efefea' },
                  pressed: { outline: 'none' },
                }}
              />
            );
          })
        }
      </Geographies>

      {/* Layer 2: Export routes — rendered after map, appear above country polygons */}
      <MapRoutes destinations={destinations} activeCountry={activeCountry} />

      {/* Destination markers with AnimatePresence for filter transitions */}
      <AnimatePresence>
        {destinations.map((d) => {
          const isActive = activeCountry?.country === d.country || selectedCountry?.country === d.country;
          const isDimmed = activeCountry !== null && !isActive;
          const markerOp = isActive ? 1 : (isDimmed ? 0.3 : 0.95);
          const glowOp = isActive ? 0.25 : (isDimmed ? 0.05 : 0.12);
          const glowR = isActive ? 12 : 7;
          return (
            <Marker
              key={d.country}
              coordinates={d.coords}
              onMouseEnter={(evt) => onMarkerEnter(d, evt)}
              onMouseLeave={onMarkerLeave}
              onClick={(e) => { e.stopPropagation(); onMarkerClick(d); }}
              style={{ default: { cursor: 'pointer' }, hover: { cursor: 'pointer' } }}
            >
              {/* Active glow ring */}
              <motion.circle
                r={glowR}
                fill={ORANGE}
                opacity={glowOp}
                filter={isActive ? 'url(#marker-glow)' : undefined}
                initial={{ opacity: 0, r: 0 }}
                animate={{ opacity: glowOp, r: glowR }}
                exit={{ opacity: 0, r: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
              {/* Main dot */}
              <motion.circle
                r={isActive ? 5 : 4}
                fill={ORANGE}
                stroke="#fff"
                strokeWidth={isActive ? 2 : 1.5}
                opacity={markerOp}
                initial={{ opacity: 0, r: 0 }}
                animate={{
                  opacity: markerOp,
                  r: isActive ? 5 : 4,
                  scale: isActive ? [1, 1.25, 1] : 1,
                }}
                exit={{ opacity: 0, r: 0 }}
                transition={{
                  duration: 0.25,
                  ease: 'easeOut',
                  scale: isActive ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.25 },
                }}
              />
            </Marker>
          );
        })}
      </AnimatePresence>

      {/* India origin marker — enhanced with radar rings */}
      <IndiaOriginMarker
        onMouseEnter={(evt) => onIndiaEnter(evt)}
        onMouseLeave={onIndiaLeave}
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// Stat Card
// ─────────────────────────────────────────────────────────────

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: 'easeOut' },
  }),
};

function StatCard({ stat, index }) {
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      custom={index}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
      variants={cardVariants}
      className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-sm text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      {stat.isCheck ? (
        <div className="mb-1 flex justify-center">
          <div className={`w-10 h-10 rounded-full bg-green-100 flex items-center justify-center transition-all duration-500 ${visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
            <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      ) : stat.sub ? (
        <>
          <div className="mb-1">
            <span className="font-display text-2xl sm:text-3xl font-bold text-amber-400">
              {visible ? stat.sub : '0'}
            </span>
          </div>
          <p className="text-[11px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest leading-tight">{stat.label}</p>
        </>
      ) : (
        <>
          <div className="mb-1">
            <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} visible={visible} />
          </div>
          <p className="text-[11px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest leading-tight">
            {stat.label}
          </p>
        </>
      )}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Export Coverage Card
// ─────────────────────────────────────────────────────────────

function ExportCoverageCard({ destinationCount }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-xl border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-gray-100">
        <div className="flex items-center justify-between mb-1.5">
          <h3 className="text-[10px] font-semibold text-green-700 tracking-[0.15em] uppercase">
            Global Export Coverage
          </h3>
          <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2.5 py-0.5 rounded-full">
            {destinationCount}
          </span>
        </div>
        <p className="text-[11px] text-gray-400 font-medium leading-relaxed">
          Supplying premium dehydrated products worldwide with consistent quality
        </p>
      </div>

      {/* Regions */}
      <div className="px-5 py-3 space-y-2.5">
        {REGION_COVERAGE.map((region) => (
          <div key={region} className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm font-medium text-gray-800">{region}</span>
          </div>
        ))}
      </div>

      {/* Origin */}
      <div className="mx-5 py-3 border-t border-gray-100">
        <div className="flex items-center gap-2.5 mb-2.5">
          <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-3 h-3 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-green-800">Origin</p>
            <p className="text-[11px] text-gray-500">Mahuva, Gujarat, India</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-3 h-3 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-green-800">Products</p>
            <div className="space-y-0.5">
              {SOURCE.products.map((p) => (
                <p key={p} className="text-[11px] text-gray-500 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mx-5 py-3 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-green-700">
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        Reliable Supply from India
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Rotating Business Messages
// ─────────────────────────────────────────────────────────────

const BUSINESS_MESSAGES = [
  'Serving Food Manufacturers',
  'Serving Importers & Distributors',
  'Serving Private Label Brands',
  'Serving Global Buyers',
  'Reliable Supply from India',
  'Documentation Ready Products',
  'Bulk Packaging Support',
  'Quality Assured Ingredients',
];

function RotatingMessages() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % BUSINESS_MESSAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="text-center mb-10 -mt-2"
    >
      {/* Label */}
      <p className="text-[10px] font-semibold text-green-700 tracking-[0.2em] uppercase mb-3">
        Global Network
      </p>

      {/* Rotating message with fixed-height container */}
      <div className="h-10 sm:h-11 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={BUSINESS_MESSAGES[index]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="font-display text-lg sm:text-xl font-bold text-green-900 leading-snug"
          >
            {BUSINESS_MESSAGES[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Gold underline accent */}
      <div className="flex justify-center mt-3">
        <div className="w-8 h-0.5 rounded-full bg-amber-400/70" />
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Export Workflow Timeline
// ─────────────────────────────────────────────────────────────

const WORKFLOW_STEPS = [
  { icon: MessageCircle,   title: 'Inquiry',              desc: 'Share your requirements with our team.' },
  { icon: ClipboardList,   title: 'Requirement Review',   desc: 'We evaluate specifications, quantity, and destination.' },
  { icon: FileText,        title: 'Sample & Specifications', desc: 'Samples and technical documents are provided.' },
  { icon: FileText,        title: 'Quotation',             desc: 'Pricing, packaging, and shipping terms are finalized.' },
  { icon: CheckCircle,     title: 'Order Confirmation',     desc: 'Production schedule and delivery timelines are agreed.' },
  { icon: Factory,         title: 'Production & Packing',   desc: 'Products are processed and packed under quality standards.' },
  { icon: Ship,            title: 'Shipment',               desc: 'Container loading and export logistics are managed.' },
  { icon: BadgeCheck,      title: 'Documentation',          desc: 'COA, origin documents, invoices, and export paperwork are prepared.' },
];

const stepCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: 'easeOut' },
  }),
};

function ExportWorkflowSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 bg-gray-50/60 overflow-hidden">
      <style>{`
        @keyframes connectorPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        .animate-connectorPulse {
          animation: connectorPulse 3s ease-in-out infinite;
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold text-green-700 tracking-widest uppercase mb-2">
            How We Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
            A streamlined export process ensuring quality, documentation, and timely delivery.
          </h2>
        </motion.div>

        {/* Desktop: horizontal timeline (8-col at xl+) */}
        <div className="hidden xl:block">
          <div className="relative">
            {/* Animated connector line */}
            <div className="absolute top-9 left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-0.5 rounded-full bg-gradient-to-r from-green-200 via-green-400/60 to-green-200 animate-connectorPulse" />

            {/* Steps */}
            <div className="grid grid-cols-8 gap-3">
              {WORKFLOW_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    custom={i}
                    initial="hidden"
                    animate={visible ? 'visible' : 'hidden'}
                    variants={stepCardVariants}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Circle with number + icon */}
                    <div className="relative mb-3">
                      <div className="w-14 h-14 rounded-full bg-white border-2 border-green-200 flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md group-hover:border-green-400">
                        <Icon className="w-5 h-5 text-green-700" />
                      </div>
                      {/* Number badge */}
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                        {i + 1}
                      </div>
                    </div>
                    {/* Title */}
                    <p className="text-[11px] font-bold text-gray-800 leading-tight mb-1">
                      {step.title}
                    </p>
                    {/* Description */}
                    <p className="text-[10px] text-gray-400 leading-relaxed px-0.5">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tablet: 2-column grid */}
        <div className="hidden md:grid xl:hidden grid-cols-2 gap-4">
          {WORKFLOW_STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                custom={i}
                initial="hidden"
                animate={visible ? 'visible' : 'hidden'}
                variants={stepCardVariants}
                className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group"
              >
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center transition-colors duration-300 group-hover:bg-green-100">
                      <Icon className="w-5 h-5 text-green-700" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 text-white text-[10px] font-bold flex items-center justify-center">
                      {i + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800 mb-0.5">{step.title}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden">
          <div className="relative pl-10">
            {/* Vertical connector line with pulse */}
            <div className="absolute left-[17px] top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-green-300 via-green-400/50 to-green-300 animate-connectorPulse" />

            <div className="space-y-5">
              {WORKFLOW_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    custom={i}
                    initial="hidden"
                    animate={visible ? 'visible' : 'hidden'}
                    variants={stepCardVariants}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[25px] top-1 w-4 h-4 rounded-full bg-white border-2 border-green-400 flex items-center justify-center z-10">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    </div>

                    {/* Card */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md group">
                      <div className="flex items-start gap-3">
                        <div className="relative flex-shrink-0">
                          <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center transition-colors duration-300 group-hover:bg-green-100">
                            <Icon className="w-4 h-4 text-green-700" />
                          </div>
                          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-white text-[8px] font-bold flex items-center justify-center">
                            {i + 1}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-800 mb-0.5">{step.title}</p>
                          <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Quality & Documentation Section
// ─────────────────────────────────────────────────────────────

const QUALITY_CARDS = [
  { icon: FileSpreadsheet,  title: 'Product Specifications',           desc: 'Detailed technical specifications for every product.' },
  { icon: BadgeCheck,       title: 'Certificate of Analysis (COA)',    desc: 'Quality reports ensuring compliance and consistency.' },
  { icon: MapPinned,        title: 'Country of Origin',                desc: 'Documents confirming the origin of products.' },
  { icon: Leaf,             title: 'Non-GMO Statement',                desc: 'Documentation supporting non-GMO requirements.' },
  { icon: ShieldCheck,      title: 'Allergen Statement',               desc: 'Information regarding allergen declarations.' },
  { icon: ClipboardCheck,   title: 'Supplier Questionnaire Support',   desc: 'Assistance for onboarding and qualification procedures.' },
  { icon: FileArchive,      title: 'Export Documentation',             desc: 'Invoices, packing lists, shipping and customs paperwork.' },
  { icon: FileCog,          title: 'Custom Documentation Support',     desc: 'Documents prepared according to customer requirements.' },
];

const qualityCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: 'easeOut' },
  }),
};

function QualityDocumentationSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold text-green-700 tracking-widest uppercase mb-2">
            Quality & Documentation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
            Supporting global buyers with product specifications, certificates, and export documentation.
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {QUALITY_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={i}
                initial="hidden"
                animate={visible ? 'visible' : 'hidden'}
                variants={qualityCardVariants}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group relative overflow-hidden"
              >
                {/* Gold accent bar */}
                <div className="absolute top-0 left-4 right-4 h-0.5 rounded-full bg-amber-400/40" />
                {/* Icon circle */}
                <div className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center mb-3 transition-colors duration-300 group-hover:bg-green-100">
                  <Icon className="w-5 h-5 text-green-700" />
                </div>
                {/* Title */}
                <p className="text-sm font-bold text-gray-800 mb-1.5">{card.title}</p>
                {/* Description */}
                <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 sm:mt-12 bg-gradient-to-r from-green-950 to-green-800 rounded-2xl p-6 sm:p-8 text-center shadow-lg"
        >
          <p className="font-display text-lg sm:text-xl font-bold text-white mb-1.5">
            Need specific documents?
          </p>
          <p className="text-sm text-green-200/80 max-w-xl mx-auto mb-5">
            Our team supports customer documentation requirements for international trade.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-green-950 font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Request Documentation
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Industries Served Section
// ─────────────────────────────────────────────────────────────

const INDUSTRIES = [
  { icon: Factory,         title: 'Food Manufacturers',             desc: 'Reliable ingredients for industrial food production.' },
  { icon: FlaskConical,    title: 'Seasoning & Spice Blenders',     desc: 'Consistent quality for seasoning and spice blends.' },
  { icon: UtensilsCrossed, title: 'Ready Meal Producers',           desc: 'Ingredients suitable for convenience and ready-to-eat foods.' },
  { icon: Popcorn,         title: 'Snack Manufacturers',            desc: 'Flavor solutions for chips and snack products.' },
  { icon: Soup,            title: 'Sauce & Soup Makers',            desc: 'Premium onion and garlic ingredients for liquid applications.' },
  { icon: Globe,           title: 'Importers & Distributors',       desc: 'Bulk supply with export documentation support.' },
  { icon: Package,         title: 'Private Label Brands',           desc: 'Custom packaging and repeat-order planning.' },
];

const industryCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.4, ease: 'easeOut' },
  }),
};

function IndustriesServedSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 bg-gray-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold text-green-700 tracking-widest uppercase mb-2">
            Industries Served
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
            Supporting manufacturers, processors, and distributors with reliable dehydrated ingredients and export-ready supply.
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {INDUSTRIES.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={i}
                initial="hidden"
                animate={visible ? 'visible' : 'hidden'}
                variants={industryCardVariants}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group relative overflow-hidden"
              >
                {/* Gold accent bar */}
                <div className="absolute top-0 left-4 right-4 h-0.5 rounded-full bg-amber-400/40" />
                {/* Icon circle */}
                <div className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center mb-3 transition-colors duration-300 group-hover:bg-green-100">
                  <Icon className="w-5 h-5 text-green-700" />
                </div>
                {/* Title */}
                <p className="text-sm font-bold text-gray-800 mb-1.5">{card.title}</p>
                {/* Description */}
                <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 sm:mt-12 bg-gradient-to-r from-green-950 to-green-800 rounded-2xl p-6 sm:p-8 text-center shadow-lg"
        >
          <p className="font-display text-lg sm:text-xl font-bold text-white mb-1.5">
            Need a supply partner for your industry?
          </p>
          <p className="text-sm text-green-200/80 max-w-xl mx-auto mb-5">
            Our team provides custom solutions for food manufacturers, distributors, and brands worldwide.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-green-950 font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Request Quote
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Capabilities Section
// ─────────────────────────────────────────────────────────────

const CAPABILITIES = [
  { icon: Boxes,        title: 'Bulk Supply',                 desc: 'Reliable bulk quantities for industrial and commercial buyers.' },
  { icon: PackagePlus,  title: 'Custom Packaging',            desc: 'Packaging options tailored to customer requirements.' },
  { icon: Tag,          title: 'Private Label Support',       desc: 'Solutions for private-label and branded products.' },
  { icon: Scale,        title: 'Consistent Specifications',   desc: 'Uniform quality and technical consistency across batches.' },
  { icon: FileCheck,    title: 'Export Documentation',        desc: 'Support for invoices, COA, origin certificates, and shipping paperwork.' },
  { icon: RefreshCcw,   title: 'Repeat Order Planning',       desc: 'Long-term supply planning and repeat-order management.' },
  { icon: ShieldCheck,  title: 'Quality Assurance',           desc: 'Products processed and packed under strict quality standards.' },
  { icon: ShipWheel,    title: 'Global Logistics Support',    desc: 'Assistance with international shipping and delivery coordination.' },
];

const capabilityCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: 'easeOut' },
  }),
};

function CapabilitiesSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold text-green-700 tracking-widest uppercase mb-2">
            Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
            Supporting global buyers with scalable supply, flexible packaging, and documentation-ready exports.
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {CAPABILITIES.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={i}
                initial="hidden"
                animate={visible ? 'visible' : 'hidden'}
                variants={capabilityCardVariants}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group relative overflow-hidden"
              >
                {/* Gold accent bar */}
                <div className="absolute top-0 left-4 right-4 h-0.5 rounded-full bg-amber-400/40" />
                {/* Icon circle */}
                <div className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center mb-3 transition-colors duration-300 group-hover:bg-green-100">
                  <Icon className="w-5 h-5 text-green-700" />
                </div>
                {/* Title */}
                <p className="text-sm font-bold text-gray-800 mb-1.5">{card.title}</p>
                {/* Description */}
                <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 sm:mt-12 bg-gradient-to-r from-green-950 to-green-800 rounded-2xl p-6 sm:p-8 text-center shadow-lg"
        >
          <p className="font-display text-lg sm:text-xl font-bold text-white mb-1.5">
            Need customized supply solutions?
          </p>
          <p className="text-sm text-green-200/80 max-w-xl mx-auto mb-5">
            Our team provides tailored supply chain support, packaging, and documentation for buyers worldwide.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-green-950 font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Contact Sales
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────

export default memo(function GlobalReachMap() {
  const [tooltip, setTooltip] = useState({ data: null, visible: false, x: 0, y: 0 });
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [activeCountry, setActiveCountry] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const mapContainerRef = useRef(null);
  const isOverTooltip = useRef(false);
  const hoverClearRef = useRef(null);

  const filteredDestinations = DESTINATIONS.filter((d) => {
    // Product filter
    if (activeFilter !== 'all' &&
        !d.products.includes(activeFilter === 'onion' ? 'Dehydrated Onion' : 'Dehydrated Garlic')) {
      return false;
    }
    // Region filter
    if (regionFilter !== 'all' && d.region !== regionFilter) {
      return false;
    }
    return true;
  });

  const MARKET_FILTERS = [
    { id: 'all', label: 'All Markets' },
    { id: 'North America', label: 'North America' },
    { id: 'Europe', label: 'Europe' },
    { id: 'Middle East', label: 'Middle East' },
    { id: 'Oceania', label: 'Oceania' },
  ];

  const handleMarkerEnter = useCallback((data, evt) => {
    // Cancel any pending hover clear
    if (hoverClearRef.current) {
      clearTimeout(hoverClearRef.current);
      hoverClearRef.current = null;
    }
    setActiveCountry(data);
    const rect = mapContainerRef.current?.getBoundingClientRect();
    if (rect) {
      setTooltip({
        data,
        visible: true,
        x: evt.clientX - rect.left,
        y: evt.clientY - rect.top,
      });
    }
  }, []);

  const handleMarkerLeave = useCallback(() => {
    // Debounce clear — allows moving to tooltip without flicker
    hoverClearRef.current = setTimeout(() => {
      if (!isOverTooltip.current) {
        setActiveCountry(null);
        setTooltip((prev) => ({ ...prev, visible: false, data: null }));
      }
    }, 120);
  }, []);

  const handleTooltipEnter = useCallback(() => {
    isOverTooltip.current = true;
    if (hoverClearRef.current) {
      clearTimeout(hoverClearRef.current);
      hoverClearRef.current = null;
    }
  }, []);

  const handleTooltipLeave = useCallback(() => {
    isOverTooltip.current = false;
    setActiveCountry(null);
    setTooltip((prev) => ({ ...prev, visible: false, data: null }));
  }, []);

  const handleMarkerClick = useCallback((d) => {
    // Toggle selection
    const next = selectedCountry?.country === d.country ? null : d;
    setSelectedCountry(next);
    setActiveCountry(next);
    // On mobile (no hover), show tooltip centered in map
    // On desktop, hover handles the tooltip — only manage selection state
    if (window.innerWidth < 1024) {
      const rect = mapContainerRef.current?.getBoundingClientRect();
      if (next && rect) {
        setTooltip({
          data: d,
          visible: true,
          x: rect.width / 2,
          y: Math.min(rect.height * 0.3, 140),
        });
      } else {
        setTooltip((prev) => ({ ...prev, visible: false, data: null }));
      }
    }
  }, [selectedCountry]);

  // Cleanup hover timer on unmount
  useEffect(() => {
    return () => {
      if (hoverClearRef.current) clearTimeout(hoverClearRef.current);
    };
  }, []);

  const handleMapBackgroundClick = useCallback(() => {
    // Tap outside any marker clears active state (mobile)
    setActiveCountry(null);
    setSelectedCountry(null);
    setTooltip((prev) => ({ ...prev, visible: false, data: null }));
  }, []);

  const handleIndiaEnter = useCallback((evt) => {
    const rect = mapContainerRef.current?.getBoundingClientRect();
    if (rect) {
      setTooltip({
        data: SOURCE,
        visible: true,
        x: evt.clientX - rect.left,
        y: evt.clientY - rect.top,
      });
    }
  }, []);

  return (
    <section className="relative py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-xs font-semibold text-green-700 tracking-widest uppercase mb-2">
            Global Reach
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
            Supplying Premium Products Worldwide
          </h2>
          <p className="mt-2 text-gray-500 text-sm max-w-2xl mx-auto">
            Supplying premium dehydrated onion and garlic products to international buyers
            with consistent quality and export-ready documentation.
          </p>
        </motion.div>

        {/* ── Rotating Business Messages ── */}
        <RotatingMessages />

        {/* ── Stats Cards ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-8">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* ── Map + Side Panel ── */}
        <div className="overflow-x-auto pb-2">
          <div className="flex flex-col lg:flex-row gap-6 min-w-[320px]">
            {/* ── Map Panel ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm relative"
              ref={mapContainerRef}
            >
              {/* Filter toolbar — scrollable on mobile */}
              <div className="overflow-x-auto scrollbar-hide border-b border-gray-100">
                {/* Product filter tabs */}
                <div className="flex items-center gap-2 px-5 py-3 min-w-max">
                  {[
                    { id: 'all', label: 'All Products' },
                    { id: 'onion', label: 'Dehydrated Onion' },
                    { id: 'garlic', label: 'Dehydrated Garlic' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider border border-green-950/20 transition-all duration-200 whitespace-nowrap ${
                        activeFilter === tab.id
                          ? 'bg-green-950 text-white border-green-950 shadow-sm'
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-green-50 hover:border-green-300 hover:text-green-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                  <span className="ml-auto text-xs text-gray-400 font-medium whitespace-nowrap">
                    {filteredDestinations.length} {filteredDestinations.length === 1 ? 'Destination' : 'Destinations'}
                  </span>
                </div>

                {/* Market region filter tabs */}
                <div className="flex items-center gap-2 px-5 py-2.5 min-w-max border-t border-gray-50">
                  {MARKET_FILTERS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setRegionFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider border transition-all duration-200 whitespace-nowrap ${
                        regionFilter === tab.id
                          ? 'bg-green-950 text-white border-green-950 shadow-sm'
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-green-50 hover:border-green-300 hover:text-green-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="relative" onClick={handleMapBackgroundClick}>
                <CountryTooltip
                  {...tooltip}
                  onMouseEnter={handleTooltipEnter}
                  onMouseLeave={handleTooltipLeave}
                />

                <ComposableMap
                  projection="geoMercator"
                  projectionConfig={{ scale: 120, center: [20, 20] }}
                  style={{ width: '100%', height: 'auto', backgroundColor: '#ffffff' }}
                  height={380}
                  
                >
                  <MapInner
                    destinations={filteredDestinations}
                    onMarkerEnter={handleMarkerEnter}
                    onMarkerLeave={handleMarkerLeave}
                    onMarkerClick={handleMarkerClick}
                    selectedCountry={selectedCountry}
                    activeCountry={activeCountry}
                    onIndiaEnter={handleIndiaEnter}
                    onIndiaLeave={handleMarkerLeave}
                  />
                </ComposableMap>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 px-5 py-3 border-t border-gray-100 text-xs text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#f58220] inline-block" />
                  Export destination
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#d4a843] inline-block" />
                  India (origin)
                </span>
                <span className="flex items-center gap-1.5 text-gray-400">
                  <svg className="w-3 h-3 animate-pulse" viewBox="0 0 24 24" fill="#f58220">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                  Hover for details
                </span>
              </div>
            </motion.div>

            {/* ── Right Side Panel ── */}
            <div className="lg:w-72 flex flex-col gap-4 flex-shrink-0">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <ExportCoverageCard destinationCount={filteredDestinations.length} />

                {/* Description */}
                <p className="mt-4 text-sm text-gray-600 leading-relaxed bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                  Hover over any destination marker to see the products exported to each country.
                  MKG International ensures consistent quality across all shipments.
                </p>

                {/* CTAs */}
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    to="/products"
                    className="flex items-center justify-between bg-green-950 hover:bg-green-800 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
                  >
                    Explore Our Products
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link
                    to="/contact"
                    className="flex items-center justify-between border border-gray-300 hover:border-green-800 text-gray-800 hover:text-green-800 font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
                  >
                    Request a Quote
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Export Workflow Timeline ── */}
      <ExportWorkflowSection />

      {/* ── Quality & Documentation ── */}
      <QualityDocumentationSection />

      {/* ── Industries Served ── */}
      <IndustriesServedSection />

      {/* ── Capabilities ── */}        <CapabilitiesSection />
    </section>
  );
});
