import { Head, Link, usePage } from '@inertiajs/react';

import AndmaLogo from '../components/AndmaLogo';
import {
    careerHref,
    employmentTypeLabel,
    formatPostedAgo,
    formatShortDate,
    isNewOpening,
    type JobOpeningRecord,
} from '../components/career';
import CareersIcon from '../components/CareersIcon';
import GetInTouchBand from '../components/GetInTouchBand';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

const pageCopy = {
    en: {
        employer: 'ANDMA',
        about: 'About ANDMA',
        aboutBody:
            'The Afghanistan National Disaster Management Authority coordinates preparedness, response, and official public information so communities can act with clarity.',
        summary: 'Job summary',
        keyFacts: 'Summary',
        postedOn: 'Posted on',
        vacancy: 'Vacancy',
        vacancyValue: '1',
        experience: 'Department',
        salary: 'Salary',
        salaryValue: 'ANDMA salary scale',
        apply: 'Apply for this job',
        viewAll: 'View all openings',
        contactHr: 'Contact HR',
        badgeNew: 'New',
    },
    dr: {
        employer: 'اندما',
        about: 'دربارهٔ اندما',
        aboutBody:
            'اداره ملی مدیریت حوادث افغانستان آمادگی، پاسخ و اطلاعات رسمی را هماهنگ می‌کند تا جوامع بتوانند با وضوح عمل کنند.',
        summary: 'خلاصهٔ وظیفه',
        keyFacts: 'خلاصه',
        postedOn: 'تاریخ نشر',
        vacancy: 'فرصت',
        vacancyValue: '۱',
        experience: 'بخش',
        salary: 'معاش',
        salaryValue: 'مقیاس معاش اداره',
        apply: 'برای این وظیفه درخواست دهید',
        viewAll: 'همهٔ فرصت‌ها',
        contactHr: 'تماس با منابع بشری',
        badgeNew: 'جدید',
    },
    ps: {
        employer: 'اندما',
        about: 'د اندما په اړه',
        aboutBody:
            'د افغانستان ملي د پېښو مدیریت اداره چمتووالی، غبرګون او رسمي عامه معلومات همغږي کوي ترڅو ټولنې په روښانه توګه عمل وکړي.',
        summary: 'د دندې لنډیز',
        keyFacts: 'لنډیز',
        postedOn: 'خپور شوی',
        vacancy: 'دنده',
        vacancyValue: '۱',
        experience: 'څانګه',
        salary: 'معاش',
        salaryValue: 'د اندما معاش کچه',
        apply: 'د دې دندې لپاره غوښتنلیک ورکړئ',
        viewAll: 'ټولې دندې وګورئ',
        contactHr: 'له بشري سرچینو سره اړیکه',
        badgeNew: 'نوی',
    },
} as const;

function splitBlocks(text: string) {
    return text
        .split(/\n+/)
        .map((block) => block.trim())
        .filter(Boolean);
}

function splitLines(text: string) {
    return splitBlocks(text).flatMap((block) =>
        block
            .split(/(?<=\n)|(?=•)|(?=-\s)|(?=\d+\.\s)/)
            .map((line) => line.replace(/^([•\-]|\d+\.)\s*/, '').trim())
            .filter(Boolean),
    );
}

function FactRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-3 border-b border-[var(--brand-border)] py-3 last:border-b-0">
            <dt className="text-sm text-[#8b93a3]">{label}</dt>
            <dd className="text-sm font-semibold text-andma-ink wrap-anywhere">{value}</dd>
        </div>
    );
}

export default function CareerShow({
    ui,
    opening,
    related,
}: {
    ui: UiCopy;
    opening: JobOpeningRecord;
    related: JobOpeningRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale];
    const t = portalText(locale);
    const closes = formatShortDate(opening.closes_on, locale);
    const posted = formatShortDate(opening.created_at, locale);
    const typeLabel = employmentTypeLabel(opening.employment_type, locale);
    const descriptionBlocks = splitBlocks(opening.description);
    const requirementLines = opening.requirements ? splitLines(opening.requirements) : [];

    const primaryApply =
        opening.application_email != null
            ? { href: `mailto:${opening.application_email}`, external: false as const }
            : opening.application_url != null
              ? { href: opening.application_url, external: true as const }
              : { href: portalHref('contacts'), external: false as const };

    return (
        <PublicLayout ui={ui} current="careers">
            <Head title={`${opening.title} | ANDMA`} />

            <section className="bg-[var(--brand-surface)] pt-[calc(var(--site-header-offset,7.75rem)+1.5rem)] pb-16 sm:pb-20">
                <div className={publicContainer}>
                    <article className="overflow-hidden rounded-[1.35rem] border border-[#e8ecf1] bg-[var(--brand-surface)] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                        <header className="border-b border-[var(--brand-border)] px-5 py-10 text-center sm:px-10 sm:py-12">
                            <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:size-[4.25rem]">
                                <AndmaLogo className="size-10 sm:size-11" />
                            </div>
                            <h1 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(1.55rem,3vw,2.15rem)] font-semibold tracking-[-0.03em] text-andma-ink wrap-anywhere">
                                {opening.title}
                            </h1>
                            <p className="mt-2 text-sm text-[#8b93a3] sm:text-[0.95rem]">
                                {opening.department} · {c.employer}
                            </p>

                            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                                {primaryApply.external ? (
                                    <a
                                        href={primaryApply.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                    >
                                        {c.apply}
                                    </a>
                                ) : (
                                    <a
                                        href={primaryApply.href}
                                        className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                    >
                                        {c.apply}
                                    </a>
                                )}
                                <Link
                                    href={portalHref('careers')}
                                    className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35 hover:text-andma-brand"
                                >
                                    {c.viewAll}
                                </Link>
                                <Link
                                    href={portalHref('contacts')}
                                    className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35 hover:text-andma-brand"
                                >
                                    {c.contactHr}
                                </Link>
                            </div>
                        </header>

                        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.55fr)_minmax(16.5rem,0.85fr)]">
                            <div className="min-w-0 border-b border-[var(--brand-border)] px-5 py-8 sm:px-10 sm:py-10 lg:border-b-0 lg:border-e">
                                <section>
                                    <h2 className="text-lg font-bold tracking-[-0.02em] text-andma-ink">
                                        {c.about}
                                    </h2>
                                    <p className="mt-3 text-[0.95rem] leading-relaxed text-[#667085]">
                                        {c.aboutBody}
                                    </p>
                                </section>

                                <section className="mt-9">
                                    <h2 className="text-lg font-bold tracking-[-0.02em] text-andma-ink">
                                        {c.summary}
                                    </h2>
                                    <div className="mt-3 space-y-4 text-[0.95rem] leading-relaxed text-[#667085]">
                                        {descriptionBlocks.map((block) => (
                                            <p key={block.slice(0, 48)}>{block}</p>
                                        ))}
                                    </div>
                                </section>

                                {requirementLines.length > 0 ? (
                                    <section className="mt-9">
                                        <h2 className="text-lg font-bold tracking-[-0.02em] text-andma-ink">
                                            {t('careersRequirements')}
                                        </h2>
                                        <ul className="mt-4 grid gap-2">
                                            {requirementLines.map((line) => (
                                                <li
                                                    key={line.slice(0, 48)}
                                                    className="flex gap-3 text-[0.95rem] leading-relaxed text-[#667085]"
                                                >
                                                    <span
                                                        className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-andma-brand"
                                                        aria-hidden
                                                    />
                                                    <span>{line}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                ) : null}
                            </div>

                            <aside
                                id="how-to-apply"
                                className="scroll-mt-[calc(var(--site-header-offset,7.75rem)+1rem)] bg-[var(--brand-surface)] px-5 py-8 sm:px-8 sm:py-10 lg:sticky lg:top-[calc(var(--site-header-offset,7.75rem)+1rem)] lg:self-start"
                            >
                                <h2 className="text-base font-bold tracking-[-0.02em] text-andma-ink">
                                    {c.keyFacts}
                                </h2>
                                <dl className="mt-2">
                                    {posted ? <FactRow label={c.postedOn} value={posted} /> : null}
                                    <FactRow label={c.vacancy} value={c.vacancyValue} />
                                    <FactRow label={t('careersType')} value={typeLabel} />
                                    <FactRow label={c.experience} value={opening.department} />
                                    <FactRow label={t('careersLocation')} value={opening.location} />
                                    <FactRow label={c.salary} value={c.salaryValue} />
                                    {closes ? (
                                        <FactRow label={t('careersCloses')} value={closes} />
                                    ) : null}
                                </dl>

                                <div className="mt-6 grid gap-2.5">
                                    {opening.application_email ? (
                                        <a
                                            href={`mailto:${opening.application_email}`}
                                            className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                        >
                                            {c.apply}
                                        </a>
                                    ) : null}
                                    {opening.application_url ? (
                                        <a
                                            href={opening.application_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[#d9dee7] bg-[var(--brand-surface)] px-5 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/35"
                                        >
                                            {t('careersApplyLink')}
                                        </a>
                                    ) : null}
                                    {!opening.application_email && !opening.application_url ? (
                                        <Link
                                            href={portalHref('contacts')}
                                            className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm"
                                        >
                                            {c.apply}
                                        </Link>
                                    ) : null}
                                </div>
                            </aside>
                        </div>
                    </article>

                    {related.length > 0 ? (
                        <section className="mt-10 sm:mt-12">
                            <div className="flex flex-wrap items-end justify-between gap-3">
                                <h2 className="text-xl font-bold tracking-[-0.03em] text-andma-ink sm:text-2xl">
                                    {t('careersRelated')}
                                </h2>
                                <Link
                                    href={portalHref('careers')}
                                    className="andma-front-action public-link inline-flex min-h-10 items-center gap-2 text-sm"
                                >
                                    {c.viewAll}
                                    <CareersIcon name="chevron" className="size-4 rtl:rotate-180" />
                                </Link>
                            </div>

                            <ul className="mt-5 grid gap-3">
                                {related.map((item) => {
                                    const itemPosted = formatPostedAgo(item.created_at, locale);
                                    const itemType = employmentTypeLabel(item.employment_type, locale);
                                    const itemNew = isNewOpening(item.created_at);
                                    return (
                                        <li key={item.id}>
                                            <Link
                                                href={careerHref(item.slug)}
                                                className="andma-front-action group flex flex-col gap-4 rounded-[1.1rem] border border-[#e6e9ef] bg-[var(--brand-surface)] p-4 transition hover:border-andma-brand/25 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5"
                                            >
                                                <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                                                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)]">
                                                        <AndmaLogo className="size-7" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <div className="mb-2 flex flex-wrap items-center gap-1.5">
                                                            <span className="inline-flex items-center rounded-full bg-[#eee9fb] px-2.5 py-0.5 text-[11px] font-semibold text-[#5b4db8]">
                                                                {itemType}
                                                            </span>
                                                            <span className="inline-flex items-center rounded-full bg-[#e7f3ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#2f6ea5]">
                                                                {item.location}
                                                            </span>
                                                            {itemNew ? (
                                                                <span className="inline-flex items-center rounded-full bg-[#e6f7ed] px-2.5 py-0.5 text-[11px] font-semibold text-[#2f7a4f]">
                                                                    {c.badgeNew}
                                                                </span>
                                                            ) : null}
                                                        </div>
                                                        <h3 className="text-[0.98rem] font-bold tracking-[-0.02em] text-andma-ink wrap-anywhere group-hover:text-andma-brand">
                                                            {item.title}
                                                        </h3>
                                                        <p className="mt-1 text-sm text-[#8b93a3]">
                                                            {item.department}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex shrink-0 items-start justify-between gap-4 sm:flex-col sm:items-end sm:text-end">
                                                    <div>
                                                        <p className="text-sm font-semibold text-andma-ink">
                                                            {c.employer}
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
                                                        <CareersIcon name="bookmark" className="size-4" />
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
