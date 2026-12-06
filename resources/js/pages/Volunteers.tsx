import { Head, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import CareersIcon from '../components/CareersIcon';
import GetInTouchBand from '../components/GetInTouchBand';
import {
    VolunteerProvinceBars,
    VolunteerRingChart,
    VolunteerSkillBars,
    VolunteerStepIcon,
} from '../components/VolunteerCharts';
import VolunteerForm from '../components/VolunteerForm';
import VolunteerProvinceMap, {
    type ProvinceVolunteerStat,
} from '../components/VolunteerProvinceMap';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type Interest =
    | 'first_aid'
    | 'logistics'
    | 'community_outreach'
    | 'translation'
    | 'search_rescue'
    | 'communications'
    | 'admin_support';

type VolunteerSummary = {
    total_volunteers: number;
    total_applicants: number;
    provinces_covered: number;
    male: number;
    female: number;
    other: number;
    interest_counts: { interest: Interest; count: number }[];
};

const pageCopy = {
    en: {
        eyebrow: 'Volunteer with ANDMA',
        title: 'Serve your province',
        intro: 'See where volunteers already work, compare skills across the network, then apply.',
        apply: 'Apply now',
        exploreMap: 'Open map',
        volunteersLabel: 'Volunteers',
        provincesLabel: 'Provinces',
        applicantsLabel: 'Pending',
        mapTitle: 'Network by province',
        mapHelp: 'Select a province on the map or chart. Darker areas have more people.',
        mapLabel: 'Afghanistan volunteers',
        emptyCount: 'None yet',
        selectedVolunteers: 'Volunteers',
        selectedApplicants: 'Pending',
        selectedInterest: 'Top skill',
        allProvinces: 'All provinces',
        searchProvince: 'Search',
        searchPlaceholder: 'Province…',
        noProvinceMatch: 'No match.',
        chartsTitle: 'Network at a glance',
        chartsHelp: 'Gender mix across the network and top provinces.',
        ringTitle: 'Network mix',
        topProvincesTitle: 'Top provinces',
        topProvincesHelp: 'Stacked by gender. Click a bar to focus the map.',
        maleLabel: 'Male',
        femaleLabel: 'Female',
        otherLabel: 'Unspecified',
        skillsTitle: 'Skills',
        skillsHelp: 'Click a skill to prefill your application.',
        stepsTitle: 'How it works',
        step1: 'Apply',
        step1Body: 'Share your province, languages, and the skills you can offer.',
        step2: 'Review',
        step2Body: 'Your provincial office checks readiness and follows up.',
        step3: 'Serve',
        step3Body: 'Join preparedness, response, and community support work.',
        applyTitle: 'Application',
        applyHelp: 'Map and chart selections fill the form. Provincial staff review each submission.',
        interestLabels: {
            first_aid: 'First aid',
            logistics: 'Logistics',
            community_outreach: 'Community outreach',
            translation: 'Translation',
            search_rescue: 'Search & rescue',
            communications: 'Communications',
            admin_support: 'Admin support',
        },
    },
    dr: {
        eyebrow: 'داوطلبی با اداره',
        title: 'به ولایت خود خدمت کنید',
        intro: 'ببینید داوطلبان کجا کار می‌کنند، مهارت‌ها را مقایسه کنید، سپس درخواست دهید.',
        apply: 'اکنون درخواست دهید',
        exploreMap: 'نقشه را باز کنید',
        volunteersLabel: 'داوطلبان',
        provincesLabel: 'ولایات',
        applicantsLabel: 'در انتظار',
        mapTitle: 'شبکه بر اساس ولایت',
        mapHelp: 'یک ولایت را از نقشه یا نمودار انتخاب کنید. مناطق تیره‌تر افراد بیشتری دارند.',
        mapLabel: 'داوطلبان افغانستان',
        emptyCount: 'هنوز هیچ',
        selectedVolunteers: 'داوطلبان',
        selectedApplicants: 'در انتظار',
        selectedInterest: 'مهارت برتر',
        allProvinces: 'همهٔ ولایات',
        searchProvince: 'جستجو',
        searchPlaceholder: 'ولایت…',
        noProvinceMatch: 'نتیجه‌ای نیست.',
        chartsTitle: 'نمای کلی شبکه',
        chartsHelp: 'ترکیب جنسیتی شبکه و ولایات برتر.',
        ringTitle: 'ترکیب شبکه',
        topProvincesTitle: 'ولایات برتر',
        topProvincesHelp: 'بر اساس جنسیت. برای تمرکز نقشه روی میله کلیک کنید.',
        maleLabel: 'مرد',
        femaleLabel: 'زن',
        otherLabel: 'نامشخص',
        skillsTitle: 'مهارت‌ها',
        skillsHelp: 'روی یک مهارت کلیک کنید تا در فرم پر شود.',
        stepsTitle: 'چگونه کار می‌کند',
        step1: 'درخواست',
        step1Body: 'ولایت، زبان‌ها و مهارت‌هایی که می‌توانید ارائه دهید را بفرستید.',
        step2: 'بررسی',
        step2Body: 'دفتر ولایتی آمادگی را بررسی می‌کند و پیگیری می‌کند.',
        step3: 'خدمت',
        step3Body: 'در آمادگی، پاسخ و حمایت جامعه مشارکت کنید.',
        applyTitle: 'درخواست',
        applyHelp: 'انتخاب نقشه و نمودار فرم را پر می‌کند. کارکنان ولایتی هر درخواست را بررسی می‌کنند.',
        interestLabels: {
            first_aid: 'کمک‌های اولیه',
            logistics: 'تدارکات',
            community_outreach: 'ارتباط با جامعه',
            translation: 'ترجمه',
            search_rescue: 'جستجو و نجات',
            communications: 'ارتباطات',
            admin_support: 'حمایت اداری',
        },
    },
    ps: {
        eyebrow: 'له اندما سره داوطلبي',
        title: 'خپل ولایت ته خدمت وکړئ',
        intro: 'وګورئ چې داوطلبان چیرې کار کوي، مهارتونه پرتله کړئ، بیا غوښتنلیک ورکړئ.',
        apply: 'اوس غوښتنلیک ورکړئ',
        exploreMap: 'نقشه پرانیزئ',
        volunteersLabel: 'داوطلبان',
        provincesLabel: 'ولایتونه',
        applicantsLabel: 'په تمه',
        mapTitle: 'شبکه د ولایت له مخې',
        mapHelp: 'له نقشې یا چارټ څخه یو ولایت وټاکئ. تیاره سیمې ډېر خلک لري.',
        mapLabel: 'د افغانستان داوطلبان',
        emptyCount: 'تر اوسه نشته',
        selectedVolunteers: 'داوطلبان',
        selectedApplicants: 'په تمه',
        selectedInterest: 'غوره مهارت',
        allProvinces: 'ټول ولایتونه',
        searchProvince: 'لټون',
        searchPlaceholder: 'ولایت…',
        noProvinceMatch: 'هیڅ سمون نشته.',
        chartsTitle: 'د شبکې لنډه کتنه',
        chartsHelp: 'د شبکې د جنسیت ترکیب او غوره ولایتونه.',
        ringTitle: 'د شبکې ترکیب',
        topProvincesTitle: 'غوره ولایتونه',
        topProvincesHelp: 'د جنسیت له مخې. د نقشې لپاره پر پټۍ کلیک وکړئ.',
        maleLabel: 'نارینه',
        femaleLabel: 'ښځینه',
        otherLabel: 'ناڅرګند',
        skillsTitle: 'مهارتونه',
        skillsHelp: 'پر یو مهارت کلیک وکړئ ترڅو په فورمه کې ډک شي.',
        stepsTitle: 'څنګه کار کوي',
        step1: 'غوښتنلیک',
        step1Body: 'خپل ولایت، ژبې او هغه مهارتونه ولیږئ چې وړاندې کولی یې شئ.',
        step2: 'څېړنه',
        step2Body: 'ستاسو ولایتي دفتر چمتووالی څېړي او تعقیب کوي.',
        step3: 'خدمت',
        step3Body: 'په چمتووالي، غبرګون او د ټولنې ملاتړ کې برخه واخلئ.',
        applyTitle: 'غوښتنلیک',
        applyHelp: 'د نقشې او چارټ انتخاب فورمه ډکوي. ولایتي کارکوونکي هر غوښتنلیک څېړي.',
        interestLabels: {
            first_aid: 'لومړنۍ مرستې',
            logistics: 'لوژستیک',
            community_outreach: 'د ټولنې اړیکې',
            translation: 'ژباړه',
            search_rescue: 'لټون او ژغورنه',
            communications: 'اړیکې',
            admin_support: 'اداري ملاتړ',
        },
    },
} as const;

const roleOrder: Interest[] = [
    'first_aid',
    'logistics',
    'community_outreach',
    'translation',
    'search_rescue',
    'communications',
    'admin_support',
];

export default function Volunteers({
    ui,
    province_stats,
    summary,
}: {
    ui: UiCopy;
    province_stats: ProvinceVolunteerStat[];
    summary: VolunteerSummary;
}) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale];
    const t = portalText(locale);
    const [selectedId, setSelectedId] = useState<string | null>('kabul');
    const [query, setQuery] = useState('');
    const [preferredInterest, setPreferredInterest] = useState<Interest | null>(null);

    const selected = useMemo(
        () => province_stats.find((item) => item.id === selectedId) ?? null,
        [province_stats, selectedId],
    );

    const provinceName = (item: ProvinceVolunteerStat) =>
        locale === 'dr' ? item.name_dr : locale === 'ps' ? item.name_ps : item.name_en;

    const ranked = useMemo(() => {
        const needle = query.trim().toLowerCase();
        return [...province_stats]
            .filter((item) => {
                if (!needle) return true;
                return [item.name_en, item.name_dr, item.name_ps]
                    .join(' ')
                    .toLowerCase()
                    .includes(needle);
            })
            .sort((a, b) => b.volunteers - a.volunteers || a.name_en.localeCompare(b.name_en));
    }, [province_stats, query]);

    const topProvinceBars = useMemo(() => {
        const name = (item: ProvinceVolunteerStat) =>
            locale === 'dr' ? item.name_dr : locale === 'ps' ? item.name_ps : item.name_en;
        return [...province_stats]
            .sort((a, b) => b.volunteers - a.volunteers)
            .slice(0, 10)
            .map((item) => ({
                id: item.id,
                label: name(item),
                male: item.male,
                female: item.female,
                other: item.other,
            }));
    }, [province_stats, locale]);

    const skillBars = useMemo(
        () =>
            roleOrder.map((interest) => ({
                id: interest,
                label: c.interestLabels[interest],
                value:
                    summary.interest_counts.find((item) => item.interest === interest)?.count ?? 0,
            })),
        [c.interestLabels, summary.interest_counts],
    );

    const interestLabel = (key: string | null) => {
        if (!key) return '—';
        return c.interestLabels[key as Interest] ?? key;
    };

    const selectSkill = (id: string) => {
        setPreferredInterest(id as Interest);
        document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <PublicLayout ui={ui} current="volunteers">
            <Head title={`${ui.volunteers} | ANDMA`} />

            <section className="border-b border-[var(--brand-border)] bg-[var(--brand-surface)]">
                <div
                    className={`${publicContainer} pt-[calc(var(--site-header-offset,7.75rem)+1.5rem)] pb-12`}
                >
                    <p className="andma-enter section-label">{c.eyebrow}</p>
                    <div className="mt-3 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-[34rem]">
                            <h1 className="andma-enter font-display text-[clamp(2.2rem,4.8vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-andma-ink text-balance">
                                {c.title}
                            </h1>
                            <p className="andma-enter-delay mt-4 text-[0.975rem] leading-relaxed text-[var(--brand-muted)]">
                                {c.intro}
                            </p>
                            <div className="andma-enter-delay mt-6 flex flex-wrap gap-3">
                                <a href="#apply" className="focus-ring btn-solid inline-flex min-h-11 items-center px-5 text-sm">
                                    {c.apply}
                                </a>
                                <a
                                    href="#volunteer-map"
                                    className="focus-ring btn-ghost group inline-flex min-h-11 items-center gap-2 bg-white px-5 text-sm"
                                >
                                    {c.exploreMap}
                                    <CareersIcon
                                        name="chevron"
                                        className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                    />
                                </a>
                            </div>
                        </div>
                        <dl className="andma-enter-delay grid grid-cols-3 gap-3 sm:min-w-[22rem]">
                            {[
                                { value: summary.total_volunteers, label: c.volunteersLabel },
                                { value: summary.provinces_covered, label: c.provincesLabel },
                                { value: summary.total_applicants, label: c.applicantsLabel },
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-[var(--brand-border)] bg-white/80 px-4 py-3 shadow-[0_16px_40px_-32px_rgba(13,47,91,0.45)]"
                                >
                                    <dt className="text-[0.65rem] font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                        {stat.label}
                                    </dt>
                                    <dd className="mt-1 font-display text-[1.65rem] font-semibold tracking-[-0.03em] text-andma-brand tabular-nums">
                                        {stat.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <section
                id="volunteer-map"
                className="scroll-mt-24 border-b border-[var(--brand-border)] bg-[linear-gradient(180deg,var(--brand-surface)_0%,#ffffff_42%,#ffffff_100%)] py-14 sm:py-16"
            >
                <div className={publicContainer}>
                    <div className="max-w-2xl">
                        <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                            {c.mapTitle}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">{c.mapHelp}</p>
                    </div>

                    <div className="mt-8 overflow-hidden border border-[var(--brand-border)] bg-white shadow-[0_40px_80px_-48px_rgba(13,47,91,0.45)]">
                        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]">
                            <div className="relative min-h-[22rem] border-b border-[var(--brand-border)] bg-[#edf3f9] sm:min-h-[28rem] lg:min-h-[36rem] lg:border-b-0 lg:border-e">
                                <VolunteerProvinceMap
                                    stats={province_stats}
                                    selectedId={selectedId}
                                    onSelect={setSelectedId}
                                    locale={locale}
                                    label={c.mapLabel}
                                    emptyLabel={c.emptyCount}
                                    volunteersWord={c.volunteersLabel}
                                    className="absolute inset-0"
                                />

                                {selected ? (
                                    <div className="pointer-events-none absolute inset-x-4 top-4 z-10 sm:inset-x-auto sm:start-4 sm:end-auto">
                                        <div className="pointer-events-auto max-w-sm rounded-2xl border border-white/70 bg-white/92 p-4 shadow-[0_18px_50px_-28px_rgba(13,47,91,0.55)] backdrop-blur">
                                            <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                                                {c.mapLabel}
                                            </p>
                                            <p className="mt-1 font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink">
                                                {provinceName(selected)}
                                            </p>
                                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                                                <div>
                                                    <p className="text-[0.65rem] font-medium text-[var(--brand-muted)] uppercase">
                                                        {c.selectedVolunteers}
                                                    </p>
                                                    <p className="mt-0.5 font-semibold tabular-nums text-andma-brand">
                                                        {selected.volunteers}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-[0.65rem] font-medium text-[var(--brand-muted)] uppercase">
                                                        {c.selectedApplicants}
                                                    </p>
                                                    <p className="mt-0.5 font-semibold tabular-nums text-andma-ink">
                                                        {selected.applicants}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-[0.65rem] font-medium text-[var(--brand-muted)] uppercase">
                                                        {c.selectedInterest}
                                                    </p>
                                                    <p className="mt-0.5 font-semibold text-andma-ink">
                                                        {interestLabel(selected.top_interest)}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-[#e8eef6]">
                                                <span
                                                    className="bg-andma-brand"
                                                    style={{
                                                        width: `${(selected.male / Math.max(1, selected.volunteers)) * 100}%`,
                                                    }}
                                                />
                                                <span
                                                    className="bg-andma-red"
                                                    style={{
                                                        width: `${(selected.female / Math.max(1, selected.volunteers)) * 100}%`,
                                                    }}
                                                />
                                                <span
                                                    className="bg-slate-400"
                                                    style={{
                                                        width: `${(selected.other / Math.max(1, selected.volunteers)) * 100}%`,
                                                    }}
                                                />
                                            </div>
                                            <div className="mt-2 flex gap-3 text-[0.65rem] font-medium text-[var(--brand-muted)]">
                                                <span>
                                                    {c.maleLabel} {selected.male}
                                                </span>
                                                <span>
                                                    {c.femaleLabel} {selected.female}
                                                </span>
                                                {selected.other > 0 ? (
                                                    <span>
                                                        {c.otherLabel} {selected.other}
                                                    </span>
                                                ) : null}
                                            </div>
                                        </div>
                                    </div>
                                ) : null}
                            </div>

                            <div className="flex h-[22rem] flex-col bg-white sm:h-[28rem] lg:h-[36rem]">
                                <div className="shrink-0 px-4 pt-4 pb-3">
                                    <div className="flex items-end justify-between gap-3">
                                        <div>
                                            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                                                {c.allProvinces}
                                            </p>
                                            <p className="mt-1 text-sm text-[var(--brand-muted)]">
                                                {ranked.length}
                                            </p>
                                        </div>
                                    </div>
                                    <label className="mt-3 flex items-center gap-2 rounded-full bg-[var(--brand-surface)] px-3 py-2.5 ring-1 ring-[var(--brand-border)] transition-[box-shadow] focus-within:ring-andma-brand/40">
                                        <span className="sr-only">{c.searchProvince}</span>
                                        <CareersIcon
                                            name="search"
                                            className="size-3.5 shrink-0 text-[var(--brand-muted)]"
                                        />
                                        <input
                                            value={query}
                                            onChange={(event) => setQuery(event.target.value)}
                                            placeholder={c.searchPlaceholder}
                                            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--brand-muted)]"
                                        />
                                    </label>
                                </div>

                                {ranked.length === 0 ? (
                                    <p className="flex flex-1 items-center justify-center px-4 text-sm text-[var(--brand-muted)]">
                                        {c.noProvinceMatch}
                                    </p>
                                ) : (
                                    <ul className="min-h-0 flex-1 space-y-1 overflow-y-auto px-2 pb-3">
                                        {ranked.map((item, index) => {
                                            const active = item.id === selectedId;
                                            const maxVol = ranked[0]?.volunteers || 1;
                                            return (
                                                <li key={item.id}>
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedId(item.id)}
                                                        aria-pressed={active}
                                                        className={`andma-front-action focus-ring group grid w-full gap-2 rounded-xl px-3 py-3 text-start transition-all duration-200 ${
                                                            active
                                                                ? 'bg-[var(--brand-surface)] shadow-[inset_3px_0_0_0_var(--brand-primary)]'
                                                                : 'hover:bg-[var(--brand-cream)]'
                                                        }`}
                                                    >
                                                        <div className="flex items-center justify-between gap-3">
                                                            <span className="flex min-w-0 items-center gap-3">
                                                                <span
                                                                    className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-semibold tabular-nums ${
                                                                        active
                                                                            ? 'bg-andma-brand text-white'
                                                                            : 'bg-[#eef3f9] text-[var(--brand-muted)]'
                                                                    }`}
                                                                >
                                                                    {String(index + 1).padStart(2, '0')}
                                                                </span>
                                                                <span
                                                                    className={`truncate text-sm font-semibold ${
                                                                        active
                                                                            ? 'text-andma-brand'
                                                                            : 'text-andma-ink'
                                                                    }`}
                                                                >
                                                                    {provinceName(item)}
                                                                </span>
                                                            </span>
                                                            <span className="shrink-0 font-display text-base font-semibold tracking-[-0.02em] tabular-nums text-andma-ink">
                                                                {item.volunteers}
                                                            </span>
                                                        </div>
                                                        <div className="ms-10 h-1 overflow-hidden rounded-full bg-[#e8eef6]">
                                                            <div
                                                                className={`h-full rounded-full transition-[width,background-color] duration-300 ${
                                                                    active
                                                                        ? 'bg-andma-red'
                                                                        : 'bg-andma-brand group-hover:bg-[#2563a8]'
                                                                }`}
                                                                style={{
                                                                    width: `${Math.max(
                                                                        6,
                                                                        (item.volunteers / maxVol) * 100,
                                                                    )}%`,
                                                                }}
                                                            />
                                                        </div>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)] py-14 sm:py-16">
                <div className={publicContainer}>
                    <div className="max-w-xl">
                        <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                            {c.chartsTitle}
                        </h2>
                        <p className="mt-2 text-sm text-[var(--brand-muted)]">{c.chartsHelp}</p>
                    </div>

                    <div className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                        <VolunteerRingChart
                            title={c.ringTitle}
                            male={summary.male}
                            female={summary.female}
                            other={summary.other}
                            maleLabel={c.maleLabel}
                            femaleLabel={c.femaleLabel}
                            otherLabel={c.otherLabel}
                            totalLabel={c.volunteersLabel}
                        />
                        <VolunteerProvinceBars
                            title={c.topProvincesTitle}
                            help={c.topProvincesHelp}
                            items={topProvinceBars}
                            maleLabel={c.maleLabel}
                            femaleLabel={c.femaleLabel}
                            otherLabel={c.otherLabel}
                            selectedId={selectedId}
                            onSelect={setSelectedId}
                        />
                    </div>

                    <div className="mt-5">
                        <VolunteerSkillBars
                            title={c.skillsTitle}
                            help={c.skillsHelp}
                            items={skillBars}
                            selectedId={preferredInterest}
                            onSelect={selectSkill}
                        />
                    </div>
                </div>
            </section>

            <section className="border-b border-[var(--brand-border)] bg-white py-14 sm:py-16">
                <div className={publicContainer}>
                    <div className="max-w-xl">
                        <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                            {c.stepsTitle}
                        </h2>
                    </div>

                    <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-0">
                        {[
                            { title: c.step1, body: c.step1Body, icon: 'apply' as const, n: '01' },
                            { title: c.step2, body: c.step2Body, icon: 'review' as const, n: '02' },
                            { title: c.step3, body: c.step3Body, icon: 'serve' as const, n: '03' },
                        ].map((step, index) => (
                            <li
                                key={step.icon}
                                className={`relative bg-[var(--brand-surface)] p-6 sm:p-7 ${
                                    index < 2 ? 'md:border-e md:border-[var(--brand-border)]' : ''
                                }`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-andma-brand shadow-[0_10px_30px_-18px_rgba(13,47,91,0.55)]">
                                        <VolunteerStepIcon name={step.icon} className="size-5" />
                                    </span>
                                    <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-[color-mix(in_srgb,var(--brand-primary)_18%,transparent)]">
                                        {step.n}
                                    </span>
                                </div>
                                <h3 className="mt-6 text-lg font-semibold text-andma-ink">{step.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                    {step.body}
                                </p>
                                {index < 2 ? (
                                    <span
                                        aria-hidden
                                        className="pointer-events-none absolute top-1/2 -end-3 z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full bg-white text-andma-brand shadow md:inline-flex"
                                    >
                                        <CareersIcon name="chevron" className="size-3.5 rtl:rotate-180" />
                                    </span>
                                ) : null}
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section id="apply" className="scroll-mt-24 bg-white py-14 sm:py-16">
                <div className={publicContainer}>
                    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
                        <div>
                            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                                {c.applyTitle}
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                                {c.applyHelp}
                            </p>
                            {selected ? (
                                <dl className="mt-6 grid grid-cols-2 gap-4 border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5">
                                    <div className="col-span-2">
                                        <dt className="text-[0.65rem] font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                            {provinceName(selected)}
                                        </dt>
                                        <dd className="mt-1 font-display text-3xl font-semibold text-andma-brand tabular-nums">
                                            {selected.volunteers}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-[var(--brand-muted)]">{c.selectedApplicants}</dt>
                                        <dd className="mt-0.5 text-lg font-semibold tabular-nums">{selected.applicants}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-[var(--brand-muted)]">{c.selectedInterest}</dt>
                                        <dd className="mt-0.5 text-sm font-semibold">
                                            {preferredInterest
                                                ? c.interestLabels[preferredInterest]
                                                : interestLabel(selected.top_interest)}
                                        </dd>
                                    </div>
                                </dl>
                            ) : null}
                        </div>

                        <VolunteerForm
                            provinces={province_stats}
                            preferredProvinceId={selectedId}
                            preferredInterest={preferredInterest}
                        />
                    </div>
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
