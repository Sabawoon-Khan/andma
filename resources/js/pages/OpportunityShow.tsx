import { Head, Link, usePage } from '@inertiajs/react';

import AndmaLogo from '../components/AndmaLogo';
import CareersIcon from '../components/CareersIcon';
import GetInTouchBand from '../components/GetInTouchBand';
import {
    kindLabel,
    kindTone,
    opportunityHref,
    type OpportunityRecord,
} from '../components/opportunity';
import { formatPostedAgo, formatShortDate } from '../components/career';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

const pageCopy = {
    en: {
        publisher: 'ANDMA',
        about: 'About this notice',
        summary: 'Opportunity details',
        keyFacts: 'Summary',
        closes: 'Closing date',
        reference: 'Reference',
        department: 'Department',
        location: 'Location',
        type: 'Type',
        contact: 'Contact',
        document: 'Download document',
        related: 'Related opportunities',
        viewAll: 'View all opportunities',
        askAndma: 'Contact ANDMA',
        respond: 'Respond to this notice',
        postedOn: 'Published on',
    },
    dr: {
        publisher: 'اندما',
        about: 'دربارهٔ این اعلان',
        summary: 'جزئیات فرصت',
        keyFacts: 'خلاصه',
        closes: 'تاریخ پایان',
        reference: 'شمارهٔ مرجع',
        department: 'ریاست',
        location: 'موقعیت',
        type: 'نوع',
        contact: 'تماس',
        document: 'دانلود سند',
        related: 'فرصت‌های مرتبط',
        viewAll: 'همهٔ فرصت‌ها',
        askAndma: 'تماس با اداره',
        respond: 'پاسخ به این اعلان',
        postedOn: 'تاریخ نشر',
    },
    ps: {
        publisher: 'اندما',
        about: 'د دې اعلان په اړه',
        summary: 'د فرصت تفصیل',
        keyFacts: 'لنډیز',
        closes: 'د پای نېټه',
        reference: 'مرجع شمېره',
        department: 'ریاست',
        location: 'ځای',
        type: 'ډول',
        contact: 'اړیکه',
        document: 'سند ډاونلوډ',
        related: 'اړوند فرصتونه',
        viewAll: 'ټول فرصتونه',
        askAndma: 'له اندما سره اړیکه',
        respond: 'دې اعلان ته ځواب ورکړئ',
        postedOn: 'خپور شوی',
    },
} as const;

function splitBlocks(text: string) {
    return text
        .split(/\n+/)
        .map((block) => block.trim())
        .filter(Boolean);
}

function FactRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-3 border-b border-[var(--brand-border)] py-3 last:border-b-0">
            <dt className="text-sm text-[#8b93a3]">{label}</dt>
            <dd className="text-sm font-semibold text-andma-ink wrap-anywhere">{value}</dd>
        </div>
    );
}

export default function OpportunityShow({
    ui,
    opportunity,
    related,
}: {
    ui: UiCopy;
    opportunity: OpportunityRecord;
    related: OpportunityRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale];
    const t = portalText(locale);
    const closes = formatShortDate(opportunity.closes_on, locale);
    const posted = formatShortDate(opportunity.created_at, locale);
    const typeLabel = kindLabel(opportunity.kind, locale);
    const bodyBlocks = splitBlocks(opportunity.body);
    const aboutBlocks = opportunity.summary ? splitBlocks(opportunity.summary) : [];

    const primaryRespond = opportunity.contact_email
        ? {
              href: `mailto:${opportunity.contact_email}`,
              external: false as const,
              label: c.respond,
          }
        : opportunity.document_url
          ? {
                href: opportunity.document_url,
                external: true as const,
                label: c.document,
            }
          : {
                href: portalHref('contacts'),
                external: false as const,
                label: c.askAndma,
            };

    return (
        <PublicLayout ui={ui} current="opportunities">
            <Head title={`${opportunity.title} | ANDMA`} />

            <section className="bg-[var(--brand-surface)] pt-[calc(var(--site-header-offset,7.75rem)+1.5rem)] pb-16 sm:pb-20">
                <div className={publicContainer}>
                    <article className="overflow-hidden rounded-[1.35rem] border border-[#e8ecf1] bg-[var(--brand-surface)] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                        <header className="border-b border-[var(--brand-border)] px-5 py-10 text-center sm:px-10 sm:py-12">
                            <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:size-[4.25rem]">
                                <AndmaLogo className="size-10 sm:size-11" />
                            </div>
                            <h1 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(1.55rem,3vw,2.15rem)] font-semibold tracking-[-0.03em] text-andma-ink wrap-anywhere">
                                {opportunity.title}
                            </h1>
                            <p className="mt-2 text-sm text-[#8b93a3] sm:text-[0.95rem]">
                                {[opportunity.department, c.publisher].filter(Boolean).join(' · ')}
                            </p>

                            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                                {primaryRespond.external ? (
                                    <a
                                        href={primaryRespond.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                    >
                                        {primaryRespond.label}
                                    </a>
                                ) : (
                                    <a
                                        href={primaryRespond.href}
                                        className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                    >
                                        {primaryRespond.label}
                                    </a>
                                )}
                                <Link
                                    href={portalHref('opportunities')}
                                    className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35 hover:text-andma-brand"
                                >
                                    {c.viewAll}
                                </Link>
                                <Link
                                    href={portalHref('contacts')}
                                    className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35 hover:text-andma-brand"
                                >
                                    {c.askAndma}
                                </Link>
                            </div>
                        </header>

                        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.55fr)_minmax(16.5rem,0.85fr)]">
                            <div className="min-w-0 border-b border-[var(--brand-border)] px-5 py-8 sm:px-10 sm:py-10 lg:border-b-0 lg:border-e">
                                {aboutBlocks.length > 0 ? (
                                    <section>
                                        <h2 className="text-lg font-bold tracking-[-0.02em] text-andma-ink">
                                            {c.about}
                                        </h2>
                                        <div className="mt-3 space-y-4 text-[0.95rem] leading-relaxed text-[#667085]">
                                            {aboutBlocks.map((block) => (
                                                <p key={block.slice(0, 48)}>{block}</p>
                                            ))}
                                        </div>
                                    </section>
                                ) : null}

                                <section className={aboutBlocks.length > 0 ? 'mt-9' : undefined}>
                                    <h2 className="text-lg font-bold tracking-[-0.02em] text-andma-ink">
                                        {c.summary}
                                    </h2>
                                    <div className="mt-3 space-y-4 text-[0.95rem] leading-relaxed text-[#667085]">
                                        {bodyBlocks.map((block) => (
                                            <p key={block.slice(0, 48)}>{block}</p>
                                        ))}
                                    </div>
                                </section>

                                {opportunity.document_url ? (
                                    <section className="mt-9">
                                        <a
                                            href={opportunity.document_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35 hover:text-andma-brand"
                                        >
                                            <CareersIcon name="briefcase" className="size-4" />
                                            {c.document}
                                        </a>
                                    </section>
                                ) : null}
                            </div>

                            <aside
                                id="opportunity-details"
                                className="scroll-mt-[calc(var(--site-header-offset,7.75rem)+1rem)] bg-[var(--brand-surface)] px-5 py-8 sm:px-8 sm:py-10 lg:sticky lg:top-[calc(var(--site-header-offset,7.75rem)+1rem)] lg:self-start"
                            >
                                <h2 className="text-base font-bold tracking-[-0.02em] text-andma-ink">
                                    {c.keyFacts}
                                </h2>
                                <dl className="mt-2">
                                    <FactRow label={c.type} value={typeLabel} />
                                    {opportunity.reference_code ? (
                                        <FactRow label={c.reference} value={opportunity.reference_code} />
                                    ) : null}
                                    {opportunity.department ? (
                                        <FactRow label={c.department} value={opportunity.department} />
                                    ) : null}
                                    {opportunity.location ? (
                                        <FactRow label={c.location} value={opportunity.location} />
                                    ) : null}
                                    {posted ? <FactRow label={c.postedOn} value={posted} /> : null}
                                    {closes ? <FactRow label={c.closes} value={closes} /> : null}
                                    {opportunity.contact_email ? (
                                        <FactRow label={c.contact} value={opportunity.contact_email} />
                                    ) : null}
                                </dl>

                                <div className="mt-6 grid gap-2.5">
                                    {opportunity.contact_email ? (
                                        <a
                                            href={`mailto:${opportunity.contact_email}`}
                                            className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                        >
                                            {c.respond}
                                        </a>
                                    ) : null}
                                    {opportunity.document_url ? (
                                        <a
                                            href={opportunity.document_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35"
                                        >
                                            {c.document}
                                        </a>
                                    ) : null}
                                    {!opportunity.contact_email ? (
                                        <Link
                                            href={portalHref('contacts')}
                                            className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                        >
                                            {c.askAndma}
                                        </Link>
                                    ) : (
                                        <Link
                                            href={portalHref('contacts')}
                                            className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35"
                                        >
                                            {c.askAndma}
                                        </Link>
                                    )}
                                </div>
                            </aside>
                        </div>
                    </article>

                    {related.length > 0 ? (
                        <section className="mt-10 sm:mt-12">
                            <div className="flex flex-wrap items-end justify-between gap-3">
                                <h2 className="text-xl font-bold tracking-[-0.03em] text-andma-ink sm:text-2xl">
                                    {c.related}
                                </h2>
                                <Link
                                    href={portalHref('opportunities')}
                                    className="andma-front-action public-link inline-flex min-h-10 items-center gap-2 text-sm"
                                >
                                    {c.viewAll}
                                    <CareersIcon name="chevron" className="size-4 rtl:rotate-180" />
                                </Link>
                            </div>

                            <ul className="mt-5 grid gap-3">
                                {related.map((item) => {
                                    const itemPosted = formatPostedAgo(item.created_at, locale);
                                    const itemTone = kindTone(item.kind);
                                    return (
                                        <li key={item.id}>
                                            <Link
                                                href={opportunityHref(item.slug)}
                                                className="andma-front-action group flex flex-col gap-4 rounded-[1.1rem] border border-[#e6e9ef] bg-[var(--brand-surface)] p-4 transition hover:border-andma-brand/25 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5"
                                            >
                                                <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                                                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)]">
                                                        <AndmaLogo className="size-7" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <div className="mb-2 flex flex-wrap items-center gap-1.5">
                                                            <span
                                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${itemTone.badge}`}
                                                            >
                                                                {kindLabel(item.kind, locale)}
                                                            </span>
                                                            {item.location ? (
                                                                <span className="inline-flex items-center rounded-full bg-[#e7f3ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#2f6ea5]">
                                                                    {item.location}
                                                                </span>
                                                            ) : null}
                                                        </div>
                                                        <h3 className="text-[0.98rem] font-bold tracking-[-0.02em] text-andma-ink wrap-anywhere group-hover:text-andma-brand">
                                                            {item.title}
                                                        </h3>
                                                        {item.department ? (
                                                            <p className="mt-1 text-sm text-[#8b93a3]">
                                                                {item.department}
                                                            </p>
                                                        ) : null}
                                                    </div>
                                                </div>

                                                <div className="flex shrink-0 items-start justify-between gap-4 sm:flex-col sm:items-end sm:text-end">
                                                    <div>
                                                        <p className="text-sm font-semibold text-andma-ink">
                                                            {c.publisher}
                                                        </p>
                                                        {itemPosted ? (
                                                            <p className="mt-1 text-[13px] text-[#8b93a3]">
                                                                {itemPosted}
                                                            </p>
                                                        ) : null}
                                                    </div>
                                                    <span
                                                        className="grid size-8 place-items-center text-[#9aa3b2] transition group-hover:text-andma-brand"
                                                        aria-hidden
                                                    >
                                                        <CareersIcon name="chevron" className="size-4 rtl:rotate-180" />
                                                    </span>
                                                </div>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    ) : null}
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
