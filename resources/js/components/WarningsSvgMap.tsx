import { useId, useMemo } from 'react';

import { AFG_MAP_VIEWBOX, afghanistanProvinces } from './afghanistan-provinces';
import {
    warningDisplayTitle,
    warningSeverityTone,
    warningTypeLabels,
    type WarningRecord,
    type WarningSeverity,
    type WarningType,
} from './warning';

const typeGlyphs: Record<WarningType, string> = {
    flood: 'M2 7c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
    earthquake: 'M2 12h3l2-7 3 14 3-10 2 5h7',
    storm: 'M7 15H6a4 4 0 1 1 1-7.9 5.5 5.5 0 0 1 10.5 1.4A3.5 3.5 0 1 1 18 15h-2 M13 12l-4 5h4l-2 5',
    landslide: 'M2 20 9 5l5 8 M2 20h12 M16 9l2-2 2 2-2 2Z M17 16l2-2 3 2-2 3Z',
    drought: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    mine: 'M12 22c5-3 8-7 8-12V5l-8-3-8 3v5c0 5 3 9 8 12Zm-3-10 2 2 4-4',
    other: 'M12 9v4m0 4h.01M10.3 4.9 2.8 18a1.5 1.5 0 0 0 1.3 2.2h15.8a1.5 1.5 0 0 0 1.3-2.2L13.7 4.9a2 2 0 0 0-3.4 0Z',
};

const softByType: Record<WarningType, string> = {
    flood: '#d5e6fb',
    earthquake: '#f9dce2',
    storm: '#d7ecee',
    landslide: '#ebe4dc',
    drought: '#f3e5cf',
    mine: '#f8d7d0',
    other: '#e8edf8',
};

const LNG_MIN = 60.3;
const LNG_MAX = 75.1;
const LAT_MIN = 29.2;
const LAT_MAX = 38.6;

const baseFills = ['#f7f9fc', '#eef3f9', '#f4f7fb', '#e9eff7'] as const;

function project(lat: number, lng: number) {
    const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 900;
    const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 700;
    return { x, y };
}

function isUrgent(severity: WarningSeverity) {
    return severity === 'emergency' || severity === 'warning';
}

function nearestProvinceId(x: number, y: number) {
    let best = afghanistanProvinces[0]?.id ?? '';
    let bestDist = Number.POSITIVE_INFINITY;
    for (const province of afghanistanProvinces) {
        const dx = province.cx - x;
        const dy = province.cy - y;
        const dist = dx * dx + dy * dy;
        if (dist < bestDist) {
            bestDist = dist;
            best = province.id;
        }
    }
    return best;
}

type Props = {
    warnings: WarningRecord[];
    selectedId?: number | null;
    onSelect?: (id: number) => void;
    className?: string;
    ariaLabel: string;
};

export default function WarningsSvgMap({
    warnings,
    selectedId = null,
    onSelect,
    className = '',
    ariaLabel,
}: Props) {
    const uid = useId().replace(/:/g, '');

    const markers = useMemo(
        () =>
            warnings.map((item, index) => {
                const point = project(item.latitude, item.longitude);
                return {
                    ...item,
                    ...point,
                    provinceId: nearestProvinceId(point.x, point.y),
                    index,
                };
            }),
        [warnings],
    );

    const highlighted = useMemo(() => {
        const fills = new Map<string, string>();
        for (const marker of markers) {
            if (!fills.has(marker.provinceId)) {
                fills.set(marker.provinceId, softByType[marker.warning_type]);
            }
        }
        return fills;
    }, [markers]);

    return (
        <figure className={`hero-alert-map hero-alert-map-plain relative h-full w-full ${className}`.trim()}>
            <svg
                className="hero-map-svg block h-full w-full"
                viewBox={AFG_MAP_VIEWBOX}
                role="img"
                aria-label={ariaLabel}
            >
                <defs>
                    <filter id={`${uid}-depth`} x="-25%" y="-25%" width="150%" height="150%">
                        <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#18233f" floodOpacity="0.16" />
                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2a3b63" floodOpacity="0.08" />
                    </filter>
                    <filter id={`${uid}-pin`} x="-60%" y="-60%" width="220%" height="220%">
                        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#1a2340" floodOpacity="0.28" />
                    </filter>
                    <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#5b73c4" stopOpacity="0.5" />
                        <stop offset="55%" stopColor="#3850a0" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#e84848" stopOpacity="0.22" />
                    </linearGradient>
                    <radialGradient id={`${uid}-sheen`} cx="38%" cy="28%" r="65%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
                        <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                </defs>

                <g className="hero-map-outline" aria-hidden>
                    {afghanistanProvinces.map(({ id, path }) => (
                        <path
                            key={`outline-${id}`}
                            d={path}
                            fill="none"
                            stroke={`url(#${uid}-rim)`}
                            strokeWidth="5.5"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                    ))}
                </g>

                <g className="hero-map-land" filter={`url(#${uid}-depth)`}>
                    {afghanistanProvinces.map(({ id, path }, index) => (
                        <path
                            key={id}
                            d={path}
                            className="hero-map-province"
                            fill={highlighted.get(id) ?? baseFills[index % baseFills.length]}
                            stroke="#ffffff"
                            strokeWidth="1.65"
                            strokeLinejoin="round"
                        />
                    ))}
                </g>

                <g className="hero-map-sheen pointer-events-none" aria-hidden>
                    {afghanistanProvinces.map(({ id, path }) => (
                        <path key={`sheen-${id}`} d={path} fill={`url(#${uid}-sheen)`} stroke="none" />
                    ))}
                </g>

                {markers.map((item) => {
                    const active = selectedId === item.id;
                    const color = warningSeverityTone[item.severity];
                    const urgent = isUrgent(item.severity);

                    return (
                        <g
                            key={item.id}
                            transform={`translate(${item.x} ${item.y})`}
                            className="cursor-pointer outline-none focus:outline-none"
                            style={{ outline: 'none' }}
                            onClick={() => onSelect?.(item.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    onSelect?.(item.id);
                                }
                            }}
                        >
                            <title>
                                {warningDisplayTitle(item.title)} —{' '}
                                {warningTypeLabels[item.warning_type]} · {item.location}
                            </title>
                            <g
                                className={`hero-map-marker${active ? ' is-active' : ''}${urgent ? ' is-urgent' : ''}`}
                                style={{
                                    ['--marker-delay' as string]: `${0.05 + item.index * 0.04}s`,
                                }}
                                filter={`url(#${uid}-pin)`}
                            >
                                <circle className="hero-map-marker-pulse" r="26" fill={color} />
                                <circle
                                    className="hero-map-marker-ring"
                                    r="18"
                                    fill="none"
                                    stroke={color}
                                    strokeWidth="1.4"
                                />
                                <circle className="hero-map-marker-halo" r="13" fill={color} />
                                <g className="hero-map-pin">
                                    <path
                                        d="M0 -2 L7 -12 H16 Q22 -12 22 -18 V-44 Q22 -50 16 -50 H-16 Q-22 -50 -22 -44 V-18 Q-22 -12 -16 -12 H-7 Z"
                                        fill={color}
                                        stroke="#fff"
                                        strokeWidth="2.25"
                                    />
                                    <g transform="translate(-14 -46) scale(1.16)" color="#fff">
                                        <path
                                            d={typeGlyphs[item.warning_type]}
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.85"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </g>
                                </g>
                            </g>
                        </g>
                    );
                })}
            </svg>
        </figure>
    );
}
