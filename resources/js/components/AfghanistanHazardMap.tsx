import {
    AFG_MAP_VIEWBOX,
    afghanistanProvinces,
    type AfghanistanProvince,
} from './afghanistan-provinces';

const displayName: Record<string, string> = {
    Hilmand: 'Helmand',
    Hirat: 'Herat',
    SariPul: 'Sar-e Pol',
    Paktya: 'Paktia',
};

function labelFor(province: AfghanistanProvince): string {
    return displayName[province.name] ?? province.name;
}

const hazardProvinces = afghanistanProvinces.filter((province) => province.kind);

const legend = [
    { key: 'flood', label: 'Flood', tone: '#5eb8ff' },
    { key: 'quake', label: 'Earthquake', tone: '#ffc857' },
    { key: 'drought', label: 'Drought', tone: '#ff9f4a' },
    { key: 'storm', label: 'Storm', tone: '#a8bfff' },
    { key: 'slide', label: 'Landslide', tone: '#d4b48a' },
] as const;

export default function AfghanistanHazardMap({ active = false }: { active?: boolean }) {
    return (
        <div className={`afg-map-stage absolute inset-0 ${active ? 'afg-map-active' : ''}`} aria-hidden={!active}>
            <div className="afg-map-aurora pointer-events-none absolute inset-0" />
            <div className="afg-map-grid pointer-events-none absolute inset-0" />
            <div className="afg-map-vignette pointer-events-none absolute inset-0" />

            <div className="absolute inset-0 flex items-center justify-center px-3 pt-14 pb-28 sm:px-8 lg:justify-end lg:pe-8 lg:ps-[34%] xl:pe-14">
                <div className="afg-map-panel relative w-full max-w-[52rem]">
                    <div className="relative">
                        <div className="mb-2 flex items-center justify-between gap-3 px-1 sm:mb-3">
                            <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-sky-100/70 uppercase">
                                Provincial hazard awareness
                            </p>
                            <span className="text-[0.65rem] font-medium tracking-wide text-white/45">
                                Demo sample · not live
                            </span>
                        </div>

                        <svg
                            viewBox={AFG_MAP_VIEWBOX}
                            className="afg-map-svg h-auto w-full drop-shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
                            role="img"
                            aria-label="Afghanistan provinces with sample hazard overlays"
                        >
                            <defs>
                                <filter id="afg-soft-glow" x="-45%" y="-45%" width="190%" height="190%">
                                    <feGaussianBlur stdDeviation="5" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                                <linearGradient id="afg-land" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#2a3f73" />
                                    <stop offset="100%" stopColor="#1a2a52" />
                                </linearGradient>
                                <linearGradient id="afg-flood" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#8fd0ff" stopOpacity="0.45" />
                                    <stop offset="100%" stopColor="#1d6fd8" stopOpacity="0.75" />
                                </linearGradient>
                                <radialGradient id="afg-quake" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="#ffe08a" stopOpacity="0.9" />
                                    <stop offset="100%" stopColor="#e84848" stopOpacity="0.2" />
                                </radialGradient>
                                <radialGradient id="afg-drought" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="#ffc878" stopOpacity="0.85" />
                                    <stop offset="100%" stopColor="#c45c12" stopOpacity="0.22" />
                                </radialGradient>
                            </defs>

                            <g className="afg-map-land">
                                {afghanistanProvinces.map((province) => (
                                    <path
                                        key={province.id}
                                        d={province.path}
                                        className={`afg-province-shape${province.kind ? ` afg-province-shape-${province.kind}` : ''}`}
                                        fill={province.kind ? undefined : 'url(#afg-land)'}
                                        stroke={province.kind ? 'rgba(255,255,255,0.38)' : 'rgba(140,170,230,0.28)'}
                                        strokeWidth={province.kind ? '1.2' : '0.75'}
                                        strokeLinejoin="round"
                                    />
                                ))}
                            </g>

                            {hazardProvinces.map((province, index) => (
                                <g
                                    key={`hazard-${province.id}`}
                                    className={`afg-province afg-province-${province.kind}`}
                                    style={{ animationDelay: `${0.08 + index * 0.09}s` }}
                                    filter="url(#afg-soft-glow)"
                                >
                                    {province.kind === 'flood' && (
                                        <>
                                            <circle
                                                className="afg-flood-ring afg-flood-ring-a"
                                                cx={province.cx}
                                                cy={province.cy}
                                                r="26"
                                                fill="url(#afg-flood)"
                                            />
                                            <circle
                                                className="afg-flood-ring afg-flood-ring-b"
                                                cx={province.cx}
                                                cy={province.cy}
                                                r="16"
                                                fill="none"
                                                stroke="#9ed8ff"
                                                strokeWidth="2.2"
                                            />
                                        </>
                                    )}
                                    {province.kind === 'quake' && (
                                        <>
                                            <circle
                                                className="afg-quake-pulse"
                                                cx={province.cx}
                                                cy={province.cy}
                                                r="24"
                                                fill="url(#afg-quake)"
                                            />
                                            <circle
                                                className="afg-quake-ring"
                                                cx={province.cx}
                                                cy={province.cy}
                                                r="13"
                                                fill="none"
                                                stroke="#fff1c2"
                                                strokeWidth="2.2"
                                            />
                                        </>
                                    )}
                                    {province.kind === 'drought' && (
                                        <circle
                                            className="afg-drought-glow"
                                            cx={province.cx}
                                            cy={province.cy}
                                            r="24"
                                            fill="url(#afg-drought)"
                                        />
                                    )}
                                    {province.kind === 'storm' && (
                                        <circle
                                            className="afg-storm-orb"
                                            cx={province.cx}
                                            cy={province.cy}
                                            r="22"
                                            fill="rgba(130,160,225,0.5)"
                                            stroke="#d7e3ff"
                                            strokeWidth="2.1"
                                        />
                                    )}
                                    {province.kind === 'slide' && (
                                        <circle
                                            className="afg-slide-base"
                                            cx={province.cx}
                                            cy={province.cy}
                                            r="23"
                                            fill="rgba(165,130,95,0.5)"
                                            stroke="#f0dfc4"
                                            strokeWidth="2.1"
                                        />
                                    )}
                                    <circle
                                        cx={province.cx}
                                        cy={province.cy}
                                        r="4.4"
                                        fill="#fff"
                                        stroke="#1a2f6a"
                                        strokeWidth="1.6"
                                    />
                                    <g
                                        className="afg-province-label"
                                        transform={`translate(${province.cx + 14} ${province.cy - 10})`}
                                    >
                                        <rect
                                            x="0"
                                            y="-13"
                                            rx="8"
                                            ry="8"
                                            width={
                                                Math.max(labelFor(province).length, (province.hazard ?? '').length) *
                                                    6.9 +
                                                20
                                            }
                                            height="30"
                                            fill="rgba(8,14,30,0.9)"
                                            stroke="rgba(160,190,255,0.18)"
                                            strokeWidth="1"
                                        />
                                        <text x="10" y="1" fill="#fff" fontSize="10.5" fontWeight="700">
                                            {labelFor(province)}
                                        </text>
                                        <text x="10" y="13" fill="#a9c0ef" fontSize="8.5" fontWeight="600">
                                            {province.hazard}
                                        </text>
                                    </g>
                                </g>
                            ))}
                        </svg>

                        <div className="afg-map-legend mt-3 flex flex-wrap gap-2 px-1 text-[0.7rem] font-semibold tracking-wide text-white/85">
                            {legend.map((item) => (
                                <span key={item.key} className="inline-flex items-center gap-1.5 text-white/75">
                                    <span
                                        className="size-2 rounded-full shadow-[0_0_10px_currentColor]"
                                        style={{ backgroundColor: item.tone, color: item.tone }}
                                        aria-hidden
                                    />
                                    {item.label}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
