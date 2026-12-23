import { useState } from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { CITIES, CitySeoPage } from '../data/citiesData';

interface InteractiveZoneMapProps {
  onNavigate: (route: string) => void;
  activeCitySlug?: string;
}

export function InteractiveZoneMap({
  onNavigate,
  activeCitySlug = 'crecy-la-chapelle',
}: InteractiveZoneMapProps) {
  const [selectedSlug, setSelectedSlug] = useState(activeCitySlug);
  const selectedCity: CitySeoPage = CITIES.find((c) => c.slug === selectedSlug) || CITIES[0];
  const baseCity = CITIES.find((c) => c.slug === 'crecy-la-chapelle') || CITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 bg-neutral-950 rounded-lg border border-neutral-800 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="font-display font-bold text-white text-base">
              Pays Créçois &amp; Vallée du Grand Morin (77)
            </p>
            <p className="text-xs text-neutral-400">
              Cliquez sur une commune autour de Crécy-la-Chapelle pour voir sa page locale
            </p>
          </div>
          <span className="text-xs text-red-400 font-semibold whitespace-nowrap shrink-0 tabular-nums">
            {CITIES.length} communes
          </span>
        </div>

        <div className="relative w-full aspect-[540/400] bg-neutral-900 rounded-md border border-neutral-800 overflow-hidden">
          <svg
            viewBox="0 0 540 400"
            className="w-full h-full"
            role="img"
            aria-label="Carte interactive des communes autour de Crécy-la-Chapelle en Seine-et-Marne (77)"
          >
            <defs>
              <pattern id="grid77" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
              </pattern>
              <radialGradient
                id="crecyRadius"
                cx={baseCity.mapPos.x}
                cy={baseCity.mapPos.y}
                r="240"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.30" />
                <stop offset="55%" stopColor="#DC2626" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="540" height="400" fill="url(#grid77)" />

            {/* Stylized forest patch south-east */}
            <path
              d="M 210 300 Q 290 295 375 320 Q 430 335 450 385 L 200 390 Z"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1"
            />
            <text x="330" y="368" fill="#64748B" fontSize="9.5" fontWeight="600" textAnchor="middle">
              Bois de la Brie
            </text>

            {/* La Marne curve (North) */}
            <path
              d="M 10 92 Q 120 75 210 85 Q 295 62 380 58 Q 460 55 535 42"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.26"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text x="475" y="40" fill="#7DD3FC" fontSize="9.5" fontWeight="600" opacity="0.65">
              La Marne
            </text>

            {/* Le Grand Morin curve (through Crécy-la-Chapelle) */}
            <path
              d="M 15 190 Q 95 210 185 245 Q 245 232 275 220 Q 345 245 460 212 L 535 205"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.34"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text x="468" y="242" fill="#7DD3FC" fontSize="9" fontWeight="600" opacity="0.72">
              Le Grand Morin
            </text>

            {/* Coverage glow centered on Crécy-la-Chapelle */}
            <circle cx={baseCity.mapPos.x} cy={baseCity.mapPos.y} r="230" fill="url(#crecyRadius)" />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="95"
              fill="none"
              stroke="#EF4444"
              strokeOpacity="0.32"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="185"
              fill="none"
              stroke="#EF4444"
              strokeOpacity="0.18"
              strokeDasharray="4 6"
              strokeWidth="1"
            />

            {/* Connection lines from Crécy-la-Chapelle */}
            {CITIES.filter((c) => c.slug !== 'crecy-la-chapelle').map((city) => (
              <line
                key={`line-${city.slug}`}
                x1={baseCity.mapPos.x}
                y1={baseCity.mapPos.y}
                x2={city.mapPos.x}
                y2={city.mapPos.y}
                stroke={selectedSlug === city.slug ? '#EF4444' : '#64748B'}
                strokeOpacity={selectedSlug === city.slug ? 0.9 : 0.28}
                strokeWidth={selectedSlug === city.slug ? 2 : 1}
              />
            ))}

            {/* City markers */}
            {CITIES.map((city) => {
              const isSelected = selectedSlug === city.slug;
              const isBase = city.slug === 'crecy-la-chapelle';
              const shortLabel =
                city.slug === 'couilly-pont-aux-dames'
                  ? 'Couilly'
                  : city.slug === 'bailly-romainvilliers'
                  ? 'Bailly-R.'
                  : city.slug === 'villiers-sur-morin'
                  ? 'Villiers-s/M.'
                  : city.slug === 'crecy-la-chapelle'
                  ? 'Crécy-la-Chapelle'
                  : city.name;

              const labelOffsetY =
                city.slug === 'voulangis' || city.slug === 'villiers-sur-morin' || city.slug === 'guerard' || city.slug === 'serris'
                  ? 22
                  : -14;
              const boxWidth = Math.max(54, shortLabel.length * 5.7 + 14);

              return (
                <g
                  key={city.slug}
                  transform={`translate(${city.mapPos.x}, ${city.mapPos.y})`}
                  onClick={() => setSelectedSlug(city.slug)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Sélectionner ${city.name} (${city.postalCode})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSlug(city.slug);
                    }
                  }}
                >
                  {isSelected && (
                    <circle r={isBase ? 18 : 14} fill="#DC2626" fillOpacity="0.28" />
                  )}
                  <circle
                    r={isBase ? 8.5 : isSelected ? 7.5 : 5.5}
                    fill={isSelected ? '#DC2626' : isBase ? '#EF4444' : '#F8FAFC'}
                    stroke={isSelected ? '#FFFFFF' : '#0F172A'}
                    strokeWidth={isSelected ? 2.5 : 2}
                  />
                  <rect
                    x={-boxWidth / 2}
                    y={labelOffsetY - 11}
                    width={boxWidth}
                    height={17}
                    rx="3"
                    fill={isSelected ? '#C81E1E' : '#0F172A'}
                    fillOpacity={isSelected ? 1 : 0.88}
                    stroke={isSelected ? '#FCA5A5' : '#334155'}
                    strokeWidth="0.75"
                  />
                  <text
                    y={labelOffsetY + 1}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={isSelected || isBase ? '8.8' : '8.2'}
                    fontWeight={isSelected || isBase ? '700' : '600'}
                  >
                    {shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
          <span>Adresse référencée : Crécy-la-Chapelle (77580)</span>
          <span>Communes voisines ciblées (rayon ~15 km)</span>
        </div>
      </div>

      {/* Selected City Panel */}
      <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-red-700 mb-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>
              {selectedCity.department} · {selectedCity.postalCode}
            </span>
          </div>

          <h3 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
            Couvreur à {selectedCity.name}
          </h3>

          <p className="text-xs font-medium text-neutral-500 flex items-center gap-2 mb-4 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
            <span>{selectedCity.distanceFromBase}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedCity.driveTime}</span>
          </p>

          <p className="text-sm text-neutral-600 leading-relaxed mb-5">
            {selectedCity.heroIntro}
          </p>

          <div className="border-t border-neutral-200 pt-4 mb-5">
            <p className="text-xs font-semibold text-neutral-900 mb-2.5">
              Quartiers &amp; secteurs locaux :
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {selectedCity.neighborhoods.join(' · ')}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate(selectedCity.route)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors"
          >
            <span>Voir la page {selectedCity.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 border-t border-neutral-100">
            {CITIES.map((city) => (
              <button
                key={city.slug}
                type="button"
                onClick={() => setSelectedSlug(city.slug)}
                className={`text-xs font-semibold transition-colors ${
                  selectedSlug === city.slug
                    ? 'text-red-700 underline underline-offset-4'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
