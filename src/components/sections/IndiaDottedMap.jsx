import { cn } from '@/utils/cn';

/**
 * Simplified geographic boundary polygon [lon, lat] for India's mainland outline
 * used to sample a clean, uniform dot-matrix silhouette.
 */
const INDIA_BOUNDARY = [
  [73.8, 32.5],
  [74.4, 34.4],
  [75.8, 35.4],
  [77.6, 35.8],
  [79.4, 34.3],
  [78.8, 32.6],
  [77.5, 31.5],
  [79.1, 30.9],
  [80.3, 30.1],
  [80.1, 29.0],
  [81.6, 28.0],
  [84.1, 27.5],
  [87.4, 26.5],
  [88.2, 27.3],
  [88.6, 28.0],
  [89.0, 26.8],
  [91.7, 27.0],
  [93.6, 28.0],
  [96.0, 29.1],
  [97.3, 28.1],
  [95.8, 27.0],
  [95.0, 25.7],
  [94.4, 24.3],
  [93.3, 22.7],
  [92.9, 22.0],
  [92.3, 23.6],
  [91.3, 23.7],
  [91.9, 24.9],
  [90.2, 25.2],
  [89.9, 26.0],
  [88.6, 25.2],
  [88.8, 22.1],
  [87.6, 21.6],
  [86.9, 20.5],
  [85.8, 19.8],
  [84.4, 18.8],
  [83.3, 17.7],
  [82.3, 16.6],
  [80.8, 15.8],
  [80.2, 14.0],
  [80.3, 13.0],
  [79.8, 11.5],
  [79.8, 10.3],
  [78.9, 9.2],
  [78.1, 8.7],
  [77.5, 8.08],
  [76.8, 8.5],
  [76.2, 9.9],
  [75.7, 11.2],
  [74.8, 12.9],
  [74.4, 14.5],
  [73.7, 15.5],
  [73.3, 17.0],
  [72.8, 19.0],
  [72.8, 20.5],
  [72.6, 21.6],
  [71.5, 20.9],
  [70.1, 21.6],
  [69.0, 22.3],
  [69.8, 22.9],
  [68.5, 23.6],
  [69.2, 24.2],
  [71.1, 24.6],
  [70.5, 26.8],
  [69.6, 27.0],
  [70.8, 28.0],
  [72.8, 29.0],
  [73.9, 30.2],
  [74.6, 31.6],
  [75.0, 32.3],
];

/**
 * Geographic [lon, lat] coordinates for each verified GreenCo Rated facility ID.
 */
const COMPANY_GEO_COORDS = {
  1: { lon: 76.85, lat: 28.11, shortLabel: 'Tapukara, RJ' },
  2: { lon: 80.89, lat: 17.67, shortLabel: 'Bhadrachalam, TG' },
  3: { lon: 73.98, lat: 18.14, shortLabel: 'Shirwal, MH' },
  4: { lon: 73.85, lat: 18.52, shortLabel: 'Pune, MH' },
  5: { lon: 76.64, lat: 15.17, shortLabel: 'Vijayanagar, KA' },
  6: { lon: 83.21, lat: 17.68, shortLabel: 'Vizag, AP' },
  7: { lon: 80.64, lat: 16.5, shortLabel: 'Vijayawada, AP' },
  8: { lon: 78.3, lat: 17.13, shortLabel: 'Mekaguda, TG' },
  9: { lon: 78.48, lat: 17.38, shortLabel: 'Hyderabad, TG' },
};

const MIN_LON = 68.0;
const MAX_LON = 97.6;
const MIN_LAT = 7.6;
const MAX_LAT = 36.2;
const VIEW_WIDTH = 400;
const VIEW_HEIGHT = 420;
const PAD_X = 18;
const PAD_Y = 16;

function projectPoint(lon, lat) {
  const x = PAD_X + ((lon - MIN_LON) / (MAX_LON - MIN_LON)) * (VIEW_WIDTH - PAD_X * 2);
  const y = PAD_Y + ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * (VIEW_HEIGHT - PAD_Y * 2);
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

function isPointInPolygon(lon, lat, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0];
    const yi = polygon[i][1];
    const xj = polygon[j][0];
    const yj = polygon[j][1];
    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

const INDIA_DOTS = (() => {
  const dots = [];
  const latStep = 0.68;
  const lonStep = 0.68;
  for (let lat = MAX_LAT - 0.3; lat >= MIN_LAT + 0.3; lat -= latStep) {
    for (let lon = MIN_LON + 0.3; lon <= MAX_LON - 0.3; lon += lonStep) {
      if (isPointInPolygon(lon, lat, INDIA_BOUNDARY)) {
        dots.push(projectPoint(lon, lat));
      }
    }
  }
  return dots;
})();

/**
 * Interactive dot-matrix India map inspired by @tailark/stats-2.
 * Highlights GreenCo Rated Company locations with glowing emerald/cyan pins.
 */
export function IndiaDottedMap({
  companies,
  activeId,
  onSelectCompany,
  className,
}) {
  return (
    <div className={cn('relative select-none', className)}>
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-auto w-full max-w-[440px] mx-auto overflow-visible"
        role="img"
        aria-label="Dotted map of India highlighting GreenCo Rated Companies"
      >
        <defs>
          <radialGradient id="indiaPinGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base India dot-matrix silhouette */}
        <g aria-hidden="true">
          {INDIA_DOTS.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r={1.7}
              className="fill-white/20"
            />
          ))}
        </g>

        {/* Highlighted GreenCo Rated Company pins */}
        {companies.map((company) => {
          const geo = COMPANY_GEO_COORDS[company.id];
          if (!geo) return null;
          const pos = projectPoint(geo.lon, geo.lat);
          const isActive = company.id === activeId;

          return (
            <g
              key={company.id}
              transform={`translate(${pos.x}, ${pos.y})`}
              className="cursor-pointer focus:outline-none"
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${company.company} in ${company.location}`}
              aria-pressed={isActive}
              onMouseEnter={() => onSelectCompany(company.id)}
              onFocus={() => onSelectCompany(company.id)}
              onClick={() => onSelectCompany(company.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCompany(company.id);
                }
              }}
            >
              {/* Invisible generous hit target */}
              <circle r={12} fill="transparent" />

              {/* Outer glow / pulse for active pin */}
              {isActive && (
                <>
                  <circle r={18} fill="url(#indiaPinGlow)" />
                  <circle
                    r={10}
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="1.2"
                    strokeOpacity="0.6"
                    className="animate-ping"
                    style={{ animationDuration: '2.4s' }}
                  />
                </>
              )}

              {/* Core glowing dot */}
              <circle
                r={isActive ? 4.8 : 3.2}
                className={cn(
                  'transition-all duration-200',
                  isActive
                    ? 'fill-[#34D399] stroke-white stroke-[1.5]'
                    : 'fill-[#2DD4BF]/85 hover:fill-[#34D399]'
                )}
              />

              {/* Floating city label for active pin */}
              {isActive && (
                <g transform="translate(0, -14)" className="pointer-events-none">
                  <rect
                    x={-52}
                    y={-18}
                    width={104}
                    height={19}
                    rx={9.5}
                    fill="#12261A"
                    stroke="#34D399"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                  <text
                    x={0}
                    y={-5.5}
                    textAnchor="middle"
                    className="fill-white font-sans text-[9px] font-semibold"
                  >
                    {geo.shortLabel}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
