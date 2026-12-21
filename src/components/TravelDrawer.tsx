import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { Compass, MapPin, X } from 'lucide-react';
import { TRAVEL_CITIES, TRAVEL_HIGHLIGHTS, TravelCity, TravelRegion } from '../data/travel';

interface TravelDrawerProps {
  open: boolean;
  onClose: () => void;
}

const REGION_TABS: { id: TravelRegion; label: string; center: [number, number]; scale: number }[] = [
  { id: 'all', label: 'World (43)', center: [10, 26], scale: 122 },
  { id: 'na', label: 'US & Canada (27)', center: [-82, 39], scale: 520 },
  { id: 'emea', label: 'Europe & ME (5)', center: [28, 40], scale: 360 },
  { id: 'asia', label: 'India & Japan (11)', center: [105, 25], scale: 340 },
];

export function TravelDrawer({ open, onClose }: TravelDrawerProps) {
  const [region, setRegion] = useState<TravelRegion>('all');
  const [hovered, setHovered] = useState<TravelCity | null>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const countriesGeo = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    return feature(topo, topo.objects.countries);
  }, []);

  const width = 620;
  const height = 310;
  const tab = REGION_TABS.find((t) => t.id === region)!;

  const { pathGen, projection } = useMemo(() => {
    const proj = geoNaturalEarth1()
      .center(tab.center)
      .scale(tab.scale)
      .translate([width / 2, height / 2]);
    return { pathGen: geoPath().projection(proj), projection: proj };
  }, [tab.center, tab.scale]);

  const visibleCities =
    region === 'all'
      ? TRAVEL_CITIES
      : TRAVEL_CITIES.filter((c) => c.region === region);

  if (!open) return null;

  return createPortal(
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Travel map and cities visited"
      onClick={onClose}
    >
      <div className="drawer-panel travel-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar mono">
          <div className="drawer-ref-group">
            <Compass size={13} />
            <span>PASSPORT · {TRAVEL_CITIES.length} CITIES</span>
          </div>
          <button
            className="drawer-close-btn mono"
            onClick={onClose}
            aria-label="Close travel map"
          >
            ESC <X size={15} />
          </button>
        </div>

        <div className="drawer-content">
          <h2 className="drawer-title">Places I’ve been</h2>
          <p className="drawer-subtitle">
            43 cities across 8 countries — from Agra, Mysore &amp; Tokyo to Ocean City sunsets,
            Toronto, and Montreal weekends.
          </p>

          <div className="drawer-metrics travel-stats">
            <div className="drawer-metric-cell">
              <span className="drawer-metric-val">{TRAVEL_CITIES.length}</span>
              <span className="drawer-metric-lbl mono">Cities</span>
            </div>
            <div className="drawer-metric-cell">
              <span className="drawer-metric-val">8</span>
              <span className="drawer-metric-lbl mono">Countries</span>
            </div>
            <div className="drawer-metric-cell">
              <span className="drawer-metric-val">3</span>
              <span className="drawer-metric-lbl mono">Continents</span>
            </div>
            <div className="drawer-metric-cell">
              <span className="drawer-metric-val">Next…</span>
              <span className="drawer-metric-lbl mono">TBD</span>
            </div>
          </div>

          <div className="demo-tabs">
            {REGION_TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setRegion(t.id);
                  setHovered(null);
                }}
                className={`demo-tab mono ${region === t.id ? 'is-active' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Real geographic coastline map */}
          <div className="world-map-wrap">
            <svg viewBox={`0 0 ${width} ${height}`} className="world-map-svg" role="img" aria-label="World map showing visited cities">
              <g>
                {countriesGeo.features.map((f, idx) => (
                  <path
                    key={idx}
                    d={pathGen(f) ?? ''}
                    className="map-land"
                  />
                ))}
              </g>
              <g>
                {TRAVEL_CITIES.map((city) => {
                  const coords = projection([city.lon, city.lat]);
                  if (!coords) return null;
                  const [x, y] = coords;
                  if (x < -10 || x > width + 10 || y < -10 || y > height + 10) return null;
                  const isActive = hovered?.name === city.name;
                  const inFilter = region === 'all' || city.region === region;
                  return (
                    <g
                      key={city.name}
                      onMouseEnter={() => setHovered(city)}
                      onMouseLeave={() => setHovered(null)}
                      style={{ cursor: 'pointer' }}
                    >
                      {isActive && (
                        <circle cx={x} cy={y} r={9} className="map-pin-halo" />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 5 : inFilter ? 3.5 : 2.2}
                        className={`map-pin ${inFilter ? 'is-in' : 'is-dim'}`}
                      />
                    </g>
                  );
                })}
              </g>
            </svg>
            <div className="map-tooltip mono">
              {hovered ? (
                <>
                  <MapPin size={12} /> <strong>{hovered.name}</strong> · {hovered.country}
                </>
              ) : (
                <span>Hover any pin to inspect a city</span>
              )}
            </div>
          </div>

          {/* Photo highlights */}
          <div className="drawer-block">
            <h3 className="drawer-heading mono">SNAPSHOTS</h3>
            <div className="travel-photo-grid">
              {TRAVEL_HIGHLIGHTS.map((p) => (
                <figure key={p.city} className="travel-snap">
                  <img
                    src={`${import.meta.env.BASE_URL}${p.src}`}
                    alt={p.city}
                    className="travel-snap-img"
                  />
                  <figcaption>
                    <strong>{p.city}</strong>
                    <span className="mono">{p.subtitle}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Clean city index */}
          <div className="drawer-block">
            <h3 className="drawer-heading mono">
              {region === 'all' ? 'ALL CITIES VISITED' : `${tab.label.toUpperCase()}`}
            </h3>
            <div className="city-chip-grid">
              {visibleCities.map((c) => (
                <button
                  key={c.name}
                  className={`city-chip ${hovered?.name === c.name ? 'is-active' : ''}`}
                  onMouseEnter={() => setHovered(c)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <MapPin size={10} />
                  <span>{c.name}</span>
                  <span className="mono city-cc">{c.country}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
