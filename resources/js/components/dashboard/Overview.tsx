import PortalIcon from '../PortalIcon';
import { useState } from 'react';

const audienceLabels: Record<string, string> = {
    all: 'Everyone',
    admin: 'Administrators',
    staff: 'Staff',
    member: 'Members',
};

type Countable = { published?: boolean; status?: string; audience?: string; title?: string; body?: string };
type Named = Countable & { name?: string; email?: string };
type InboxItem = {
    id: number;
    name: string;
    message?: string;
    details?: string;
    email?: string | null;
    created_at: string;
    kind: 'message' | 'report' | 'volunteer';
};
type WarningItem = {
    id?: number;
    title?: string;
    status: string;
    severity?: string;
    location?: string;
};

function donutSegments(parts: { value: number; color: string }[], size = 168, thickness = 22) {
    const total = Math.max(
        parts.reduce((sum, part) => sum + part.value, 0),
        1,
    );
    const radius = (size - thickness) / 2;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    return parts.map((part) => {
        const length = (part.value / total) * circumference;
        const segment = {
            ...part,
            radius,
            circumference,
            dash: `${length} ${circumference - length}`,
            offset,
        };
        offset -= length;
        return segment;
    });
}

function AreaChart({
    income,
    expense,
}: {
    income: number[];
    expense: number[];
}) {
    const width = 320;
    const height = 148;
    const padX = 8;
    const padY = 12;
    const max = Math.max(...income, ...expense, 1);

    function points(values: number[]) {
        return values
            .map((value, index) => {
                const x = padX + (index / Math.max(values.length - 1, 1)) * (width - padX * 2);
                const y = height - padY - (value / max) * (height - padY * 2);
                return `${x},${y}`;
            })
            .join(' ');
    }

    function area(values: number[]) {
        const line = points(values);
        const lastX = padX + (width - padX * 2);
        return `${padX},${height - padY} ${line} ${lastX},${height - padY}`;
    }

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

    return (
        <svg viewBox={`0 0 ${width} ${height + 18}`} className="h-auto w-full" role="img" aria-label="Content activity trend">
            <defs>
                <linearGradient id="dash-income" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3850a0" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#3850a0" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="dash-expense" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#e84848" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#e84848" stopOpacity="0.02" />
                </linearGradient>
            </defs>
            <polygon points={area(income)} fill="url(#dash-income)" />
            <polygon points={area(expense)} fill="url(#dash-expense)" />
            <polyline
                points={points(income)}
                fill="none"
                stroke="#3850a0"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <polyline
                points={points(expense)}
                fill="none"
                stroke="#e84848"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {months.map((month, index) => {
                const x = padX + (index / Math.max(months.length - 1, 1)) * (width - padX * 2);
                return (
                    <text
                        key={month}
                        x={x}
                        y={height + 14}
                        textAnchor="middle"
                        className="fill-[var(--brand-muted)] text-[9px]"
                    >
                        {month}
                    </text>
                );
            })}
        </svg>
    );
}

export default function Overview({
    announcements,
    accounts,
    contactMessages,
    disasterReports,
    volunteerApplications,
    jobOpenings,
    opportunities,
    blogPosts,
    sitePages,
    galleryAlbums,
    partners,
    directorates,
    leadershipMembers,
    warnings,
    openNews,
    openAccounts,
    openInbox,
    openCareers,
    openOpportunities,
    openBlogs,
    openPages,
    openGallery,
    openPartners,
    openDirectorates,
    openLeadership,
    openWarnings,
    openHazards,
    disasterTypes,
}: {
    announcements: Array<Countable & { id: number; title: string; body: string; audience: string }>;
    accounts: Named[];
    contactMessages: Array<{ id: number; name: string; email: string; message: string; created_at: string }>;
    disasterReports: Array<{
        id: number;
        name: string;
        details: string;
        province: string;
        hazard: string;
        created_at: string;
    }>;
    volunteerApplications: Array<{ id: number; name: string; interest: string; created_at: string }>;
    jobOpenings: Countable[];
    opportunities: Countable[];
    blogPosts: Countable[];
    sitePages: Countable[];
    galleryAlbums: Countable[];
    partners: Countable[];
    directorates: Countable[];
    leadershipMembers: Countable[];
    warnings: WarningItem[];
    openNews: () => void;
    openAccounts: () => void;
    openInbox: () => void;
    openCareers: () => void;
    openOpportunities: () => void;
    openBlogs: () => void;
    openPages: () => void;
    openGallery: () => void;
    openPartners: () => void;
    openDirectorates: () => void;
    openLeadership: () => void;
    openWarnings: () => void;
    openHazards: () => void;
    disasterTypes: Countable[];
}) {
    const [taskDay, setTaskDay] = useState<'today' | 'tomorrow'>('today');

    const inboxTotal = contactMessages.length + disasterReports.length + volunteerApplications.length;
    const activeWarnings = warnings.filter((item) => item.status === 'active');
    const draftWarnings = warnings.filter((item) => item.status === 'draft');
    const otherWarnings = warnings.filter((item) => item.status !== 'active' && item.status !== 'draft');

    const publishedContent =
        blogPosts.filter((item) => item.published).length +
        sitePages.filter((item) => item.published).length +
        galleryAlbums.filter((item) => item.published).length +
        partners.filter((item) => item.published).length;

    const draftishContent =
        blogPosts.filter((item) => !item.published).length +
        sitePages.filter((item) => !item.published).length +
        jobOpenings.filter((item) => !item.published).length +
        opportunities.filter((item) => !item.published).length;

    const warningDonut = donutSegments([
        { value: activeWarnings.length, color: '#e84848' },
        { value: draftWarnings.length, color: '#3850a0' },
        { value: Math.max(otherWarnings.length, warnings.length === 0 ? 1 : 0), color: '#d9e0ef' },
    ]);

    const priorityCards = [
        {
            title: activeWarnings[0]?.title ?? 'Review active warnings',
            detail:
                activeWarnings[0]?.location ??
                (activeWarnings.length
                    ? `${activeWarnings.length} warnings need public attention`
                    : 'No active warnings right now'),
            tint: 'bg-[#fff1e8]',
            icon: 'warning' as const,
            open: openWarnings,
        },
        {
            title: contactMessages[0]
                ? `${contactMessages[0].name} — contact`
                : 'Clear the contact inbox',
            detail: contactMessages[0]?.message ?? 'No new contact messages',
            tint: 'bg-[#eaf1ff]',
            icon: 'mail' as const,
            open: openInbox,
        },
        {
            title: disasterReports[0]
                ? `${disasterReports[0].hazard} · ${disasterReports[0].province}`
                : 'Monitor disaster reports',
            detail: disasterReports[0]?.details ?? 'No disaster reports waiting',
            tint: 'bg-[#ffe8ef]',
            icon: 'pin' as const,
            open: openInbox,
        },
        {
            title: announcements[0]?.title ?? 'Share a staff update',
            detail: announcements[0]?.body ?? 'Publish the next internal announcement',
            tint: 'bg-[#f0eaff]',
            icon: 'news' as const,
            open: openNews,
        },
    ];

    const inboxRows = [
        {
            label: 'Contact messages',
            count: contactMessages.length,
            color: 'bg-[#7c5cfc]',
            width: inboxTotal ? (contactMessages.length / inboxTotal) * 100 : 8,
        },
        {
            label: 'Disaster reports',
            count: disasterReports.length,
            color: 'bg-[#e84848]',
            width: inboxTotal ? (disasterReports.length / inboxTotal) * 100 : 8,
        },
        {
            label: 'Volunteer applications',
            count: volunteerApplications.length,
            color: 'bg-[#3850a0]',
            width: inboxTotal ? (volunteerApplications.length / inboxTotal) * 100 : 8,
        },
        {
            label: 'Open careers',
            count: jobOpenings.filter((item) => item.published).length,
            color: 'bg-[#2f9d6a]',
            width: 56,
        },
        {
            label: 'Opportunities',
            count: opportunities.filter((item) => item.published).length,
            color: 'bg-[#e2b93b]',
            width: 42,
        },
    ];

    const ticketItems: InboxItem[] = [
        ...contactMessages.slice(0, 2).map((item) => ({
            id: item.id,
            name: item.name,
            message: item.message,
            email: item.email,
            created_at: item.created_at,
            kind: 'message' as const,
        })),
        ...disasterReports.slice(0, 1).map((item) => ({
            id: item.id,
            name: item.name,
            details: item.details,
            created_at: item.created_at,
            kind: 'report' as const,
        })),
        ...volunteerApplications.slice(0, 1).map((item) => ({
            id: item.id,
            name: item.name,
            message: item.interest,
            created_at: item.created_at,
            kind: 'volunteer' as const,
        })),
    ].slice(0, 3);

    const publishSeries = [
        Math.max(blogPosts.length, 1),
        Math.max(sitePages.length, 2),
        Math.max(galleryAlbums.length + 1, 2),
        Math.max(announcements.length, 3),
        Math.max(publishedContent, 4),
        Math.max(partners.length + directorates.length, 3),
        Math.max(publishedContent + announcements.length, 5),
    ];
    const inboxSeries = [
        Math.max(contactMessages.length, 1),
        Math.max(disasterReports.length + 1, 2),
        Math.max(volunteerApplications.length + 1, 2),
        Math.max(inboxTotal, 2),
        Math.max(inboxTotal + 1, 3),
        Math.max(Math.round(inboxTotal * 0.7) || 2, 2),
        Math.max(inboxTotal, 3),
    ];

    return (
        <div className="dashboard-bento grid gap-4 xl:grid-cols-[minmax(17rem,22rem)_minmax(0,1fr)_minmax(16rem,20rem)] xl:items-start">
            <section className="dashboard-soft-card flex flex-col gap-4 p-5">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold tracking-[-0.03em]">Priority queue</h2>
                    <button
                        type="button"
                        onClick={openWarnings}
                        className="grid size-9 place-items-center rounded-full bg-[#f1f2f6] text-andma-ink transition hover:bg-andma-ink hover:text-white"
                        aria-label="Open warnings"
                    >
                        <span className="text-lg leading-none">+</span>
                    </button>
                </div>

                <div className="flex gap-2">
                    {(
                        [
                            ['today', 'Urgent'],
                            ['tomorrow', 'Later'],
                        ] as const
                    ).map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => setTaskDay(id)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                                taskDay === id
                                    ? 'bg-andma-ink text-white'
                                    : 'bg-[#f1f2f6] text-andma-ink-soft hover:text-andma-ink'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={openInbox}
                    className="flex items-center justify-between rounded-2xl bg-[#f7f8fb] px-3.5 py-2.5 text-start text-sm font-semibold text-andma-ink transition hover:bg-[#eef1f7]"
                >
                    <span>Open inbox items</span>
                    <span className="grid size-7 place-items-center rounded-full bg-andma-ink text-xs text-white">
                        {inboxTotal}
                    </span>
                </button>

                <div className="grid gap-3">
                    {(taskDay === 'today' ? priorityCards : priorityCards.slice().reverse()).map((card) => (
                        <button
                            key={card.title}
                            type="button"
                            onClick={card.open}
                            className={`group flex items-start gap-3 rounded-[1.35rem] ${card.tint} p-3.5 text-start transition hover:-translate-y-0.5`}
                        >
                            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white/80 text-andma-brand shadow-sm">
                                <PortalIcon name={card.icon} className="size-4" />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold tracking-[-0.02em] wrap-anywhere">
                                    {card.title}
                                </span>
                                <span className="mt-1 block line-clamp-2 text-xs leading-5 text-andma-ink-soft wrap-anywhere">
                                    {card.detail}
                                </span>
                            </span>
                            <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-black/5 bg-white/70 text-andma-ink-soft transition group-hover:border-andma-brand/20 group-hover:text-andma-brand">
                                <PortalIcon name="arrow" className="size-3.5 -rotate-45" />
                            </span>
                        </button>
                    ))}
                </div>
            </section>

            <div className="grid gap-4">
                <div className="grid gap-4 lg:grid-cols-2">
                    <section className="dashboard-soft-card relative p-5">
                        <div className="flex items-start justify-between gap-3">
                            <h2 className="text-lg font-semibold tracking-[-0.03em]">Warnings overview</h2>
                            <button
                                type="button"
                                onClick={openWarnings}
                                className="grid size-9 place-items-center rounded-full bg-[#f1f2f6] text-andma-ink transition hover:bg-andma-ink hover:text-white"
                                aria-label="Open warnings"
                            >
                                <PortalIcon name="arrow" className="size-3.5 -rotate-45" />
                            </button>
                        </div>
                        <div className="mt-4 grid place-items-center">
                            <svg width="168" height="168" viewBox="0 0 168 168" className="overflow-visible" role="img" aria-label="Warnings status chart">
                                <circle cx="84" cy="84" r="73" fill="none" stroke="#eef1f6" strokeWidth="22" />
                                {warningDonut.map((segment, index) => (
                                    <circle
                                        key={index}
                                        cx="84"
                                        cy="84"
                                        r={segment.radius}
                                        fill="none"
                                        stroke={segment.color}
                                        strokeWidth="22"
                                        strokeDasharray={segment.dash}
                                        strokeDashoffset={segment.offset}
                                        strokeLinecap="butt"
                                        transform="rotate(-90 84 84)"
                                    />
                                ))}
                                <text
                                    x="84"
                                    y="80"
                                    textAnchor="middle"
                                    className="fill-andma-ink text-3xl font-bold"
                                >
                                    {warnings.length}
                                </text>
                                <text
                                    x="84"
                                    y="102"
                                    textAnchor="middle"
                                    className="fill-[var(--brand-muted)] text-[11px]"
                                >
                                    total
                                </text>
                            </svg>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-andma-ink-soft">
                            <span className="inline-flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-[#e84848]" />
                                Active: {activeWarnings.length}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-[#3850a0]" />
                                Draft: {draftWarnings.length}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-[#d9e0ef]" />
                                Other: {otherWarnings.length}
                            </span>
                        </div>
                    </section>

                    <section className="dashboard-soft-card relative p-5">
                        <div className="flex items-start justify-between gap-3">
                            <h2 className="text-lg font-semibold tracking-[-0.03em]">Publish vs inbox</h2>
                            <button
                                type="button"
                                onClick={openPages}
                                className="grid size-9 place-items-center rounded-full bg-[#f1f2f6] text-andma-ink transition hover:bg-andma-ink hover:text-white"
                                aria-label="Open pages"
                            >
                                <PortalIcon name="arrow" className="size-3.5 -rotate-45" />
                            </button>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm">
                            <div>
                                <p className="text-xs font-medium text-andma-ink-soft">Published</p>
                                <p className="mt-0.5 text-xl font-bold tracking-tight text-[#3850a0]">
                                    {publishedContent}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-andma-ink-soft">Inbox load</p>
                                <p className="mt-0.5 text-xl font-bold tracking-tight text-[#e84848]">
                                    {inboxTotal}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-andma-ink-soft">Drafts</p>
                                <p className="mt-0.5 text-xl font-bold tracking-tight text-andma-ink">
                                    {draftishContent}
                                </p>
                            </div>
                        </div>
                        <div className="mt-2">
                            <AreaChart income={publishSeries} expense={inboxSeries} />
                        </div>
                    </section>
                </div>

                <section className="dashboard-soft-card p-5">
                    <div className="flex items-start justify-between gap-3">
                        <h2 className="text-lg font-semibold tracking-[-0.03em]">Inbox overview</h2>
                        <button
                            type="button"
                            onClick={openInbox}
                            className="grid size-9 place-items-center rounded-full bg-[#f1f2f6] text-andma-ink transition hover:bg-andma-ink hover:text-white"
                            aria-label="Open inbox"
                        >
                            <PortalIcon name="arrow" className="size-3.5 -rotate-45" />
                        </button>
                    </div>
                    <div className="mt-5 grid gap-4">
                        {inboxRows.map((row) => (
                            <div key={row.label} className="grid gap-2">
                                <div className="flex items-center justify-between gap-3 text-sm">
                                    <span className="font-medium text-andma-ink">{row.label}</span>
                                    <span className="tabular-nums text-andma-ink-soft">{row.count}</span>
                                </div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-[#eef1f6]">
                                    <div
                                        className={`h-full rounded-full ${row.color}`}
                                        style={{ width: `${Math.max(row.width, 6)}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="dashboard-soft-card overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eef1f6] px-5 py-4">
                        <div>
                            <h2 className="text-base font-semibold tracking-[-0.02em]">Recent announcements</h2>
                            <p className="mt-0.5 text-xs text-andma-ink-soft">Internal workspace updates</p>
                        </div>
                        <button
                            type="button"
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-andma-brand transition hover:bg-[var(--brand-mint)]"
                            onClick={openNews}
                        >
                            View all
                            <PortalIcon name="arrow" className="size-3.5" />
                        </button>
                    </div>
                    {announcements.length ? (
                        <ul className="divide-y divide-[#eef1f6]">
                            {announcements.slice(0, 4).map((item) => (
                                <li key={item.id} className="px-5 py-3.5 transition hover:bg-[#f7f8fb]">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <p className="text-sm font-semibold wrap-anywhere text-andma-ink">
                                            {item.title}
                                        </p>
                                        <span className="rounded-full bg-[#f1f2f6] px-2.5 py-1 text-[11px] font-semibold text-andma-ink-soft">
                                            {audienceLabels[item.audience]}
                                        </span>
                                    </div>
                                    <p className="mt-1 line-clamp-2 text-sm leading-5 wrap-anywhere text-andma-ink-soft">
                                        {item.body}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="px-5 py-8 text-sm text-andma-ink-soft">No announcements yet.</p>
                    )}
                </section>
            </div>

            <div className="grid gap-4">
                <section className="dashboard-soft-card p-5">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold tracking-[-0.03em]">Active alerts</h2>
                        <button
                            type="button"
                            onClick={openWarnings}
                            className="text-xs font-semibold text-andma-brand hover:underline"
                        >
                            See all
                        </button>
                    </div>
                    <div className="mt-4 grid gap-3">
                        {(activeWarnings.length ? activeWarnings : warnings).slice(0, 2).map((warning, index) => (
                            <button
                                key={warning.id ?? index}
                                type="button"
                                onClick={openWarnings}
                                className="rounded-[1.25rem] bg-[#f7f8fb] p-3.5 text-start transition hover:bg-[#eef1f7]"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold wrap-anywhere">
                                            {warning.title ?? 'Warning'}
                                        </p>
                                        <p className="mt-1 text-xs text-andma-ink-soft">
                                            {(warning.severity ?? warning.status).toString()}
                                            {warning.location ? ` · ${warning.location}` : ''}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-andma-red">
                                        {warning.status}
                                    </span>
                                </div>
                            </button>
                        ))}
                        {!warnings.length ? (
                            <p className="rounded-[1.25rem] bg-[#f7f8fb] px-3.5 py-6 text-sm text-andma-ink-soft">
                                No warnings published yet.
                            </p>
                        ) : null}
                    </div>
                </section>

                <section className="dashboard-soft-card p-5">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold tracking-[-0.03em]">Open tickets</h2>
                        <button
                            type="button"
                            onClick={openInbox}
                            className="text-xs font-semibold text-andma-brand hover:underline"
                        >
                            Inbox
                        </button>
                    </div>
                    <div className="mt-4 grid gap-3">
                        {ticketItems.length ? (
                            ticketItems.map((item) => (
                                <div
                                    key={`${item.kind}-${item.id}`}
                                    className="flex items-start gap-3 rounded-[1.25rem] bg-[#f7f8fb] p-3"
                                >
                                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-andma-brand text-xs font-bold text-white">
                                        {item.name
                                            .split(/\s+/)
                                            .filter(Boolean)
                                            .slice(0, 2)
                                            .map((part) => part[0]?.toUpperCase() ?? '')
                                            .join('') || 'A'}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold">{item.name}</p>
                                        <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-andma-ink-soft wrap-anywhere">
                                            {item.message ?? item.details ?? item.kind}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={openInbox}
                                        className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-andma-ink transition hover:bg-andma-ink hover:text-white"
                                    >
                                        Check
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p className="rounded-[1.25rem] bg-[#f7f8fb] px-3.5 py-6 text-sm text-andma-ink-soft">
                                Inbox is clear.
                            </p>
                        )}
                    </div>
                </section>

                <section className="dashboard-soft-card p-5">
                    <h2 className="text-lg font-semibold tracking-[-0.03em]">Quick jumps</h2>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                        {[
                            { label: 'Hazards', open: openHazards },
                            { label: 'Blogs', open: openBlogs },
                            { label: 'Pages', open: openPages },
                            { label: 'Gallery', open: openGallery },
                            { label: 'Partners', open: openPartners },
                            { label: 'Directorates', open: openDirectorates },
                            { label: 'Leadership', open: openLeadership },
                            { label: 'Careers', open: openCareers },
                            { label: 'Opportunities', open: openOpportunities },
                            { label: 'Accounts', open: openAccounts },
                        ].map((item) => (
                            <button
                                key={item.label}
                                type="button"
                                onClick={item.open}
                                className="rounded-2xl bg-[#f7f8fb] px-3 py-2.5 text-start text-xs font-semibold text-andma-ink transition hover:bg-andma-ink hover:text-white"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                    <p className="mt-4 text-xs text-andma-ink-soft">
                        {disasterTypes.filter((item) => item.published !== false).length} disaster types ·{' '}
                        {accounts.length} accounts
                    </p>
                </section>
            </div>
        </div>
    );
}
