import { AFG_MAP_VIEWBOX, afghanistanProvinces, type ProvinceHazardKind } from './afghanistan-provinces';
import { portalText } from './portal-copy';

const hazards = {
    fire: {
        label: 'mapFire',
        color: '#c23a24',
        soft: '#f8d7d0',
        path: 'M12 2c1 5 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 3 2 4 2 4s3-4 1-10Z M12 14c-2 2-3 3-3 5a3 3 0 0 0 6 0c0-2-2-3-3-5Z',
    },
    flood: {
        label: 'hazardFlood',
        color: '#1a5fbf',
        soft: '#d5e6fb',
        path: 'M2 7c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
    },
    quake: {
        label: 'hazardEarthquake',
        color: '#a83248',
        soft: '#f9dce2',
        path: 'M2 13h4l3-7 4 13 3-9 2 3h4',
    },
    drought: {
        label: 'mapDrought',
        color: '#8f5612',
        soft: '#f3e5cf',
        path: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    },
    storm: {
        label: 'mapStorm',
        color: '#1c6f78',
        soft: '#d7ecee',
        path: 'M7 15H6a4 4 0 1 1 1-7.9 5.5 5.5 0 0 1 10.5 1.4A3.5 3.5 0 1 1 18 15h-2 M13 12l-4 5h4l-2 5',
    },
    slide: {
        label: 'mapLandslide',
        color: '#6b4a31',
        soft: '#ebe4dc',
        path: 'M2 20 9 5l5 8 M2 20h12 M16 9l2-2 2 2-2 2Z M17 16l2-2 3 2-2 3Z',
    },
} as const satisfies Record<
    ProvinceHazardKind | 'fire',
    {
        label: Parameters<ReturnType<typeof portalText>>[0];
        color: string;
        soft: string;
        path: string;
    }
>;

type HazardKind = keyof typeof hazards;

const baseFills = ['#f7f9fc', '#eef3f9', '#f4f7fb', '#e9eff7'] as const;

// Fire is an illustrative marker for this preview.
const previewProvinces = afghanistanProvinces.map((province, index) => ({
    ...province,
    kind: province.id === 'farah' ? ('fire' as const) : province.kind,
    baseFill: baseFills[index % baseFills.length],
}));

const markedProvinces = previewProvinces.filter((province) => province.kind);

function HazardGlyph({ kind }: { kind: HazardKind }) {
    return (
        <path
            d={hazards[kind].path}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    );
}

function provinceFill(kind: HazardKind | undefined, baseFill: string): string {
    if (!kind || kind === 'fire') return baseFill;
    return hazards[kind].soft;
}

export default function HeroAlertMap({
    locale,
    atmosphere = true,
    className = '',
}: {
    locale: Parameters<typeof portalText>[0];
    atmosphere?: boolean;
    className?: string;
}) {
    const t = portalText(locale);

    return (
        <figure className={`hero-alert-map relative h-full w-full ${atmosphere ? '' : 'hero-alert-map-plain'} ${className}`.trim()}>
            {atmosphere ? (
                <>
                    <div className="hero-map-glow pointer-events-none absolute inset-[6%] rounded-full" aria-hidden />
                    <div className="hero-map-shadow pointer-events-none absolute inset-x-[12%] bottom-[8%] h-[18%]" aria-hidden />
                </>
            ) : null}

            <svg
                className="hero-map-svg block h-full w-full"
                viewBox={AFG_MAP_VIEWBOX}
                role="img"
                aria-label={t('mapTitle')}
            >
                <defs>
                    <filter id="hero-map-depth" x="-25%" y="-25%" width="150%" height="150%">
                        <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#18233f" floodOpacity="0.16" />
                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2a3b63" floodOpacity="0.08" />
                    </filter>
                    <filter id="hero-map-pin-depth" x="-60%" y="-60%" width="220%" height="220%">
                        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#1a2340" floodOpacity="0.28" />
                    </filter>
                    <linearGradient id="hero-map-rim" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#5b73c4" stopOpacity="0.5" />
                        <stop offset="55%" stopColor="#3850a0" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#e84848" stopOpacity="0.22" />
                    </linearGradient>
                    <radialGradient id="hero-map-sheen" cx="38%" cy="28%" r="65%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
                        <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Soft country outline */}
                <g className="hero-map-outline" aria-hidden>
                    {previewProvinces.map(({ id, path }) => (
                        <path
                            key={`outline-${id}`}
                            d={path}
                            fill="none"
                            stroke="url(#hero-map-rim)"
                            strokeWidth="5.5"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                    ))}
                </g>

                <g className="hero-map-land" filter="url(#hero-map-depth)">
                    {previewProvinces.map(({ id, path, kind, baseFill }) => (
                        <path
                            key={id}
                            d={path}
                            className={
                                kind && kind !== 'fire'
                                    ? `hero-map-province hero-map-province-${kind}`
                                    : 'hero-map-province'
                            }
                            fill={provinceFill(kind, baseFill)}
                            stroke="#ffffff"
                            strokeWidth="1.65"
                            strokeLinejoin="round"
                        />
                    ))}
                </g>

                {/* Light sheen across the landmass */}
                <g className="hero-map-sheen pointer-events-none" aria-hidden>
                    {previewProvinces.map(({ id, path }) => (
                        <path key={`sheen-${id}`} d={path} fill="url(#hero-map-sheen)" stroke="none" />
                    ))}
                </g>

                {markedProvinces.map(({ id, cx, cy, kind }, index) =>
                    kind ? (
                        <g key={id} transform={`translate(${cx} ${cy})`}>
                            <title>{t(hazards[kind].label)}</title>
                            <g
                                className="hero-map-marker"
                                style={{
                                    ['--marker-delay' as string]: atmosphere
                                        ? `${0.42 + index * 0.08}s`
                                        : `${0.05 + index * 0.03}s`,
                                }}
                                filter="url(#hero-map-pin-depth)"
                            >
                                <circle className="hero-map-marker-pulse" r="26" fill={hazards[kind].color} />
                                <circle className="hero-map-marker-ring" r="18" fill="none" stroke={hazards[kind].color} strokeWidth="1.4" />
                                <circle className="hero-map-marker-halo" r="13" fill={hazards[kind].color} />
                                <circle r="3.6" fill={hazards[kind].color} stroke="#fff" strokeWidth="1.8" />
                                <g className="hero-map-pin">
                                    <path
                                        d="M0 -2 L7 -12 H16 Q22 -12 22 -18 V-44 Q22 -50 16 -50 H-16 Q-22 -50 -22 -44 V-18 Q-22 -12 -16 -12 H-7 Z"
                                        fill={hazards[kind].color}
                                        stroke="#fff"
                                        strokeWidth="2.25"
                                    />
                                    <g transform="translate(-14 -46) scale(1.16)" color="#fff">
                                        <HazardGlyph kind={kind} />
                                    </g>
                                </g>
                            </g>
                        </g>
                    ) : null,
                )}
            </svg>
        </figure>
    );
}
