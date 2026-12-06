import { useId, useMemo } from 'react';

import {
    AFG_MAP_VIEWBOX,
    afghanistanProvinces,
    type ProvinceHazardKind,
} from './afghanistan-provinces';

const layers: Array<{
    key: ProvinceHazardKind;
    label: string;
    color: string;
    soft: string;
    path: string;
}> = [
    {
        key: 'flood',
        label: 'Flood',
        color: '#1a5fbf',
        soft: '#d5e6fb',
        path: 'M2 7c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
    },
    {
        key: 'quake',
        label: 'Earthquake',
        color: '#a83248',
        soft: '#f9dce2',
        path: 'M2 13h4l3-7 4 13 3-9 2 3h4',
    },
    {
        key: 'drought',
        label: 'Drought',
        color: '#8f5612',
        soft: '#f3e5cf',
        path: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    },
    {
        key: 'storm',
        label: 'Storm',
        color: '#1c6f78',
        soft: '#d7ecee',
        path: 'M7 15H6a4 4 0 1 1 1-7.9 5.5 5.5 0 0 1 10.5 1.4A3.5 3.5 0 1 1 18 15h-2 M13 12l-4 5h4l-2 5',
    },
    {
        key: 'slide',
        label: 'Landslide',
        color: '#6b4a31',
        soft: '#ebe4dc',
        path: 'M2 20 9 5l5 8 M2 20h12 M16 9l2-2 2 2-2 2Z M17 16l2-2 3 2-2 3Z',
    },
];

const layerByKey = Object.fromEntries(layers.map((layer) => [layer.key, layer])) as Record<
    ProvinceHazardKind,
    (typeof layers)[number]
>;

const baseFills = ['#f7f9fc', '#eef3f9', '#f4f7fb', '#e9eff7'] as const;

export type RiskLayerFilter = ProvinceHazardKind | 'all';

type Props = {
    active: RiskLayerFilter;
    ariaLabel: string;
    className?: string;
};

export function riskLayerOptions() {
    return [{ key: 'all' as const, label: 'All' }, ...layers.map(({ key, label }) => ({ key, label }))];
}

export default function RiskSvgMap({ active, ariaLabel, className = '' }: Props) {
    const uid = useId().replace(/:/g, '');

    const marked = useMemo(
        () =>
            afghanistanProvinces.filter(
                (province) =>
                    province.kind && (active === 'all' || province.kind === active),
            ),
        [active],
    );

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
                    {afghanistanProvinces.map(({ id, path, kind }, index) => {
                        const visible = kind && (active === 'all' || kind === active);
                        return (
                            <path
                                key={id}
                                d={path}
                                className="hero-map-province"
                                fill={
                                    visible && kind
                                        ? layerByKey[kind].soft
                                        : baseFills[index % baseFills.length]
                                }
                                stroke="#ffffff"
                                strokeWidth="1.65"
                                strokeLinejoin="round"
                            />
                        );
                    })}
                </g>

                <g className="hero-map-sheen pointer-events-none" aria-hidden>
                    {afghanistanProvinces.map(({ id, path }) => (
                        <path key={`sheen-${id}`} d={path} fill={`url(#${uid}-sheen)`} stroke="none" />
                    ))}
                </g>

                {marked.map(({ id, cx, cy, kind, hazard }, index) => {
                    if (!kind) return null;
                    const layer = layerByKey[kind];
                    return (
                        <g key={id} transform={`translate(${cx} ${cy})`}>
                            <title>
                                {hazard ?? layer.label}
                            </title>
                            <g
                                className="hero-map-marker is-urgent"
                                style={{
                                    ['--marker-delay' as string]: `${0.04 + index * 0.05}s`,
                                }}
                                filter={`url(#${uid}-pin)`}
                            >
                                <circle className="hero-map-marker-pulse" r="26" fill={layer.color} />
                                <circle
                                    className="hero-map-marker-ring"
                                    r="18"
                                    fill="none"
                                    stroke={layer.color}
                                    strokeWidth="1.4"
                                />
                                <circle className="hero-map-marker-halo" r="13" fill={layer.color} />
                                <g className="hero-map-pin">
                                    <path
                                        d="M0 -2 L7 -12 H16 Q22 -12 22 -18 V-44 Q22 -50 16 -50 H-16 Q-22 -50 -22 -44 V-18 Q-22 -12 -16 -12 H-7 Z"
                                        fill={layer.color}
                                        stroke="#fff"
                                        strokeWidth="2.25"
                                    />
                                    <g transform="translate(-14 -46) scale(1.16)" color="#fff">
                                        <path
                                            d={layer.path}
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
