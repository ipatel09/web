import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
} from 'react-simple-maps';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// India — source
const SOURCE = { coords: [78.9629, 20.5937], label: 'MKG International · India' };

const DESTINATIONS = [
  { coords: [10.4515, 51.1657], country: 'Germany',      cat: 'onion'  },
  { coords: [5.2913,  52.1326], country: 'Netherlands',  cat: 'garlic' },
  { coords: [-3.436,  55.378],  country: 'United Kingdom', cat: 'onion' },
  { coords: [19.145,  51.919],  country: 'Poland',       cat: 'onion'  },
  { coords: [12.567,  41.872],  country: 'Italy',        cat: 'garlic' },
  { coords: [53.847,  23.424],  country: 'UAE',          cat: 'onion'  },
  { coords: [45.079,  23.886],  country: 'Saudi Arabia', cat: 'garlic' },
  { coords: [-95.712, 37.09],   country: 'USA',          cat: 'onion'  },
  { coords: [-102.55, 23.634],  country: 'Mexico',       cat: 'garlic' },
  { coords: [-51.925, -14.235], country: 'Brazil',       cat: 'onion'  },
  { coords: [101.975, 4.210],   country: 'Malaysia',     cat: 'garlic' },
  { coords: [108.277, 14.058],  country: 'Vietnam',      cat: 'onion'  },
  { coords: [104.195, 35.861],  country: 'China',        cat: 'garlic' },
  { coords: [138.252, 36.204],  country: 'Japan',        cat: 'onion'  },
  { coords: [30.802,  26.820],  country: 'Egypt',        cat: 'onion'  },
  { coords: [22.937, -30.559],  country: 'South Africa', cat: 'garlic' },
  { coords: [133.775,-25.274],  country: 'Australia',    cat: 'onion'  },
];

const TABS = [
  { id: 'all',    label: 'ALL' },
  { id: 'onion',  label: 'DEHYDRATED ONION' },
  { id: 'garlic', label: 'DEHYDRATED GARLIC' },
];

const STATS = [
  { label: 'Export Destinations', value: '15+' },
  { label: 'Continents Reached',  value: '5'   },
  { label: 'Product Variants',    value: '6+'  },
  { label: 'Distribution',        value: 'Global' },
];

export default function GlobalReachMap() {
  const [active, setActive] = useState('all');

  const visible = active === 'all'
    ? DESTINATIONS
    : DESTINATIONS.filter(d => d.cat === active);

  return (
    <section className="py-16 sm:py-20 bg-[#f5f2ee]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-green-700 tracking-widest uppercase mb-2">Global Reach</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
            From India to the World
          </h2>
          <p className="mt-2 text-gray-500 text-sm max-w-xl">
            Premium dehydrated onion &amp; garlic sourced from Gujarat, exported to buyers across 5 continents.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Map Panel ── */}
          <div className="lg:flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">

            {/* Tabs */}
            <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 flex-wrap">
              {TABS.map(tab => (
                <button key={tab.id} onClick={() => setActive(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider border transition-all ${
                    active === tab.id
                      ? 'bg-green-950 text-white border-green-950'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-green-800 hover:text-green-800'
                  }`}>
                  {tab.label}
                </button>
              ))}
              <span className="ml-auto text-xs text-gray-400 font-medium">
                {visible.length} destinations
              </span>
            </div>

            {/* Real world map */}
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{ scale: 120, center: [20, 20] }}
              style={{ width: '100%', height: 'auto' }}
              height={380}
            >
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map(geo => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#e8e3db"
                      stroke="#d4cec6"
                      strokeWidth={0.5}
                      style={{ default: { outline: 'none' }, hover: { outline: 'none' }, pressed: { outline: 'none' } }}
                    />
                  ))
                }
              </Geographies>

              {/* Arc lines from India to each destination */}
              {visible.map((d, i) => (
                <Line
                  key={i}
                  from={SOURCE.coords}
                  to={d.coords}
                  stroke="#2d6a4f"
                  strokeWidth={1}
                  strokeDasharray="4 3"
                  strokeLinecap="round"
                  style={{ opacity: 0.5 }}
                />
              ))}

              {/* Destination markers */}
              {visible.map((d, i) => (
                <Marker key={i} coordinates={d.coords}>
                  <circle r={4} fill="#e07b39" stroke="#fff" strokeWidth={1} opacity={0.9} />
                  <circle r={8} fill="#e07b39" opacity={0.15} />
                </Marker>
              ))}

              {/* Source marker — India */}
              <Marker coordinates={SOURCE.coords}>
                <circle r={6} fill="#1a4731" stroke="#fff" strokeWidth={1.5} />
                <circle r={12} fill="#1a4731" opacity={0.2} />
                <text
                  textAnchor="start"
                  x={10}
                  y={4}
                  style={{ fontSize: 9, fontWeight: 600, fill: '#1a4731' }}
                >
                  {SOURCE.label}
                </text>
              </Marker>
            </ComposableMap>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-5 px-5 py-3 border-t border-gray-100 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#e07b39] inline-block" />
                Destination country
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#1a4731] inline-block" />
                MKG International — India
              </span>
              <span className="flex items-center gap-1.5 italic">
                <span className="text-gray-400 tracking-widest">- - -</span>
                Export flow
              </span>
            </div>
          </div>

          {/* ── Right Panel ── */}
          <div className="lg:w-72 flex flex-col gap-4">

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map(s => (
                <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                  <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase leading-tight mb-2">
                    {s.label}
                  </p>
                  <p className="font-display text-2xl font-bold text-gray-900">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">
              Filter by product category to see where each line is exported.
              Destinations vary by season and order volume. Contact us to confirm
              availability and shipping to your region.
            </p>

            {/* CTAs */}
            <div className="flex flex-col gap-2 mt-auto">
              <Link to="/products"
                className="flex items-center justify-between bg-green-950 hover:bg-green-800 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors">
                Explore Our Products
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/contact"
                className="flex items-center justify-between border border-gray-300 hover:border-green-800 text-gray-800 hover:text-green-800 font-semibold text-sm px-5 py-3 rounded-lg transition-colors">
                Request a Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
