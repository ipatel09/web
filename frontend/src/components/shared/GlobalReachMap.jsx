import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
  name: 'MKG International Inc.',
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

function CountryTooltip({ data, visible, x, y }) {
  if (!visible || !data) return null;
  const isIndia = data === SOURCE;
  return (
    <div
      className="absolute z-50 pointer-events-none"
      style={{ left: x, top: y, transform: 'translate(-50%, -100%)', marginTop: -10 }}
    >
      <div className="bg-green-950 text-white rounded-xl px-4 py-3 shadow-xl border border-green-700/50 min-w-[170px] backdrop-blur-sm">
        {/* Header */}
        <div className="flex items-center gap-2 mb-1">
          {data.flag && <span className="text-base leading-none">{data.flag}</span>}
          <p className="font-semibold text-sm">{data.country}</p>
        </div>
        {isIndia ? (
          <>
            <p className="text-[10px] text-green-300">{data.location}</p>
            <div className="border-t border-green-800 pt-1.5 mt-1.5">
              <p className="text-[10px] text-green-400 font-medium mb-1">Premium Exporter of</p>
              {data.products.map((p) => (
                <p key={p} className="text-[11px] text-green-100 flex items-center gap-1">
                  <span className="w-1 h-1 bg-amber-400 rounded-full flex-shrink-0" /> {p}
                </p>
              ))}
            </div>
          </>
        ) : (
          <>
            {data.region && <p className="text-[10px] text-green-300 mb-1">{data.region}</p>}
            <div className="border-t border-green-800 pt-1.5 mt-1">
              <p className="text-[10px] text-green-400 font-medium mb-1">Products:</p>
              {data.products.map((p) => (
                <p key={p} className="text-[11px] text-green-100 flex items-center gap-1">
                  <span className="w-1 h-1 bg-amber-400 rounded-full flex-shrink-0" /> {p}
                </p>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="flex justify-center -mt-px">
        <div className="w-3 h-3 bg-green-950 border-r border-b border-green-700/50 rotate-45 -mt-1.5" />
      </div>
    </div>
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
  </defs>
);

function MapRoutes({ destinations }) {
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

  // ── Initialize particles & start requestAnimationFrame loop ──
  useEffect(() => {
    if (routes.length === 0) return;

    // Flush stale path cache from previous route set
    pathCache.current = {};

    // Seed 1–3 particles per route at random starting positions
    const initial = [];
    routes.forEach((route, idx) => {
      const count = 1 + Math.floor(Math.random() * 3); // 1, 2, or 3
      for (let i = 0; i < count; i++) {
        initial.push({
          id: `${route.country}-${i}`,
          routeIdx: idx,
          progress: Math.random(),
          duration: 3000 + Math.random() * 7000, // 3–10s
          maxOpacity: 0.5 + Math.random() * 0.5,  // 0.5–1.0
          speedMod: 0.8 + Math.random() * 0.5,     // 0.8–1.3
          delayRemaining: 0,                        // 0 = moving, >0 = resting at destination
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
          // Particle resting at destination — count down the delay
          if (p.delayRemaining > 0) {
            const nextDelay = p.delayRemaining - delta;
            return nextDelay <= 0
              ? {
                  ...p,
                  progress: 0,
                  delayRemaining: 0,
                  duration: 3000 + Math.random() * 7000,
                  maxOpacity: 0.5 + Math.random() * 0.5,
                  speedMod: 0.8 + Math.random() * 0.5,
                }
              : { ...p, delayRemaining: nextDelay };
          }

          // Particle in transit — advance along the path
          let progress = p.progress + (delta / p.duration) * p.speedMod;

          // Arrived at destination — enter rest period before respawn
          if (progress >= 1) {
            return {
              ...p,
              progress: 1,
              delayRemaining: Math.random() * 5000, // 0–5s delay variation
            };
          }

          return { ...p, progress };
        }),
      );

      animRef.current = requestAnimationFrame(tick);
    };

    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [routes]);

  // ── Resolve a (x, y) position on an SVG path at a given progress ──
  function getPointOnPath(pathStr, progress) {
    if (!pathCache.current[pathStr]) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('d', pathStr);
      pathCache.current[pathStr] = el;
    }
    try {
      const pathEl = pathCache.current[pathStr];
      const len = pathEl.getTotalLength();
      const pt = pathEl.getPointAtLength(progress * len);
      return { x: pt.x, y: pt.y };
    } catch {
      return { x: 0, y: 0 };
    }
  }

  return (
    <>
      {glowFilter}
      {routes.map((r, routeIdx) => {
        const routeParticles = particles.filter((p) => p.routeIdx === routeIdx);
        return (
          <g key={r.country}>
            {/* Dashed trade route line */}
            <path
              d={r.path}
              stroke={ROUTE_COLOR}
              strokeWidth={1}
              fill="none"
              opacity={0.55}
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Animated particles — JS-driven for per-loop randomization */}
            {routeParticles.map((p) => {
              // Skip rendering while particle rests at destination (delay period)
              if (p.delayRemaining > 0) return null;

              const pos = getPointOnPath(r.path, p.progress);
              // Slight ease-in / ease-out at start and end
              let opacity = p.maxOpacity;
              if (p.progress < 0.15) {
                opacity *= p.progress / 0.15;
              } else if (p.progress > 0.85) {
                opacity *= (1 - p.progress) / 0.15;
              }
              return (
                <circle
                  key={p.id}
                  cx={pos.x}
                  cy={pos.y}
                  r={2.5}
                  fill={ORANGE}
                  stroke="#fff"
                  strokeWidth={0.8}
                  opacity={opacity}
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

function MapInner({ destinations, onMarkerEnter, onMarkerLeave, onMarkerClick, selectedCountry, onIndiaEnter, onIndiaLeave }) {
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
      <MapRoutes destinations={destinations} />

      {/* Destination markers with AnimatePresence for filter transitions */}
      <AnimatePresence>
        {destinations.map((d) => (
          <Marker
            key={d.country}
            coordinates={d.coords}
            onMouseEnter={(evt) => onMarkerEnter(d, evt)}
            onMouseLeave={onMarkerLeave}
            onClick={() => onMarkerClick(d)}
            style={{ default: { cursor: 'pointer' }, hover: { cursor: 'pointer' } }}
          >
            <motion.circle
              r={selectedCountry?.country === d.country ? 6 : 4}
              fill={ORANGE}
              stroke="#fff"
              strokeWidth={selectedCountry?.country === d.country ? 2 : 1.5}
              opacity={0.95}
              initial={{ opacity: 0, r: 0 }}
              animate={{ opacity: 0.95, r: selectedCountry?.country === d.country ? 6 : 4 }}
              exit={{ opacity: 0, r: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.circle
              r={selectedCountry?.country === d.country ? 10 : 7}
              fill={ORANGE}
              opacity={selectedCountry?.country === d.country ? 0.3 : 0.15}
              initial={{ opacity: 0, r: 0 }}
              animate={{ opacity: selectedCountry?.country === d.country ? 0.3 : 0.15, r: selectedCountry?.country === d.country ? 10 : 7 }}
              exit={{ opacity: 0, r: 0 }}
              transition={{ duration: 0.3 }}
            />
          </Marker>
        ))}
      </AnimatePresence>

      {/* India origin marker — larger, with glow */}
      <Marker
        coordinates={SOURCE.coords}
        onMouseEnter={(evt) => onIndiaEnter(evt)}
        onMouseLeave={onIndiaLeave}
        style={{ default: { cursor: 'pointer' } }}
      >
        {/* Pulse ring */}
        <circle r={14} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.3} className="animate-ping" />
        {/* Glow ring */}
        <circle r={10} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.25} filter="url(#india-glow)" />
        {/* Main dot */}
        <circle r={7} fill={INDIA_GREEN} stroke={GOLD} strokeWidth={2.5} />
        {/* Inner dot */}
        <circle r={3} fill={GOLD} opacity={0.9} />
      </Marker>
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
      className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-sm text-center"
    >
      {stat.isCheck ? (
        <div className="mb-1 flex justify-center">
          <div className={`w-10 h-10 rounded-full bg-green-100 flex items-center justify-center transition-all duration-500 ${visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
            <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      ) : (
        <div className="mb-1">
          <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} visible={visible} />
        </div>
      )}
      <p className="text-[11px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest leading-tight">
        {stat.label}
      </p>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Export Coverage Card
// ─────────────────────────────────────────────────────────────

function ExportCoverageCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
    >
      <h3 className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-4">
        Global Export Coverage
      </h3>
      <div className="space-y-3">
        {REGION_COVERAGE.map((region) => (
          <div key={region} className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm font-medium text-gray-800">{region}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2 text-xs text-green-700 font-semibold">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Reliable Supply from India
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────

export default function GlobalReachMap() {
  const [tooltip, setTooltip] = useState({ data: null, visible: false, x: 0, y: 0 });
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const mapContainerRef = useRef(null);

  const filteredDestinations = activeFilter === 'all'
    ? DESTINATIONS
    : DESTINATIONS.filter((d) =>
        activeFilter === 'onion'
          ? d.products.includes('Dehydrated Onion')
          : d.products.includes('Dehydrated Garlic')
      );

  const handleMarkerEnter = useCallback((data, evt) => {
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
    setTooltip((prev) => ({ ...prev, visible: false, data: null }));
  }, []);

  const handleMarkerClick = useCallback((d) => {
    // Toggle selection
    const next = selectedCountry?.country === d.country ? null : d;
    setSelectedCountry(next);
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

        {/* ── Stats Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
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
              {/* Product filter tabs */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 flex-wrap">
                {[
                  { id: 'all', label: 'All Products' },
                  { id: 'onion', label: 'Dehydrated Onion' },
                  { id: 'garlic', label: 'Dehydrated Garlic' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider border transition-all ${
                      activeFilter === tab.id
                        ? 'bg-green-950 text-white border-green-950'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-green-800 hover:text-green-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <span className="ml-auto text-xs text-gray-400 font-medium whitespace-nowrap">
                  {filteredDestinations.length} destinations
                </span>
              </div>

              {/* Map */}
              <div className="relative">
                <CountryTooltip {...tooltip} />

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
                <ExportCoverageCard />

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
    </section>
  );
}
