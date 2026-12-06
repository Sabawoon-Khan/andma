import { Head, Link, usePage } from '@inertiajs/react';

import GetInTouchBand from '../components/GetInTouchBand';
import PortalIcon from '../components/PortalIcon';
import WarningsSvgMap from '../components/WarningsSvgMap';
import {
    formatWarningDate,
    formatWarningPeriod,
    isDemoWarning,
    warningDisplayBlocks,
    warningDisplayTitle,
    warningHref,
    warningSeverityLabels,
    warningSeverityTone,
    warningStatusLabels,
    warningTypeLabels,
    type WarningRecord,
} from '../components/warning';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

export default function WarningShow({
    ui,
    warning,
    related,
}: {
    ui: UiCopy;
    warning: WarningRecord;
    related: WarningRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const title = warningDisplayTitle(warning.title);
    const blocks = warningDisplayBlocks(warning.details);
    const period = formatWarningPeriod(warning.starts_on, warning.ends_on, locale);
    const issued = formatWarningDate(warning.starts_on, locale);
    const demo = isDemoWarning(warning);

    const facts = [
        { label: t('warningsFieldType'), value: warningTypeLabels[warning.warning_type] },
        { label: t('warningsFieldSeverity'), value: warningSeverityLabels[warning.severity] },
        { label: t('warningsFieldStatus'), value: warningStatusLabels[warning.status] },
        { label: t('warningsFieldPeriod'), value: period },
        { label: t('warningsFieldLocation'), value: warning.location },
        ...(issued ? [{ label: t('warningsFieldIssued'), value: issued }] : []),
    ];

    return (
        <PublicLayout ui={ui} current="warnings">
            <Head title={`${title} | ANDMA`} />

            <article>
                <section className="border-b border-[var(--brand-border)] bg-white">
                    <div
                        className={`${publicContainer} pt-[calc(var(--site-header-offset,7.75rem)+1.75rem)] pb-12 lg:pb-14`}
                    >
                        <Link
                            href={portalHref('warnings')}
                            className="andma-front-action focus-ring inline-flex items-center gap-2 text-sm font-semibold text-andma-brand"
                        >
                            <PortalIcon name="arrow" className="size-3.5 rotate-180 rtl:rotate-0" />
                            {t('warningsBack')}
                        </Link>

                        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                            <div className="max-w-2xl lg:col-span-6 xl:col-span-5">
                                <p
                                    className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase"
                                    style={{ color: warningSeverityTone[warning.severity] }}
                                >
                                    {warningSeverityLabels[warning.severity]}
                                    <span className="mx-2 text-[var(--brand-border-strong)]" aria-hidden>
                                        ·
                                    </span>
                                    <span className="text-andma-brand">
                                        {warningTypeLabels[warning.warning_type]}
                                    </span>
                                    <span className="mx-2 text-[var(--brand-border-strong)]" aria-hidden>
                                        ·
                                    </span>
                                    <span className="text-[var(--brand-muted)]">
                                        {warningStatusLabels[warning.status]}
                                    </span>
                                </p>

                                <h1 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-andma-ink text-balance">
                                    {title}
                                </h1>

                                <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)]">
                                    {warning.location}
                                    <span className="mx-2 text-[var(--brand-border-strong)]" aria-hidden>
                                        ·
                                    </span>
                                    {period}
                                </p>

                                {demo ? (
                                    <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                                        {t('hazardsMapDemo')}
                                    </p>
                                ) : null}

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <Link
                                        href={portalHref('contacts')}
                                        className="focus-ring btn-danger inline-flex min-h-11 items-center gap-2 px-5 text-sm"
                                    >
                                        <PortalIcon name="phone" className="size-4 shrink-0" />
                                        {t('contacts')}
                                    </Link>
                                    <Link
                                        href={portalHref('preparedness')}
                                        className="focus-ring btn-ghost inline-flex min-h-11 items-center px-5 text-sm"
                                    >
                                        {t('prepareNow')}
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-6 xl:col-span-7">
                                <div className="relative h-[18rem] sm:h-[22rem] lg:h-[26rem]">
                                    <WarningsSvgMap
                                        warnings={[warning]}
                                        selectedId={warning.id}
                                        ariaLabel={t('warningsMapHint')}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-b border-[var(--brand-border)] bg-white py-12 sm:py-14">
                    <div className={publicContainer}>
                        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {facts.map((fact) => (
                                <div key={fact.label} className="sm:border-s sm:border-[var(--brand-border)] sm:ps-6 first:sm:border-s-0 first:sm:ps-0">
                                    <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                        {fact.label}
                                    </dt>
                                    <dd className="mt-2 text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                        {fact.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section className="border-b border-[var(--brand-border)] bg-white py-12 sm:py-16">
                    <div className={`${publicContainer} max-w-3xl`}>
                        <p className="section-label">{t('warningsFieldDetails')}</p>
                        <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                            {t('warningsGuidance')}
                        </h2>
                        <div className="mt-6 space-y-5 text-base leading-relaxed text-[var(--brand-muted)] sm:text-[1.05rem]">
                            {blocks.map((block) => (
                                <p key={block}>{block}</p>
                            ))}
                        </div>
                    </div>
                </section>
            </article>

            {related.length > 0 ? (
                <section className="border-b border-[var(--brand-border)] bg-white py-12 sm:py-14">
                    <div className={publicContainer}>
                        <div className="flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <p className="section-label">{t('warningsRelated')}</p>
                                <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                    {t('warningsRelated')}
                                </h2>
                            </div>
                            <Link
                                href={portalHref('warnings')}
                                className="andma-front-action focus-ring text-sm font-semibold text-andma-brand"
                            >
                                {t('warnings')}
                            </Link>
                        </div>

                        <ul className="mt-8 divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
                            {related.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        href={warningHref(item.slug)}
                                        className="andma-front-action focus-ring grid gap-1 py-5 transition hover:bg-[var(--brand-cream)]/60 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                                    >
                                        <span>
                                            <span className="flex flex-wrap items-center gap-x-2 text-[0.68rem] font-semibold tracking-[0.12em] uppercase">
                                                <span
                                                    style={{
                                                        color: warningSeverityTone[item.severity],
                                                    }}
                                                >
                                                    {warningSeverityLabels[item.severity]}
                                                </span>
                                                <span className="text-andma-brand">
                                                    {warningTypeLabels[item.warning_type]}
                                                </span>
                                            </span>
                                            <span className="mt-1 block text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                                {warningDisplayTitle(item.title)}
                                            </span>
                                            <span className="mt-1 block text-sm text-[var(--brand-muted)]">
                                                {item.location}
                                            </span>
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-andma-brand">
                                            {t('warningsReadMore')}
                                            <PortalIcon
                                                name="arrow"
                                                className="size-3.5 rtl:rotate-180"
                                            />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            ) : null}

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
