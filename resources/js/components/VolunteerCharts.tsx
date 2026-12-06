import { useId, useMemo, useState, type ReactNode } from 'react';

export type ChartBar = {
    id: string;
    label: string;
    value: number;
    secondary?: number;
};

export type GenderBar = {
    id: string;
    label: string;
    male: number;
    female: number;
    other: number;
};

type ProvinceBarsProps = {
    title: string;
    help: string;
    items: GenderBar[];
    maleLabel: string;
    femaleLabel: string;
    otherLabel: string;
    onSelect?: (id: string) => void;
    selectedId?: string | null;
};

type SkillBarsProps = {
    title: string;
    help: string;
    items: ChartBar[];
    onSelect?: (id: string) => void;
    selectedId?: string | null;
};

type RingProps = {
    title: string;
    male: number;
    female: number;
    other: number;
    maleLabel: string;
    femaleLabel: string;
    otherLabel: string;
    totalLabel: string;
};

const skillIcons: Record<string, ReactNode> = {
    first_aid: (
        <>
            <circle cx="12" cy="12" r="8.25" />
            <path d="M12 8.25v7.5M8.25 12h7.5" />
        </>
    ),
    logistics: (
        <>
            <path d="M3.5 16.5h11.5l2.2-5.5H21.5" />
            <path d="M3.5 16.5V7.5h9.2l2.3 3.5H21.5v5.5" />
            <circle cx="7" cy="18.5" r="1.6" />
            <circle cx="16.5" cy="18.5" r="1.6" />
        </>
    ),
    community_outreach: (
        <>
            <circle cx="9" cy="8.5" r="2.6" />
            <circle cx="16" cy="9.5" r="2.1" />
            <path d="M4.2 18.5a4.8 4.8 0 0 1 9.6 0" />
            <path d="M13.4 18.5a4 4 0 0 1 6.4-3.2" />
        </>
    ),
    translation: (
        <>
            <path d="M4.5 6.5h9.5M9.25 6.5V5.2M7.2 6.5c.4 2.4 1.8 4.6 4.2 6.3" />
            <path d="M12.5 9.8c-1.1 1.4-2.5 2.5-4.2 3.2" />
            <path d="M13.5 14.5h6.2M16.6 14.5l2.4 4.8M19.7 14.5 17.3 19.3" />
        </>
    ),
    search_rescue: (
        <>
            <circle cx="10.5" cy="10.5" r="5.5" />
            <path d="m14.5 14.5 5 5" />
            <path d="M10.5 8.2v4.6M8.2 10.5h4.6" />
        </>
    ),
    communications: (
        <>
            <path d="M5.5 9.5a8 8 0 0 1 13 0" />
            <path d="M7.8 12.2a4.8 4.8 0 0 1 8.4 0" />
            <circle cx="12" cy="16.2" r="1.5" />
        </>
    ),
    admin_support: (
        <>
            <rect x="5" y="4.5" width="14" height="15" rx="2" />
            <path d="M8.5 9h7M8.5 12.5h7M8.5 16h4.5" />
        </>
    ),
};

function SkillIcon({ id, className = 'size-4' }: { id: string; className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {skillIcons[id] ?? (
                <>
                    <circle cx="12" cy="12" r="7.5" />
                    <path d="M12 8.5v7M8.5 12h7" />
                </>
            )}
        </svg>
    );
}

export function VolunteerRingChart({
    title,
    male,
    female,
    other,
    maleLabel,
    femaleLabel,
    otherLabel,
    totalLabel,
}: RingProps) {
    const total = Math.max(1, male + female + other);
    const r = 54;
    const c = 2 * Math.PI * r;
    const maleLen = (male / total) * c;
    const femaleLen = (female / total) * c;
    const otherLen = (other / total) * c;
    const malePct = Math.round((male / total) * 100);
    const femalePct = Math.round((female / total) * 100);

    return (
        <div className="h-full border border-[var(--brand-border)] bg-white p-5 sm:p-6">
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                {title}
            </p>
            <div className="mt-5 flex items-center gap-5">
                <svg viewBox="0 0 140 140" className="size-[7.5rem] shrink-0" aria-hidden>
                    <circle cx="70" cy="70" r={r} fill="none" stroke="#e8eef6" strokeWidth="14" />
                    <circle
                        cx="70"
                        cy="70"
                        r={r}
                        fill="none"
                        stroke="#1a4a8a"
                        strokeWidth="14"
                        strokeLinecap="butt"
                        strokeDasharray={`${maleLen} ${c}`}
                        transform="rotate(-90 70 70)"
                    />
                    <circle
                        cx="70"
                        cy="70"
                        r={r}
                        fill="none"
                        stroke="#c62828"
                        strokeWidth="14"
                        strokeLinecap="butt"
                        strokeDasharray={`${femaleLen} ${c}`}
                        strokeDashoffset={-maleLen}
                        transform="rotate(-90 70 70)"
                    />
                    {other > 0 ? (
                        <circle
                            cx="70"
                            cy="70"
                            r={r}
                            fill="none"
                            stroke="#94a3b8"
                            strokeWidth="14"
                            strokeLinecap="butt"
                            strokeDasharray={`${otherLen} ${c}`}
                            strokeDashoffset={-(maleLen + femaleLen)}
                            transform="rotate(-90 70 70)"
                        />
                    ) : null}
                    <text
                        x="70"
                        y="66"
                        textAnchor="middle"
                        className="fill-andma-ink"
                        style={{ fontSize: 22, fontWeight: 700 }}
                    >
                        {male + female + other}
                    </text>
                    <text
                        x="70"
                        y="86"
                        textAnchor="middle"
                        className="fill-[var(--brand-muted)]"
                        style={{ fontSize: 10, fontWeight: 600 }}
                    >
                        {totalLabel}
                    </text>
                </svg>
                <ul className="min-w-0 flex-1 space-y-3">
                    <li className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2.5">
                            <span className="size-2.5 shrink-0 rounded-full bg-andma-brand" />
                            <span className="text-sm text-andma-ink">{maleLabel}</span>
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-andma-ink">
                            {male}
                            <span className="ms-1.5 text-xs font-medium text-[var(--brand-muted)]">
                                {malePct}%
                            </span>
                        </span>
                    </li>
                    <li className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2.5">
                            <span className="size-2.5 shrink-0 rounded-full bg-andma-red" />
                            <span className="text-sm text-andma-ink">{femaleLabel}</span>
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-andma-ink">
                            {female}
                            <span className="ms-1.5 text-xs font-medium text-[var(--brand-muted)]">
                                {femalePct}%
                            </span>
                        </span>
                    </li>
                    {other > 0 ? (
                        <li className="flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-2.5">
                                <span className="size-2.5 shrink-0 rounded-full bg-slate-400" />
                                <span className="text-sm text-andma-ink">{otherLabel}</span>
                            </span>
                            <span className="text-sm font-semibold tabular-nums text-andma-ink">
                                {other}
                            </span>
                        </li>
                    ) : null}
                </ul>
            </div>
        </div>
    );
}

export function VolunteerProvinceBars({
    title,
    help,
    items,
    maleLabel,
    femaleLabel,
    otherLabel,
    onSelect,
    selectedId,
}: ProvinceBarsProps) {
    const [hoverId, setHoverId] = useState<string | null>(null);
    const max = useMemo(
        () => Math.max(1, ...items.map((item) => item.male + item.female + item.other)),
        [items],
    );
    const width = Math.max(520, items.length * 56);
    const showOther = items.some((item) => item.other > 0);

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
                        <span className="size-2 rounded-sm bg-andma-brand" />
                        {maleLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-andma-red" />
                        {femaleLabel}
                    </span>
                    {showOther ? (
                        <span className="inline-flex items-center gap-1.5">
                            <span className="size-2 rounded-sm bg-slate-400" />
                            {otherLabel}
                        </span>
                    ) : null}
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
                        const total = item.male + item.female + item.other;
                        const maleH = (item.male / max) * 132;
                        const femaleH = (item.female / max) * 132;
                        const otherH = (item.other / max) * 132;
                        const yOther = 168 - otherH;
                        const yFemale = yOther - femaleH;
                        const yMale = yFemale - maleH;
                        const active = selectedId === item.id || hoverId === item.id;

                        return (
                            <g
                                key={item.id}
                                className="cursor-pointer"
                                onClick={() => onSelect?.(item.id)}
                                onMouseEnter={() => setHoverId(item.id)}
                                onMouseLeave={() => setHoverId(null)}
                            >
                                {item.other > 0 ? (
                                    <rect
                                        x={x}
                                        y={yOther}
                                        width="28"
                                        height={Math.max(otherH, 1)}
                                        fill={active ? '#64748b' : '#94a3b8'}
                                    />
                                ) : null}
                                {item.female > 0 ? (
                                    <rect
                                        x={x}
                                        y={yFemale}
                                        width="28"
                                        height={Math.max(femaleH, 1)}
                                        fill={active ? '#8b1a1a' : '#c62828'}
                                    />
                                ) : null}
                                {item.male > 0 ? (
                                    <rect
                                        x={x}
                                        y={yMale}
                                        width="28"
                                        height={Math.max(maleH, 1)}
                                        rx={item.female + item.other === 0 ? 4 : 0}
                                        ry={item.female + item.other === 0 ? 4 : 0}
                                        fill={active ? '#0d2f5b' : '#1a4a8a'}
                                    />
                                ) : null}
                                <rect
                                    x={x}
                                    y={Math.min(yMale, yFemale, yOther)}
                                    width="28"
                                    height={Math.max((total / max) * 132, 2)}
                                    rx="4"
                                    fill="transparent"
                                />
                                <text
                                    x={x + 14}
                                    y="186"
                                    textAnchor="middle"
                                    className="fill-andma-ink"
                                    style={{ fontSize: 9, fontWeight: 600 }}
                                >
                                    {item.label.length > 8 ? `${item.label.slice(0, 7)}…` : item.label}
                                </text>
                                {active ? (
                                    <text
                                        x={x + 14}
                                        y={Math.min(yMale, yFemale, yOther) - 8}
                                        textAnchor="middle"
                                        className="fill-andma-brand"
                                        style={{ fontSize: 11, fontWeight: 700 }}
                                    >
                                        {total}
                                    </text>
                                ) : null}
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
}

export function VolunteerSkillBars({
    title,
    help,
    items,
    onSelect,
    selectedId,
}: SkillBarsProps) {
    const [hoverId, setHoverId] = useState<string | null>(null);
    const max = useMemo(() => Math.max(1, ...items.map((item) => item.value)), [items]);
    const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);
    const gradientId = useId();

    const size = 280;
    const cx = size / 2;
    const cy = size / 2;
    const innerR = 42;
    const outerR = 108;

    return (
        <div className="border border-[var(--brand-border)] bg-white p-5 sm:p-6">
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                {title}
            </p>
            <p className="mt-1 text-sm text-[var(--brand-muted)]">{help}</p>

            <div className="mt-5 grid items-center gap-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
                <div className="relative mx-auto w-full max-w-[17rem]">
                    <svg viewBox={`0 0 ${size} ${size}`} className="h-auto w-full" role="img" aria-label={title}>
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#3d6fb0" />
                                <stop offset="100%" stopColor="#0d2f5b" />
                            </linearGradient>
                        </defs>

                        {[0.35, 0.65, 1].map((tick) => (
                            <circle
                                key={tick}
                                cx={cx}
                                cy={cy}
                                r={innerR + tick * (outerR - innerR)}
                                fill="none"
                                stroke="#e8eef6"
                                strokeWidth="1"
                            />
                        ))}

                        {items.map((item, index) => {
                            const angle = (index / items.length) * Math.PI * 2 - Math.PI / 2;
                            const length = innerR + (item.value / max) * (outerR - innerR);
                            const x1 = cx + Math.cos(angle) * innerR;
                            const y1 = cy + Math.sin(angle) * innerR;
                            const x2 = cx + Math.cos(angle) * length;
                            const y2 = cy + Math.sin(angle) * length;
                            const labelR = outerR + 22;
                            const lx = cx + Math.cos(angle) * labelR;
                            const ly = cy + Math.sin(angle) * labelR;
                            const active = selectedId === item.id || hoverId === item.id;

                            return (
                                <g
                                    key={item.id}
                                    className="cursor-pointer"
                                    onClick={() => onSelect?.(item.id)}
                                    onMouseEnter={() => setHoverId(item.id)}
                                    onMouseLeave={() => setHoverId(null)}
                                >
                                    <line
                                        x1={x1}
                                        y1={y1}
                                        x2={x2}
                                        y2={y2}
                                        stroke={active ? '#c62828' : `url(#${gradientId})`}
                                        strokeWidth={active ? 14 : 11}
                                        strokeLinecap="round"
                                        className="transition-[stroke,stroke-width] duration-200"
                                    />
                                    <circle
                                        cx={lx}
                                        cy={ly}
                                        r="13"
                                        fill={active ? '#c62828' : '#f3f7fc'}
                                        className="transition-[fill] duration-200"
                                    />
                                    <g
                                        transform={`translate(${lx - 8} ${ly - 8}) scale(0.67)`}
                                        stroke={active ? '#ffffff' : '#1a4a8a'}
                                        fill="none"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        {skillIcons[item.id] ?? (
                                            <>
                                                <circle cx="12" cy="12" r="7.5" />
                                                <path d="M12 8.5v7M8.5 12h7" />
                                            </>
                                        )}
                                    </g>
                                </g>
                            );
                        })}

                        <circle cx={cx} cy={cy} r={innerR - 6} fill="#ffffff" />
                        <text
                            x={cx}
                            y={cy - 4}
                            textAnchor="middle"
                            className="fill-andma-ink"
                            style={{ fontSize: 22, fontWeight: 700 }}
                        >
                            {total}
                        </text>
                        <text
                            x={cx}
                            y={cy + 14}
                            textAnchor="middle"
                            className="fill-[var(--brand-muted)]"
                            style={{ fontSize: 9, fontWeight: 600 }}
                        >
                            {title}
                        </text>
                    </svg>
                </div>

                <ul className="space-y-2">
                    {items.map((item) => {
                        const active = selectedId === item.id || hoverId === item.id;
                        const width = Math.max(6, (item.value / max) * 100);
                        return (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => onSelect?.(item.id)}
                                    onMouseEnter={() => setHoverId(item.id)}
                                    onMouseLeave={() => setHoverId(null)}
                                    className={`andma-front-action group flex w-full items-center gap-3 rounded-lg px-2 py-2 text-start transition-colors ${
                                        active ? 'bg-[var(--brand-surface)]' : 'hover:bg-[var(--brand-cream)]'
                                    }`}
                                >
                                    <span
                                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full ${
                                            active
                                                ? 'bg-andma-red text-white'
                                                : 'bg-[#eef3f9] text-andma-brand'
                                        }`}
                                    >
                                        <SkillIcon id={item.id} className="size-4" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="flex items-center justify-between gap-3">
                                            <span
                                                className={`truncate text-sm font-semibold ${
                                                    active ? 'text-andma-brand' : 'text-andma-ink'
                                                }`}
                                            >
                                                {item.label}
                                            </span>
                                            <span className="text-sm font-semibold tabular-nums text-[var(--brand-muted)]">
                                                {item.value}
                                            </span>
                                        </span>
                                        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-[#e8eef6]">
                                            <span
                                                className={`block h-full rounded-full transition-[width,background-color] duration-300 ${
                                                    active ? 'bg-andma-red' : 'bg-andma-brand'
                                                }`}
                                                style={{ width: `${width}%` }}
                                            />
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

export function VolunteerStepIcon({
    name,
    className = 'size-5',
}: {
    name: 'apply' | 'review' | 'serve';
    className?: string;
}) {
    const paths = {
        apply: (
            <>
                <path d="M14 3.5h4.5A2 2 0 0 1 20.5 5.5v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2H10" />
                <path d="M9 12.5h6M12 9.5v6" />
                <path d="M14 3.5v3a1.5 1.5 0 0 0 1.5 1.5h3" />
            </>
        ),
        review: (
            <>
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 3.5 3.5" />
                <path d="m9 11.2 1.5 1.5 3-3.2" />
            </>
        ),
        serve: (
            <>
                <path d="M12 3.5 4.8 6.8v5.2c0 4.4 3 8.3 7.2 9.5 4.2-1.2 7.2-5.1 7.2-9.5V6.8L12 3.5Z" />
                <path d="m9.2 12.2 1.9 1.9 3.7-3.8" />
            </>
        ),
    } as const;

    return (
        <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {paths[name]}
        </svg>
    );
}
