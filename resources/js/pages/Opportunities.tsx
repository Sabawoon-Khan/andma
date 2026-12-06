import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import GetInTouchBand from '../components/GetInTouchBand';
import OpportunitiesHero from '../components/OpportunitiesHero';
import {
    formatCloseDate,
    kindLabel,
    kindTone,
    opportunityHref,
    type OpportunityKind,
    type OpportunityRecord,
} from '../components/opportunity';
import PortalIcon from '../components/PortalIcon';
import { andmaOfficial } from '../components/portal-media';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

export type { OpportunityRecord };
export { kindLabel, opportunityHref };

const pageCopy = {
    en: {
        all: 'All',
        empty: 'No opportunities are published yet. Check back soon.',
        emptyFilter: 'No opportunities match that filter.',
        closes: 'Closes',
        open: 'View details',
        browse: 'Browse listings',
        listingsLabel: 'Open listings',
        placesLabel: 'Locations',
        reachTitle: 'Clear notices. Fair process.',
        reachBody:
            'ANDMA publishes procurement, partnership, and related opportunities so suppliers and partners can respond with confidence.',
        pillarProc: 'Procurement',
        pillarProcBody: 'Tenders and supply notices with reference codes and closing dates.',
        pillarPartner: 'Partnerships',
        pillarPartnerBody: 'Calls for coordination and joint work across provinces.',
        pillarOther: 'Other notices',
        pillarOtherBody: 'Training support and related opportunities from ANDMA units.',
        sectionTitle: 'Current opportunities',
        sectionHelp: 'Filter by type, then open a listing for full details and contact information.',
    },
    dr: {
        all: 'همه',
        empty: 'هنوز فرصتی منتشر نشده است. به‌زودی دوباره سر بزنید.',
        emptyFilter: 'هیچ فرصتی با این فیلتر هم‌خوان نیست.',
        closes: 'مهلت',
        open: 'مشاهدهٔ جزئیات',
        browse: 'مرور فهرست',
        listingsLabel: 'فهرست‌های باز',
        placesLabel: 'موقعیت‌ها',
        reachTitle: 'اعلان روشن. روند منصفانه.',
        reachBody:
            'اداره فرصت‌های تدارکات، مشارکت و موارد مرتبط را منتشر می‌کند تا تأمین‌کنندگان و شرکا با اطمینان پاسخ دهند.',
        pillarProc: 'تدارکات',
        pillarProcBody: 'مناقصه‌ها و اعلان‌های تأمین با شمارهٔ مرجع و تاریخ پایان.',
        pillarPartner: 'مشارکت‌ها',
        pillarPartnerBody: 'فراخوان هماهنگی و کار مشترک در ولایات.',
        pillarOther: 'سایر اعلان‌ها',
        pillarOtherBody: 'حمایت آموزشی و فرصت‌های مرتبط از واحدهای اداره.',
        sectionTitle: 'فرصت‌های جاری',
        sectionHelp: 'بر اساس نوع فیلتر کنید، سپس فهرست را برای جزئیات و اطلاعات تماس باز کنید.',
    },
    ps: {
        all: 'ټول',
        empty: 'لا فرصتونه نه دي خپاره شوي. ژر بیا وګورئ.',
        emptyFilter: 'هیڅ فرصت د دې فلټر سره سمون نه لري.',
        closes: 'وروستۍ نېټه',
        open: 'تفصیل وګورئ',
        browse: 'لېست وګورئ',
        listingsLabel: 'خلاص لېستونه',
        placesLabel: 'ځایونه',
        reachTitle: 'روښانه اعلانونه. عادلانه پروسه.',
        reachBody:
            'اندما تدارکات، ملګرتیا او اړوند فرصتونه خپروي ترڅو عرضه کوونکي او شریکان په باور سره ځواب ورکړي.',
        pillarProc: 'تدارکات',
        pillarProcBody: 'مناقصې او د عرضې اعلانونه د مرجع شمېرې او د پای نېټې سره.',
        pillarPartner: 'ملګرتیاوې',
        pillarPartnerBody: 'د همغږۍ او ګډ کار غوښتنې په ولایتونو کې.',
        pillarOther: 'نور اعلانونه',
        pillarOtherBody: 'د روزنې ملاتړ او اړوند فرصتونه د اندما واحدونو څخه.',
        sectionTitle: 'اوسني فرصتونه',
        sectionHelp: 'د ډول له مخې فلټر کړئ، بیا د تفصیل او اړیکې لپاره لېست پرانیزئ.',
    },
} as const;

type Filter = 'all' | OpportunityKind;

export default function Opportunities({
    ui,
    opportunities,
}: {
    ui: UiCopy;
    opportunities: OpportunityRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale];
    const t = portalText(locale);
    const [filter, setFilter] = useState<Filter>('all');

    const locations = useMemo(
        () => new Set(opportunities.map((item) => item.location).filter(Boolean)).size,
        [opportunities],
    );

    const filters = (
        [
            { id: 'all', label: c.all, count: opportunities.length },
            {
                id: 'procurement',
                label: kindLabel('procurement', locale),
                count: opportunities.filter((row) => row.kind === 'procurement').length,
            },
            {
                id: 'partnership',
                label: kindLabel('partnership', locale),
                count: opportunities.filter((row) => row.kind === 'partnership').length,
            },
            {
                id: 'other',
                label: kindLabel('other', locale),
                count: opportunities.filter((row) => row.kind === 'other').length,
            },
        ] satisfies Array<{ id: Filter; label: string; count: number }>
    ).filter((item) => item.id === 'all' || item.count > 0);

    const visible =
        filter === 'all' ? opportunities : opportunities.filter((row) => row.kind === filter);

    const pillars = [
        { title: c.pillarProc, body: c.pillarProcBody, icon: 'briefcase' as const },
        { title: c.pillarPartner, body: c.pillarPartnerBody, icon: 'users' as const },
        { title: c.pillarOther, body: c.pillarOtherBody, icon: 'message' as const },
    ];

    return (
        <PublicLayout ui={ui} current="opportunities">
            <Head title={`${ui.opportunities} | ANDMA`} />
            <OpportunitiesHero
                eyebrow={ui.opportunities}
                title={c.reachTitle}
                intro={c.reachBody}
                primary={{ href: '#opportunity-listings', label: c.browse }}
                secondary={{ href: portalHref('contacts'), label: t('contacts') }}
                stats={[
                    { value: opportunities.length || '—', label: c.listingsLabel },
                    { value: locations || '—', label: c.placesLabel },
                ]}
                values={pillars}
                imageSrc={andmaOfficial.photoHq}
                secondaryImageSrc={andmaOfficial.photoMeeting}
                tertiaryImageSrc={andmaOfficial.heroAndmaBuilding}
            />

            <section
                id="opportunity-listings"
                className="relative scroll-mt-[calc(var(--site-header-offset,7.75rem)+0.75rem)] py-14 sm:py-20"
            >
                <div className={publicContainer}>
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div className="max-w-xl">
                            <p className="section-label">{ui.opportunities}</p>
                            <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                                {c.sectionTitle}
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-[0.9375rem]">
                                {c.sectionHelp}
                            </p>
                        </div>
                        {opportunities.length > 0 ? (
                            <p className="text-sm font-semibold text-andma-ink-soft tabular-nums">
                                {visible.length} / {opportunities.length}
                            </p>
                        ) : null}
                    </div>

                    {opportunities.length === 0 ? (
                        <p className="public-panel mt-10 max-w-2xl p-6 text-sm leading-relaxed text-[var(--brand-muted)] sm:p-8">
                            {c.empty}
                        </p>
                    ) : (
                        <>
                            <div
                                className="mt-6 flex flex-wrap gap-2"
                                role="tablist"
                                aria-label={c.browse}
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
                                                    : 'border-[var(--brand-border)] bg-[var(--brand-surface)] text-andma-ink hover:-translate-y-0.5 hover:border-andma-brand/30'
                                            }`}
                                        >
                                            {item.label}
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                                                    active
                                                        ? 'bg-white/20 text-white'
                                                        : 'bg-[var(--brand-cream)] text-andma-ink-soft'
                                                }`}
                                            >
                                                {item.count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {visible.length === 0 ? (
                                <p className="mt-10 text-sm text-[var(--brand-muted)]">{c.emptyFilter}</p>
                            ) : (
                                <ul className="mt-8 grid gap-4">
                                    {visible.map((item, index) => {
                                        const closes = formatCloseDate(item.closes_on, locale);
                                        const tone = kindTone(item.kind);
                                        return (
                                            <li
                                                key={item.id}
                                                className="andma-enter"
                                                style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
                                            >
                                                <Link
                                                    href={opportunityHref(item.slug)}
                                                    className="andma-front-action group grid gap-5 rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 shadow-[var(--brand-shadow)] transition hover:-translate-y-0.5 hover:border-andma-brand/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8 sm:p-7"
                                                >
                                                    <div className="min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span
                                                                className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${tone.badge}`}
                                                            >
                                                                {kindLabel(item.kind, locale)}
                                                            </span>
                                                            {item.reference_code && (
                                                                <span className="rounded-full border border-[var(--brand-border)] bg-[var(--brand-cream)] px-3 py-1 text-xs font-semibold text-andma-ink-soft">
                                                                    {item.reference_code}
                                                                </span>
                                                            )}
                                                            {item.location && (
                                                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-andma-ink-soft">
                                                                    <PortalIcon name="pin" className="size-3.5" />
                                                                    {item.location}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink wrap-anywhere group-hover:text-andma-brand-deep sm:text-2xl">
                                                            {item.title}
                                                        </h3>
                                                        {item.summary && (
                                                            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--brand-muted)]">
                                                                {item.summary}
                                                            </p>
                                                        )}
                                                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-andma-ink-soft">
                                                            {item.department && <span>{item.department}</span>}
                                                            {closes && (
                                                                <span>
                                                                    {c.closes}: {closes}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-andma-brand/20 bg-[var(--brand-cream)] px-5 text-sm font-semibold text-andma-brand transition group-hover:border-andma-brand group-hover:bg-andma-brand group-hover:text-white">
                                                        {c.open}
                                                        <PortalIcon
                                                            name="arrow"
                                                            className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                                                        />
                                                    </span>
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
