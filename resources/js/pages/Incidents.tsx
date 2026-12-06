import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import GetInTouchBand from '../components/GetInTouchBand';
import {
    IncidentHazardBars,
    IncidentImpactRing,
    IncidentProvinceBars,
} from '../components/IncidentCharts';
import IncidentProvinceMap, {
    type IncidentMapMetric,
    type ProvinceIncidentStat,
} from '../components/IncidentProvinceMap';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type HazardType =
    | 'flood'
    | 'earthquake'
    | 'storm'
    | 'landslide'
    | 'drought'
    | 'avalanche'
    | 'fire'
    | 'other';

type IncidentSummary = {
    incident_count: number;
    provinces_affected: number;
    deaths: number;
    injured: number;
    missing: number;
    affected_families: number;
    destroyed_houses: number;
    damaged_houses: number;
    displaced_families: number;
};

type HazardIncidentStat = {
    hazard_type: HazardType;
    incident_count: number;
    deaths: number;
    injured: number;
    missing: number;
    affected_families: number;
    destroyed_houses: number;
    damaged_houses: number;
    displaced_families: number;
};

type IncidentListItem = {
    id: number;
    slug: string;
    title: string;
    hazard_type: HazardType;
    province_id: string;
    province: string;
    district: string | null;
    occurred_on: string;
    summary: string;
    deaths: number;
    injured: number;
    missing: number;
    affected_families: number;
    destroyed_houses: number;
    damaged_houses: number;
    displaced_families: number;
};

type Props = {
    province_stats: ProvinceIncidentStat[];
    hazard_stats: HazardIncidentStat[];
    recent: IncidentListItem[];
    summary: IncidentSummary;
    ui: UiCopy;
};

const pageCopy = {
    en: {
        eyebrow: 'Public incident overview',
        title: 'Disaster incidents',
        intro: 'National totals for deaths, missing persons, injuries, families, and housing damage from published incident reports.',
        exploreMap: 'Open map',
        viewList: 'Recent incidents',
        demoBadge: 'Demo data',
        incidentsLabel: 'Incidents',
        provincesLabel: 'Provinces',
        deathsLabel: 'Deaths',
        missingLabel: 'Missing',
        injuredLabel: 'Injured',
        familiesLabel: 'Affected families',
        destroyedLabel: 'Destroyed houses',
        damagedLabel: 'Damaged houses',
        displacedLabel: 'Displaced families',
        mapTitle: 'Impact by province',
        mapHelp: 'Select a province on the map or chart. Darker areas show higher values for the selected metric.',
        mapLabel: 'Afghanistan incidents',
        emptyCount: 'None recorded',
        allProvinces: 'All provinces',
        searchProvince: 'Search',
        searchPlaceholder: 'Province…',
        noProvinceMatch: 'No match.',
        metricLabel: 'Map metric',
        chartsTitle: 'Impact at a glance',
        chartsHelp: 'Human impact mix, hazard comparison, and the hardest-hit provinces.',
        ringTitle: 'People impacted',
        ringTotal: 'Total',
        hazardTitle: 'By hazard type',
        hazardHelp: 'Stacked deaths, injuries, and missing persons.',
        topProvincesTitle: 'Hardest-hit provinces',
        topProvincesHelp: 'Click a bar to focus the map.',
        listTitle: 'Recent published incidents',
        listHelp: 'Newest reports first. Figures are from approved public records.',
        noIncidents: 'No published incidents are available yet.',
        districtLabel: 'District',
        hazardLabels: {
            flood: 'Flood',
            earthquake: 'Earthquake',
            storm: 'Storm',
            landslide: 'Landslide',
            drought: 'Drought',
            avalanche: 'Avalanche',
            fire: 'Fire',
            other: 'Other',
        } as Record<HazardType, string>,
        metrics: {
            deaths: 'Deaths',
            missing: 'Missing',
            injured: 'Injured',
            affected_families: 'Affected families',
            destroyed_houses: 'Destroyed houses',
            displaced_families: 'Displaced families',
            incident_count: 'Incidents',
        } as Record<IncidentMapMetric, string>,
    },
    dr: {
        eyebrow: 'نمای عمومی حوادث',
        title: 'حوادث ثبت‌شده',
        intro: 'مجموع ملی تلفات، مفقودین، مجروحان، خانواده‌ها و خسارت مسکن از گزارش‌های منتشرشدهٔ حوادث.',
        exploreMap: 'باز کردن نقشه',
        viewList: 'حوادث اخیر',
        demoBadge: 'دادهٔ نمایشی',
        incidentsLabel: 'حوادث',
        provincesLabel: 'ولایات',
        deathsLabel: 'کشته',
        missingLabel: 'مفقود',
        injuredLabel: 'مجروح',
        familiesLabel: 'خانواده‌های آسیب‌دیده',
        destroyedLabel: 'خانه‌های تخریب‌شده',
        damagedLabel: 'خانه‌های آسیب‌دیده',
        displacedLabel: 'خانواده‌های بی‌جا شده',
        mapTitle: 'تأثیر بر اساس ولایت',
        mapHelp: 'یک ولایت را از نقشه یا نمودار انتخاب کنید. مناطق تیره‌تر مقدار بیشتری از سنجهٔ انتخاب‌شده دارند.',
        mapLabel: 'حوادث افغانستان',
        emptyCount: 'ثبت نشده',
        allProvinces: 'همهٔ ولایات',
        searchProvince: 'جستجو',
        searchPlaceholder: 'ولایت…',
        noProvinceMatch: 'نتیجه‌ای نیست.',
        metricLabel: 'سنجهٔ نقشه',
        chartsTitle: 'نمای کلی تأثیر',
        chartsHelp: 'ترکیب تأثیر انسانی، مقایسهٔ انواع خطر و ولایات بیشتر آسیب‌دیده.',
        ringTitle: 'افراد آسیب‌دیده',
        ringTotal: 'مجموع',
        hazardTitle: 'بر اساس نوع خطر',
        hazardHelp: 'کشته، مجروح و مفقود به صورت انباشته.',
        topProvincesTitle: 'ولایات بیشتر آسیب‌دیده',
        topProvincesHelp: 'برای تمرکز نقشه روی میله کلیک کنید.',
        listTitle: 'حوادث منتشرشدهٔ اخیر',
        listHelp: 'جدیدترین گزارش‌ها. ارقام از سوابق عمومی تأییدشده است.',
        noIncidents: 'هنوز هیچ حادثهٔ منتشرشده‌ای موجود نیست.',
        districtLabel: 'ولسوالی',
        hazardLabels: {
            flood: 'سیل',
            earthquake: 'زلزله',
            storm: 'طوفان',
            landslide: 'لغزش زمین',
            drought: 'خشکسالی',
            avalanche: 'بهمن',
            fire: 'آتش‌سوزی',
            other: 'سایر',
        } as Record<HazardType, string>,
        metrics: {
            deaths: 'کشته',
            missing: 'مفقود',
            injured: 'مجروح',
            affected_families: 'خانواده‌های آسیب‌دیده',
            destroyed_houses: 'خانه‌های تخریب‌شده',
            displaced_families: 'خانواده‌های بی‌جا شده',
            incident_count: 'حوادث',
        } as Record<IncidentMapMetric, string>,
    },
    ps: {
        eyebrow: 'د پېښو عامه کتنه',
        title: 'ثبت شوې پېښې',
        intro: 'د خپرو شوو پېښو راپورونو څخه ملي ټولګې: مړي، ورک، ټپیان، کورنۍ او د کورونو زیان.',
        exploreMap: 'نقشه پرانیزئ',
        viewList: 'وروستۍ پېښې',
        demoBadge: 'نمایشي معلومات',
        incidentsLabel: 'پېښې',
        provincesLabel: 'ولایتونه',
        deathsLabel: 'مړي',
        missingLabel: 'ورک',
        injuredLabel: 'ټپیان',
        familiesLabel: 'ځپلې کورنۍ',
        destroyedLabel: 'نړېدلي کورونه',
        damagedLabel: 'زیانمن کورونه',
        displacedLabel: 'بې‌ځایه شوې کورنۍ',
        mapTitle: 'د ولایت له مخې اغېز',
        mapHelp: 'له نقشې یا چارټ څخه یو ولایت وټاکئ. تیاره سیمې د ټاکل شوې اندازې لوړ ارزښت ښيي.',
        mapLabel: 'د افغانستان پېښې',
        emptyCount: 'ثبت نشته',
        allProvinces: 'ټول ولایتونه',
        searchProvince: 'لټون',
        searchPlaceholder: 'ولایت…',
        noProvinceMatch: 'نتیجه نشته.',
        metricLabel: 'د نقشې اندازه',
        chartsTitle: 'د اغېز لنډیز',
        chartsHelp: 'د انساني اغېز ترکیب، د خطر پرتله، او ډېر زیانمن ولایتونه.',
        ringTitle: 'ځپلي خلک',
        ringTotal: 'ټول',
        hazardTitle: 'د خطر ډول له مخې',
        hazardHelp: 'مړي، ټپیان او ورک په انبار ډول.',
        topProvincesTitle: 'ډېر زیانمن ولایتونه',
        topProvincesHelp: 'د نقشې تمرکز لپاره پر میله کلیک وکړئ.',
        listTitle: 'وروستي خپاره شوي پېښې',
        listHelp: 'نوی راپورونه لومړی. ارقام له تأیید شوو عامه سوابقو دي.',
        noIncidents: 'تر اوسه هیڅ خپره شوې پېښه نشته.',
        districtLabel: 'ولسوالۍ',
        hazardLabels: {
            flood: 'سیلاب',
            earthquake: 'زلزله',
            storm: 'طوفان',
            landslide: 'ځمک‌ښویدنه',
            drought: 'وچکالي',
            avalanche: 'واوره‌ښویدنه',
            fire: 'اور',
            other: 'نور',
        } as Record<HazardType, string>,
        metrics: {
            deaths: 'مړي',
            missing: 'ورک',
            injured: 'ټپیان',
            affected_families: 'ځپلې کورنۍ',
            destroyed_houses: 'نړېدلي کورونه',
            displaced_families: 'بې‌ځایه شوې کورنۍ',
            incident_count: 'پېښې',
        } as Record<IncidentMapMetric, string>,
    },
} as const;

const metricOptions: IncidentMapMetric[] = [
    'deaths',
    'missing',
    'injured',
    'affected_families',
    'destroyed_houses',
    'displaced_families',
    'incident_count',
];

function stripDemo(title: string) {
    return title.replace(/^\[Demo\]\s*/i, '').trim();
}

function isDemoTitle(title: string) {
    return /^\[Demo\]/i.test(title);
}

function formatDate(value: string, locale: string) {
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(locale === 'dr' ? 'fa-AF' : locale === 'ps' ? 'ps-AF' : 'en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(date);
}

function formatNumber(value: number, locale: string) {
    return new Intl.NumberFormat(locale === 'dr' ? 'fa-AF' : locale === 'ps' ? 'ps-AF' : 'en-US').format(
        value,
    );
}

export default function Incidents({
    province_stats,
    hazard_stats,
    recent,
    summary,
    ui,
}: Props) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale] ?? pageCopy.en;
    const t = portalText(locale);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [metric, setMetric] = useState<IncidentMapMetric>('deaths');
    const [query, setQuery] = useState('');

    const selected = useMemo(
        () => province_stats.find((item) => item.id === selectedId) ?? null,
        [province_stats, selectedId],
    );

    const provinceName = (item: ProvinceIncidentStat) =>
        locale === 'dr' ? item.name_dr : locale === 'ps' ? item.name_ps : item.name_en;

    const ranked = useMemo(
        () =>
            [...province_stats]
                .filter((item) => item.incident_count > 0)
                .sort(
                    (a, b) =>
                        b.deaths + b.injured + b.missing - (a.deaths + a.injured + a.missing) ||
                        a.name_en.localeCompare(b.name_en),
                ),
        [province_stats],
    );

    const filteredProvinces = useMemo(() => {
        const needle = query.trim().toLowerCase();
        const source = ranked.length > 0 ? ranked : province_stats;
        if (!needle) return source.slice(0, 12);
        return source
            .filter((item) =>
                [item.name_en, item.name_dr, item.name_ps].some((name) =>
                    name.toLowerCase().includes(needle),
                ),
            )
            .slice(0, 12);
    }, [province_stats, query, ranked]);

    const topProvinceBars = useMemo(
        () =>
            ranked.slice(0, 8).map((item) => ({
                id: item.id,
                label: provinceName(item),
                deaths: item.deaths,
                injured: item.injured,
                missing: item.missing,
                affected_families: item.affected_families,
            })),
        [locale, ranked],
    );

    const hazardBars = useMemo(
        () =>
            hazard_stats.map((item) => ({
                id: item.hazard_type,
                label: c.hazardLabels[item.hazard_type],
                deaths: item.deaths,
                injured: item.injured,
                missing: item.missing,
            })),
        [c.hazardLabels, hazard_stats],
    );

    const impactSlices = [
        { id: 'deaths', label: c.deathsLabel, value: summary.deaths, color: '#8a1212' },
        { id: 'injured', label: c.injuredLabel, value: summary.injured, color: '#c62828' },
        { id: 'missing', label: c.missingLabel, value: summary.missing, color: '#2f6eb5' },
    ];

    const kpiStats = [
        { value: summary.incident_count, label: c.incidentsLabel },
        { value: summary.provinces_affected, label: c.provincesLabel },
        { value: summary.deaths, label: c.deathsLabel },
        { value: summary.missing, label: c.missingLabel },
        { value: summary.injured, label: c.injuredLabel },
        { value: summary.affected_families, label: c.familiesLabel },
        { value: summary.destroyed_houses, label: c.destroyedLabel },
        { value: summary.displaced_families, label: c.displacedLabel },
    ];

    const showDemo = recent.some((item) => isDemoTitle(item.title));
    const metricWord = c.metrics[metric];

    return (
        <PublicLayout ui={ui} current="incidents">
            <Head title={`${ui.incidents} | ANDMA`} />

            <section className="relative overflow-hidden border-b border-[var(--brand-border)] bg-white">
                <div
                    className={`${publicContainer} relative pt-[calc(var(--site-header-offset,7.75rem)+2rem)] pb-12 lg:pb-16`}
                >
                    <p className="section-label">{c.eyebrow}</p>
                    <h1 className="mt-4 font-display text-[clamp(2.75rem,6vw,4.25rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-andma-ink">
                        ANDMA
                    </h1>
                    <p className="mt-3 font-display text-[clamp(1.35rem,2.6vw,1.85rem)] font-medium leading-snug tracking-[-0.03em] text-andma-ink/80">
                        {c.title}
                    </p>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--brand-muted)]">
                        {c.intro}
                    </p>
                    {showDemo ? (
                        <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.1em] text-[var(--brand-muted)] uppercase">
                            {c.demoBadge}
                        </p>
                    ) : null}

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="#incident-map"
                            className="focus-ring btn-solid inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                        >
                            {c.exploreMap}
                            <PortalIcon name="map" className="size-4" />
                        </a>
                        <a
                            href="#incident-list"
                            className="focus-ring btn-ghost inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                        >
                            {c.viewList}
                            <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                        </a>
                        <Link
                            href={portalHref('contacts')}
                            className="focus-ring btn-ghost inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                        >
                            <PortalIcon name="phone" className="size-4" />
                            {t('contacts')}
                        </Link>
                    </div>

                    <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
                        {kpiStats.map((stat) => (
                            <div
                                key={stat.label}
                                className="border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-3"
                            >
                                <dt className="text-[0.65rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                                    {stat.label}
                                </dt>
                                <dd className="mt-1 font-display text-[1.45rem] font-semibold tracking-[-0.03em] text-andma-ink tabular-nums">
                                    {formatNumber(stat.value, locale)}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section
                id="incident-map"
                className="scroll-mt-24 border-b border-[var(--brand-border)] bg-[linear-gradient(180deg,var(--brand-surface)_0%,#ffffff_42%,#ffffff_100%)] py-14 sm:py-16"
            >
                <div className={publicContainer}>
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                                {c.mapTitle}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                {c.mapHelp}
                            </p>
                        </div>
                        <label className="flex min-w-[14rem] flex-col gap-1.5 text-sm">
                            <span className="text-[0.65rem] font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                {c.metricLabel}
                            </span>
                            <select
                                value={metric}
                                onChange={(event) =>
                                    setMetric(event.target.value as IncidentMapMetric)
                                }
                                className="focus-ring min-h-11 border border-[var(--brand-border)] bg-white px-3 text-andma-ink"
                            >
                                {metricOptions.map((option) => (
                                    <option key={option} value={option}>
                                        {c.metrics[option]}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div className="mt-8 overflow-hidden border border-[var(--brand-border)] bg-white shadow-[0_40px_80px_-48px_rgba(13,47,91,0.45)]">
                        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]">
                            <div className="relative min-h-[22rem] border-b border-[var(--brand-border)] bg-[#edf3f9] sm:min-h-[28rem] lg:min-h-[36rem] lg:border-b-0 lg:border-e">
                                <IncidentProvinceMap
                                    stats={province_stats}
                                    selectedId={selectedId}
                                    onSelect={setSelectedId}
                                    locale={locale}
                                    metric={metric}
                                    label={c.mapLabel}
                                    emptyLabel={c.emptyCount}
                                    metricWord={metricWord}
                                    className="absolute inset-0"
                                />

                                {selected ? (
                                    <div className="pointer-events-none absolute inset-x-4 top-4 z-10 sm:inset-x-auto sm:start-4 sm:end-auto">
                                        <div className="pointer-events-auto max-w-sm border border-white/70 bg-white/92 p-4 shadow-[0_18px_50px_-28px_rgba(13,47,91,0.55)] backdrop-blur">
                                            <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                                                {c.mapLabel}
                                            </p>
                                            <p className="mt-1 font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink">
                                                {provinceName(selected)}
                                            </p>
                                            <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 text-sm">
                                                {(
                                                    [
                                                        ['deaths', selected.deaths],
                                                        ['missing', selected.missing],
                                                        ['injured', selected.injured],
                                                        ['affected_families', selected.affected_families],
                                                        ['destroyed_houses', selected.destroyed_houses],
                                                        ['displaced_families', selected.displaced_families],
                                                    ] as const
                                                ).map(([key, value]) => (
                                                    <div key={key}>
                                                        <p className="text-[0.65rem] font-medium text-[var(--brand-muted)] uppercase">
                                                            {c.metrics[key]}
                                                        </p>
                                                        <p className="mt-0.5 font-semibold tabular-nums text-andma-ink">
                                                            {formatNumber(value, locale)}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : null}
                            </div>

                            <div className="flex flex-col bg-white p-5 sm:p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                                        {selected ? provinceName(selected) : c.allProvinces}
                                    </p>
                                    {selected ? (
                                        <button
                                            type="button"
                                            onClick={() => setSelectedId(null)}
                                            className="focus-ring text-xs font-semibold text-andma-brand"
                                        >
                                            {c.allProvinces}
                                        </button>
                                    ) : null}
                                </div>

                                <label className="mt-4 block">
                                    <span className="sr-only">{c.searchProvince}</span>
                                    <input
                                        value={query}
                                        onChange={(event) => setQuery(event.target.value)}
                                        placeholder={c.searchPlaceholder}
                                        className="focus-ring w-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-3 py-2.5 text-sm text-andma-ink placeholder:text-[var(--brand-muted)]"
                                    />
                                </label>

                                <ul className="mt-4 max-h-[28rem] space-y-1 overflow-y-auto">
                                    {filteredProvinces.length === 0 ? (
                                        <li className="px-2 py-6 text-sm text-[var(--brand-muted)]">
                                            {c.noProvinceMatch}
                                        </li>
                                    ) : (
                                        filteredProvinces.map((item) => {
                                            const active = selectedId === item.id;
                                            const value = item[metric];
                                            return (
                                                <li key={item.id}>
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedId(item.id)}
                                                        className={`focus-ring flex w-full items-center justify-between gap-3 px-3 py-2.5 text-start transition-colors ${
                                                            active
                                                                ? 'bg-andma-brand text-white'
                                                                : 'hover:bg-[var(--brand-surface)]'
                                                        }`}
                                                    >
                                                        <span className="min-w-0">
                                                            <span className="block truncate text-sm font-semibold">
                                                                {provinceName(item)}
                                                            </span>
                                                            <span
                                                                className={`mt-0.5 block text-[0.7rem] ${
                                                                    active
                                                                        ? 'text-white/75'
                                                                        : 'text-[var(--brand-muted)]'
                                                                }`}
                                                            >
                                                                {formatNumber(item.incident_count, locale)}{' '}
                                                                {c.incidentsLabel.toLowerCase()}
                                                            </span>
                                                        </span>
                                                        <span className="shrink-0 text-sm font-semibold tabular-nums">
                                                            {formatNumber(value, locale)}
                                                        </span>
                                                    </button>
                                                </li>
                                            );
                                        })
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-[var(--brand-border)] bg-white py-14 sm:py-16">
                <div className={publicContainer}>
                    <div className="max-w-2xl">
                        <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                            {c.chartsTitle}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                            {c.chartsHelp}
                        </p>
                    </div>

                    <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
                        <IncidentImpactRing
                            title={c.ringTitle}
                            slices={impactSlices}
                            totalLabel={c.ringTotal}
                        />
                        <IncidentHazardBars
                            title={c.hazardTitle}
                            help={c.hazardHelp}
                            items={hazardBars}
                            deathsLabel={c.deathsLabel}
                            injuredLabel={c.injuredLabel}
                            missingLabel={c.missingLabel}
                        />
                    </div>

                    {topProvinceBars.length > 0 ? (
                        <div className="mt-6">
                            <IncidentProvinceBars
                                title={c.topProvincesTitle}
                                help={c.topProvincesHelp}
                                items={topProvinceBars}
                                deathsLabel={c.deathsLabel}
                                injuredLabel={c.injuredLabel}
                                missingLabel={c.missingLabel}
                                onSelect={setSelectedId}
                                selectedId={selectedId}
                            />
                        </div>
                    ) : null}
                </div>
            </section>

            <section
                id="incident-list"
                className="scroll-mt-24 border-b border-[var(--brand-border)] bg-[var(--brand-surface)] py-14 sm:py-16"
            >
                <div className={publicContainer}>
                    <div className="max-w-2xl">
                        <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                            {c.listTitle}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                            {c.listHelp}
                        </p>
                    </div>

                    {recent.length === 0 ? (
                        <p className="mt-8 border border-[var(--brand-border)] bg-white px-5 py-8 text-sm text-[var(--brand-muted)]">
                            {c.noIncidents}
                        </p>
                    ) : (
                        <ul className="mt-8 divide-y divide-[var(--brand-border)] border border-[var(--brand-border)] bg-white">
                            {recent.map((item) => (
                                <li key={item.id} className="grid gap-4 px-5 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 text-[0.7rem] font-semibold tracking-[0.08em] text-[var(--brand-muted)] uppercase">
                                            <span>{c.hazardLabels[item.hazard_type]}</span>
                                            <span aria-hidden>·</span>
                                            <span>{formatDate(item.occurred_on, locale)}</span>
                                            {isDemoTitle(item.title) ? (
                                                <>
                                                    <span aria-hidden>·</span>
                                                    <span>{c.demoBadge}</span>
                                                </>
                                            ) : null}
                                        </div>
                                        <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink">
                                            {stripDemo(item.title)}
                                        </h3>
                                        <p className="mt-1 text-sm text-[var(--brand-muted)]">
                                            {item.province}
                                            {item.district ? ` · ${c.districtLabel}: ${item.district}` : ''}
                                        </p>
                                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--brand-muted)]">
                                            {item.summary}
                                        </p>
                                    </div>
                                    <dl className="grid grid-cols-2 gap-x-5 gap-y-2 text-sm sm:min-w-[14rem]">
                                        {(
                                            [
                                                [c.deathsLabel, item.deaths],
                                                [c.missingLabel, item.missing],
                                                [c.injuredLabel, item.injured],
                                                [c.familiesLabel, item.affected_families],
                                                [c.destroyedLabel, item.destroyed_houses],
                                                [c.displacedLabel, item.displaced_families],
                                            ] as const
                                        ).map(([label, value]) => (
                                            <div key={label}>
                                                <dt className="text-[0.65rem] font-medium text-[var(--brand-muted)] uppercase">
                                                    {label}
                                                </dt>
                                                <dd className="mt-0.5 font-semibold tabular-nums text-andma-ink">
                                                    {formatNumber(value, locale)}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
