import { useMemo, useState } from 'react';

export type ImpactSlice = {
    id: string;
    label: string;
    value: number;
    color: string;
};

export type HazardBar = {
    id: string;
    label: string;
    deaths: number;
    injured: number;
    missing: number;
};

export type ProvinceImpactBar = {
    id: string;
    label: string;
    deaths: number;
    injured: number;
    missing: number;
    affected_families: number;
};

type RingProps = {
    title: string;
    slices: ImpactSlice[];
    totalLabel: string;
};

type HazardBarsProps = {
    title: string;
    help: string;
    items: HazardBar[];
    deathsLabel: string;
    injuredLabel: string;
    missingLabel: string;
};

type ProvinceBarsProps = {
    title: string;
    help: string;
    items: ProvinceImpactBar[];
    deathsLabel: string;
    injuredLabel: string;
    missingLabel: string;
    onSelect?: (id: string) => void;
    selectedId?: string | null;
};

export function IncidentImpactRing({ title, slices, totalLabel }: RingProps) {
    const total = Math.max(
        0,
        slices.reduce((sum, slice) => sum + slice.value, 0),
    );
    const radius = 52;
    const stroke = 14;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    return (
        <div className="border border-[var(--brand-border)] bg-white p-5 sm:p-6">
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                {title}
            </p>
            <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:items-center">
                <svg viewBox="0 0 140 140" className="size-36 shrink-0" role="img" aria-label={title}>
                    <circle
                        cx="70"
                        cy="70"
                        r={radius}
                        fill="none"
                        stroke="#edf2f7"
                        strokeWidth={stroke}
                    />
                    {total > 0
                        ? slices
                              .filter((slice) => slice.value > 0)
                              .map((slice) => {
                                  const length = (slice.value / total) * circumference;
                                  const node = (
                                      <circle
                                          key={slice.id}
                                          cx="70"
                                          cy="70"
                                          r={radius}
                                          fill="none"
                                          stroke={slice.color}
                                          strokeWidth={stroke}
                                          strokeDasharray={`${length} ${circumference - length}`}
                                          strokeDashoffset={-offset}
                                          strokeLinecap="butt"
                                          transform="rotate(-90 70 70)"
                                      />
                                  );
                                  offset += length;
                                  return node;
                              })
                        : null}
                    <text
                        x="70"
                        y="66"
                        textAnchor="middle"
                        className="fill-andma-ink"
                        style={{ fontSize: 22, fontWeight: 700 }}
                    >
                        {total}
                    </text>
                    <text
                        x="70"
                        y="84"
                        textAnchor="middle"
                        className="fill-[var(--brand-muted)]"
                        style={{ fontSize: 10, fontWeight: 600 }}
                    >
                        {totalLabel}
                    </text>
                </svg>
                <ul className="min-w-0 flex-1 space-y-3">
                    {slices.map((slice) => {
                        const pct = total > 0 ? Math.round((slice.value / total) * 100) : 0;
                        return (
                            <li key={slice.id} className="flex items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-2.5">
                                    <span
                                        className="size-2.5 shrink-0 rounded-full"
                                        style={{ backgroundColor: slice.color }}
                                    />
                                    <span className="text-sm text-andma-ink">{slice.label}</span>
                                </span>
                                <span className="text-sm font-semibold tabular-nums text-andma-ink">
                                    {slice.value}
                                    <span className="ms-1.5 text-xs font-medium text-[var(--brand-muted)]">
                                        {pct}%
                                    </span>
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

export function IncidentHazardBars({
    title,
    help,
    items,
    deathsLabel,
    injuredLabel,
    missingLabel,
}: HazardBarsProps) {
    const max = useMemo(
        () => Math.max(1, ...items.map((item) => item.deaths + item.injured + item.missing)),
        [items],
    );
    const width = Math.max(420, items.length * 64);

    return (
        <div className="border border-[var(--brand-border)] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                        {title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--brand-muted)]">{help}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-[0.7rem] font-medium text-[var(--brand-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-[#8a1212]" />
                        {deathsLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-[#c62828]" />
                        {injuredLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-[#2f6eb5]" />
                        {missingLabel}
                    </span>
                </div>
            </div>

            <div className="mt-6 overflow-x-auto">
                <svg
                    viewBox={`0 0 ${width} 220`}
                    className="h-[13.5rem] w-full min-w-[24rem]"
                    role="img"
                    aria-label={title}
                >
                    {[0.25, 0.5, 0.75, 1].map((tick) => {
                        const y = 168 - tick * 132;
                        return (
                            <g key={tick}>
                                <line
                                    x1="36"
                                    x2={width - 12}
                                    y1={y}
                                    y2={y}
                                    stroke="#e8eef6"
                                    strokeWidth="1"
                                />
                                <text
                                    x="28"
                                    y={y + 3}
                                    textAnchor="end"
                                    className="fill-[var(--brand-muted)]"
                                    style={{ fontSize: 9 }}
                                >
                                    {Math.round(max * tick)}
                                </text>
                            </g>
                        );
                    })}

                    {items.map((item, index) => {
                        const x = 48 + index * 64;
                        const deathsH = (item.deaths / max) * 132;
                        const injuredH = (item.injured / max) * 132;
                        const missingH = (item.missing / max) * 132;
                        const yMissing = 168 - missingH;
                        const yInjured = yMissing - injuredH;
                        const yDeaths = yInjured - deathsH;

                        return (
                            <g key={item.id}>
                                {item.missing > 0 ? (
                                    <rect
                                        x={x}
                                        y={yMissing}
                                        width="32"
                                        height={Math.max(missingH, 1)}
                                        fill="#2f6eb5"
                                    />
                                ) : null}
                                {item.injured > 0 ? (
                                    <rect
                                        x={x}
                                        y={yInjured}
                                        width="32"
                                        height={Math.max(injuredH, 1)}
                                        fill="#c62828"
                                    />
                                ) : null}
                                {item.deaths > 0 ? (
                                    <rect
                                        x={x}
                                        y={yDeaths}
                                        width="32"
                                        height={Math.max(deathsH, 1)}
                                        fill="#8a1212"
                                    />
                                ) : null}
                                <text
                                    x={x + 16}
                                    y="190"
                                    textAnchor="middle"
                                    className="fill-[var(--brand-muted)]"
                                    style={{ fontSize: 10, fontWeight: 600 }}
                                >
                                    {item.label}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
}

export function IncidentProvinceBars({
    title,
    help,
    items,
    deathsLabel,
    injuredLabel,
    missingLabel,
    onSelect,
    selectedId,
}: ProvinceBarsProps) {
    const [hoverId, setHoverId] = useState<string | null>(null);
    const max = useMemo(
        () => Math.max(1, ...items.map((item) => item.deaths + item.injured + item.missing)),
        [items],
    );
    const width = Math.max(520, items.length * 56);

    return (
        <div className="border border-[var(--brand-border)] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                        {title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--brand-muted)]">{help}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-[0.7rem] font-medium text-[var(--brand-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-[#8a1212]" />
                        {deathsLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-[#c62828]" />
                        {injuredLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-[#2f6eb5]" />
                        {missingLabel}
                    </span>
                </div>
            </div>

            <div className="mt-6 overflow-x-auto">
                <svg
                    viewBox={`0 0 ${width} 220`}
                    className="h-[13.5rem] w-full min-w-[28rem]"
                    role="img"
                    aria-label={title}
                >
                    {[0.25, 0.5, 0.75, 1].map((tick) => {
                        const y = 168 - tick * 132;
                        return (
                            <g key={tick}>
                                <line
                                    x1="36"
                                    x2={width - 12}
                                    y1={y}
                                    y2={y}
                                    stroke="#e8eef6"
                                    strokeWidth="1"
                                />
                                <text
                                    x="28"
                                    y={y + 3}
                                    textAnchor="end"
                                    className="fill-[var(--brand-muted)]"
                                    style={{ fontSize: 9 }}
                                >
                                    {Math.round(max * tick)}
                                </text>
                            </g>
                        );
                    })}

                    {items.map((item, index) => {
                        const x = 48 + index * 56;
                        const deathsH = (item.deaths / max) * 132;
                        const injuredH = (item.injured / max) * 132;
                        const missingH = (item.missing / max) * 132;
                        const yMissing = 168 - missingH;
                        const yInjured = yMissing - injuredH;
                        const yDeaths = yInjured - deathsH;
                        const active = selectedId === item.id || hoverId === item.id;

                        return (
                            <g
                                key={item.id}
                                className="cursor-pointer"
                                onClick={() => onSelect?.(item.id)}
                                onMouseEnter={() => setHoverId(item.id)}
                                onMouseLeave={() => setHoverId(null)}
                            >
                                {item.missing > 0 ? (
                                    <rect
                                        x={x}
                                        y={yMissing}
                                        width="28"
                                        height={Math.max(missingH, 1)}
                                        fill={active ? '#1a4a8a' : '#2f6eb5'}
                                    />
                                ) : null}
                                {item.injured > 0 ? (
                                    <rect
                                        x={x}
                                        y={yInjured}
                                        width="28"
                                        height={Math.max(injuredH, 1)}
                                        fill={active ? '#a31d1d' : '#c62828'}
                                    />
                                ) : null}
                                {item.deaths > 0 ? (
                                    <rect
                                        x={x}
                                        y={yDeaths}
                                        width="28"
                                        height={Math.max(deathsH, 1)}
                                        fill={active ? '#5c0c0c' : '#8a1212'}
                                    />
                                ) : null}
                                <text
                                    x={x + 14}
                                    y="190"
                                    textAnchor="middle"
                                    className="fill-[var(--brand-muted)]"
                                    style={{ fontSize: 9, fontWeight: 600 }}
                                >
                                    {item.label.length > 8
                                        ? `${item.label.slice(0, 7)}…`
                                        : item.label}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
}
