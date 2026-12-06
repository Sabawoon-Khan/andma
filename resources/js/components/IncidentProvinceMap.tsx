import { useMemo, useState } from 'react';

import { AFG_MAP_VIEWBOX, afghanistanProvinces } from './afghanistan-provinces';
import type { LocaleCode } from '../types/page';

export type ProvinceIncidentStat = {
    id: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    incident_count: number;
    deaths: number;
    injured: number;
    missing: number;
    affected_families: number;
    destroyed_houses: number;
    damaged_houses: number;
    displaced_families: number;
};

export type IncidentMapMetric =
    | 'deaths'
    | 'missing'
    | 'injured'
    | 'affected_families'
    | 'destroyed_houses'
    | 'displaced_families'
    | 'incident_count';

type Props = {
    stats: ProvinceIncidentStat[];
    selectedId: string | null;
    onSelect: (id: string) => void;
    locale: LocaleCode;
    metric: IncidentMapMetric;
    label: string;
    emptyLabel: string;
    metricWord: string;
    className?: string;
};

function metricValue(stat: ProvinceIncidentStat | undefined, metric: IncidentMapMetric): number {
    if (!stat) return 0;
    return stat[metric] ?? 0;
}

function fillForCount(count: number, max: number, active: boolean, hovered: boolean): string {
    if (active) return '#c62828';
    if (hovered) return '#2f6eb5';
    if (count <= 0 || max <= 0) return '#d7e3f1';
    const ratio = Math.min(1, count / max);
    if (ratio < 0.18) return '#f3c4c4';
    if (ratio < 0.36) return '#e48b8b';
    if (ratio < 0.58) return '#d05252';
    if (ratio < 0.8) return '#b32626';
    return '#8a1212';
}

export default function IncidentProvinceMap({
    stats,
    selectedId,
    onSelect,
    locale,
    metric,
    label,
    emptyLabel,
    metricWord,
    className = '',
}: Props) {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const byId = useMemo(() => new Map(stats.map((item) => [item.id, item])), [stats]);
    const max = useMemo(
        () => Math.max(1, ...stats.map((item) => metricValue(item, metric))),
        [metric, stats],
    );

    return (
        <div className={`relative h-full overflow-hidden ${className}`}>
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.9),transparent_55%),radial-gradient(ellipse_at_70%_80%,rgba(198,40,40,0.08),transparent_50%)]"
            />
            <svg
                viewBox={AFG_MAP_VIEWBOX}
                className="relative h-full w-full"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label={label}
            >
                {afghanistanProvinces.map((province) => {
                    const stat = byId.get(province.id);
                    const count = metricValue(stat, metric);
                    const active = selectedId === province.id;
                    const hovered = hoveredId === province.id;
                    const name =
                        locale === 'dr'
                            ? (stat?.name_dr ?? province.name)
                            : locale === 'ps'
                              ? (stat?.name_ps ?? province.name)
                              : (stat?.name_en ?? province.name);

                    return (
                        <path
                            key={province.id}
                            d={province.path}
                            fill={fillForCount(count, max, active, hovered)}
                            stroke={active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.72)'}
                            strokeWidth={active ? 1.35 : 0.85}
                            strokeLinejoin="round"
                            className="cursor-pointer outline-none transition-[fill,stroke-width] duration-200 ease-out focus:outline-none"
                            style={{ outline: 'none' }}
                            onClick={() => onSelect(province.id)}
                            onMouseEnter={() => setHoveredId(province.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onFocus={() => setHoveredId(province.id)}
                            onBlur={() => setHoveredId(null)}
                            tabIndex={0}
                            role="button"
                            aria-pressed={active}
                            aria-label={`${name}: ${count} ${metricWord}`}
                        >
                            <title>
                                {name}: {count > 0 ? `${count} ${metricWord}` : emptyLabel}
                            </title>
                        </path>
                    );
                })}

                {selectedId
                    ? afghanistanProvinces
                          .filter((province) => province.id === selectedId)
                          .map((province) => {
                              const count = metricValue(byId.get(province.id), metric);
                              return (
                                  <g key={`label-${province.id}`} pointerEvents="none">
                                      <circle
                                          cx={province.cx}
                                          cy={province.cy}
                                          r="17"
                                          fill="#8a1212"
                                          opacity="0.18"
                                      />
                                      <circle cx={province.cx} cy={province.cy} r="13" fill="#8a1212" />
                                      <text
                                          x={province.cx}
                                          y={province.cy + 1}
                                          textAnchor="middle"
                                          dominantBaseline="middle"
                                          fill="#ffffff"
                                          style={{
                                              fontSize: 11,
                                              fontWeight: 700,
                                              fontFamily: 'inherit',
                                          }}
                                      >
                                          {count}
                                      </text>
                                  </g>
                              );
                          })
                    : null}
            </svg>

            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center sm:inset-x-auto sm:start-4 sm:justify-start">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[0.65rem] font-medium text-[var(--brand-muted)] shadow-[0_10px_30px_-18px_rgba(138,18,18,0.45)] backdrop-blur">
                    <span className="size-2 rounded-full bg-[#d7e3f1]" />
                    <span className="h-px w-8 bg-[linear-gradient(90deg,#f3c4c4,#8a1212)]" />
                    <span className="size-2 rounded-full bg-[#8a1212]" />
                    <span className="ms-1 tabular-nums">{max}</span>
                </div>
            </div>
        </div>
    );
}
