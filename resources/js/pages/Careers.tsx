import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import CareersHero from '../components/CareersHero';
import AndmaLogo from '../components/AndmaLogo';
import {
    careerHref,
    employmentTypeLabel,
    formatPostedAgo,
    formatShortDate,
    isNewOpening,
    type EmploymentType,
    type JobOpeningRecord,
} from '../components/career';
import CareersIcon from '../components/CareersIcon';
import GetInTouchBand from '../components/GetInTouchBand';
import { andmaOfficial } from '../components/portal-media';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

const pageCopy = {
    en: {
        reachEyebrow: 'Careers at ANDMA',
        reachTitle: 'Work that protects lives',
        reachBody:
            'Join teams that prepare communities, coordinate response, and keep official information clear across Afghanistan.',
        browse: 'Browse openings',
        rolesLabel: 'Open roles',
        locationsLabel: 'Duty stations',
        filterAll: 'All roles',
        emptyFilter: 'No openings match that filter.',
        deadline: 'Apply by',
        openProfile: 'View role',
        vacancy: '1 Vacancy',
        badgeNew: 'New',
        payScale: 'ANDMA salary scale',
        employer: 'ANDMA',
        valueCalm: 'Calm under pressure',
        valueCalmBody: 'Stay clear when communities need timely guidance most.',
        valuePlain: 'Plain language',
        valuePlainBody: 'Turn official guidance into words families can use.',
        valueEqual: 'Equal care',
        valueEqualBody: 'Serve every province with the same standard of service.',
    },
    dr: {
        reachEyebrow: 'فرصت‌های شغلی در اداره',
        reachTitle: 'کاری که از جان‌ها محافظت می‌کند',
        reachBody:
            'به تیم‌هایی بپیوندید که جوامع را آماده می‌کنند، پاسخ را هماهنگ می‌سازند و اطلاعات رسمی را روشن نگه می‌دارند.',
        browse: 'مرور فرصت‌ها',
        rolesLabel: 'موقعیت‌های باز',
        locationsLabel: 'محل‌های خدمت',
        filterAll: 'همهٔ نقش‌ها',
        emptyFilter: 'هیچ موقعیتی با این فیلتر هم‌خوان نیست.',
        deadline: 'مهلت درخواست',
        openProfile: 'مشاهدهٔ نقش',
        vacancy: '۱ فرصت',
        badgeNew: 'جدید',
        payScale: 'مقیاس معاش اداره',
        employer: 'اندما',
        valueCalm: 'آرامش در فشار',
        valueCalmBody: 'وقتی جوامع به راهنمایی به‌موقع نیاز دارند، روشن بمانید.',
        valuePlain: 'زبان ساده',
        valuePlainBody: 'راهنمای رسمی را به کلماتی تبدیل کنید که خانواده‌ها به‌کار ببرند.',
        valueEqual: 'مراقبت برابر',
        valueEqualBody: 'به همهٔ ولایات با همان معیار خدمت خدمت کنید.',
    },
    ps: {
        reachEyebrow: 'په اندما کې دندې',
        reachTitle: 'هغه کار چې ژوند ساتي',
        reachBody:
            'هغو ټیمونو سره یوځای شئ چې ټولنې چمتو کوي، غبرګون همغږي کوي او رسمي معلومات روښانه ساتي.',
        browse: 'دندې وګورئ',
        rolesLabel: 'خلاصه دندې',
        locationsLabel: 'د خدمت ځایونه',
        filterAll: 'ټولې دندې',
        emptyFilter: 'هیڅ دنده د دې فلټر سره سمون نه لري.',
        deadline: 'د غوښتنلیک نېټه',
        openProfile: 'دنده وګورئ',
        vacancy: '۱ دنده',
        badgeNew: 'نوی',
        payScale: 'د اندما معاش کچه',
        employer: 'اندما',
        valueCalm: 'په فشار کې آرامي',
        valueCalmBody: 'کله چې ټولنې پر وخت لارښود ته اړتیا لري، روښانه پاتې شئ.',
        valuePlain: 'ساده ژبه',
        valuePlainBody: 'رسمي لارښود په هغو خبرو واړوئ چې کورنۍ یې وکاروي.',
        valueEqual: 'برابره پاملرنه',
        valueEqualBody: 'هر ولایت ته په همدې معیار خدمت وکړئ.',
    },
} as const;

type Filter = 'all' | EmploymentType;

export default function Careers({ ui, openings }: { ui: UiCopy; openings: JobOpeningRecord[] }) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale];
    const t = portalText(locale);
    const [filter, setFilter] = useState<Filter>('all');

    const locations = useMemo(
        () => new Set(openings.map((item) => item.location)).size,
        [openings],
    );

    const values = [
        { title: c.valueCalm, body: c.valueCalmBody, icon: 'shield' as const },
        { title: c.valuePlain, body: c.valuePlainBody, icon: 'message' as const },
        { title: c.valueEqual, body: c.valueEqualBody, icon: 'users' as const },
    ];

    const filters = (
        [
            { id: 'all', label: c.filterAll, count: openings.length },
            {
                id: 'full_time',
                label: t('employmentFullTime'),
                count: openings.filter((item) => item.employment_type === 'full_time').length,
            },
            {
                id: 'contract',
                label: t('employmentContract'),
                count: openings.filter((item) => item.employment_type === 'contract').length,
            },
            {
                id: 'temporary',
                label: t('employmentTemporary'),
                count: openings.filter((item) => item.employment_type === 'temporary').length,
            },
            {
                id: 'internship',
                label: t('employmentInternship'),
                count: openings.filter((item) => item.employment_type === 'internship').length,
            },
            {
                id: 'part_time',
                label: t('employmentPartTime'),
                count: openings.filter((item) => item.employment_type === 'part_time').length,
            },
        ] satisfies Array<{ id: Filter; label: string; count: number }>
    ).filter((item) => item.id === 'all' || item.count > 0);

    const visible = filter === 'all' ? openings : openings.filter((item) => item.employment_type === filter);

    return (
        <PublicLayout ui={ui} current="careers">
            <Head title={`${ui.careers} | ANDMA`} />
            <CareersHero
                eyebrow={c.reachEyebrow}
                title={c.reachTitle}
                intro={c.reachBody}
                primary={{ href: '#open-positions', label: c.browse }}
                secondary={{ href: portalHref('contacts'), label: t('contacts') }}
                stats={[
                    { value: openings.length || '—', label: c.rolesLabel },
                    { value: locations || '—', label: c.locationsLabel },
                ]}
                values={values}
                imageSrc={andmaOfficial.photoMeeting}
                imagePosition="object-[center_32%]"
            />

            <section
                id="open-positions"
                className="relative scroll-mt-[calc(var(--site-header-offset,7.75rem)+0.75rem)] bg-[var(--brand-surface)] py-16 sm:py-24"
            >
                <div className={publicContainer}>
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div className="max-w-2xl">
                            <p className="section-label">{ui.careers}</p>
                            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                                {t('careersOpenRoles')}
                            </h2>
                            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--brand-muted)]">
                                {t('careersHelp')}
                            </p>
                        </div>
                        {openings.length > 0 ? (
                            <p className="text-sm font-semibold text-andma-ink-soft tabular-nums">
                                {visible.length} / {openings.length}
                            </p>
                        ) : null}
                    </div>

                    {openings.length === 0 ? (
                        <p className="mt-10 max-w-2xl rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-7 text-sm leading-relaxed text-[var(--brand-muted)] sm:p-8">
                            {t('careersEmpty')}
                        </p>
                    ) : (
                        <>
                            <div
                                className="mt-10 flex flex-wrap gap-2.5"
                                role="tablist"
                                aria-label={t('careersOpenRoles')}
                            >
                                {filters.map((item) => {
                                    const active = filter === item.id;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            onClick={() => setFilter(item.id)}
                                            className={`andma-front-action focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${
                                                active
                                                    ? 'border-andma-brand bg-andma-brand text-white'
                                                    : 'border-[var(--brand-border)] bg-[var(--brand-surface)] text-andma-ink-soft hover:border-andma-brand/35 hover:text-andma-ink'
                                            }`}
                                        >
                                            {item.label}
                                            <span className={`text-xs tabular-nums ${active ? 'text-white/80' : 'opacity-60'}`}>
                                                {item.count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {visible.length === 0 ? (
                                <p className="mt-10 text-sm text-[var(--brand-muted)]">{c.emptyFilter}</p>
                            ) : (
                                <ul className="mt-10 grid gap-6 sm:gap-7">
                                    {visible.map((opening) => {
                                        const closes = formatShortDate(opening.closes_on, locale);
                                        const posted = formatPostedAgo(opening.created_at, locale);
                                        const typeLabel = employmentTypeLabel(opening.employment_type, locale);
                                        const isNew = isNewOpening(opening.created_at);
                                        return (
                                            <li key={opening.id}>
                                                <Link
                                                    href={careerHref(opening.slug)}
                                                    className="andma-front-action group block rounded-[1.25rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 transition hover:border-andma-brand/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand sm:p-6"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
                                                        <p className="text-sm text-[var(--brand-muted)]">
                                                            {posted ?? c.employer}
                                                        </p>
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="inline-flex items-center gap-1.5 rounded-full border border-andma-brand/15 bg-[var(--brand-surface)] px-3 py-1 text-xs font-semibold text-andma-brand-deep">
                                                                <CareersIcon name="briefcase" className="size-3.5" />
                                                                {typeLabel}
                                                            </span>
                                                            <span className="inline-flex items-center rounded-full border border-[#cfe3f5] bg-[var(--brand-surface)] px-3 py-1 text-xs font-semibold text-[#2f6ea5]">
                                                                {c.vacancy}
                                                            </span>
                                                            {isNew ? (
                                                                <span className="inline-flex items-center rounded-full border border-[#c9e9d6] bg-[var(--brand-surface)] px-3 py-1 text-xs font-semibold text-[#2f7a4f]">
                                                                    {c.badgeNew}
                                                                </span>
                                                            ) : null}
                                                            <span
                                                                className="ms-0.5 grid size-8 place-items-center text-[var(--brand-muted)] transition group-hover:text-andma-brand"
                                                                aria-hidden="true"
                                                            >
                                                                <CareersIcon name="bookmark" className="size-4" />
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-col gap-5 border-t border-[var(--brand-border)] pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                                                        <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-5">
                                                            <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] sm:size-16">
                                                                <AndmaLogo className="size-9 sm:size-10" />
                                                            </span>
                                                            <div className="min-w-0">
                                                                <h3 className="text-base font-bold leading-snug tracking-[-0.02em] text-andma-ink wrap-anywhere group-hover:text-andma-brand sm:text-lg">
                                                                    {opening.title}
                                                                </h3>
                                                                <p className="mt-1.5 text-sm text-andma-ink-soft">
                                                                    {opening.department}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="min-w-0 shrink-0 sm:text-end">
                                                            <p className="text-sm font-bold text-andma-ink">
                                                                {c.payScale}
                                                            </p>
                                                            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--brand-muted)] sm:justify-end">
                                                                <span className="inline-flex items-center gap-1.5">
                                                                    <CareersIcon
                                                                        name="pin"
                                                                        className="size-3.5 shrink-0"
                                                                    />
                                                                    {opening.location}
                                                                </span>
                                                                {closes ? (
                                                                    <span className="inline-flex items-center gap-1.5">
                                                                        <CareersIcon
                                                                            name="clock"
                                                                            className="size-3.5 shrink-0"
                                                                        />
                                                                        {closes}
                                                                    </span>
                                                                ) : null}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </>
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
