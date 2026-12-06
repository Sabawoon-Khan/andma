import { Head, Link, usePage } from '@inertiajs/react';

import GetInTouchBand from '../components/GetInTouchBand';
import {
    hazardAfter,
    hazardBefore,
    hazardBody,
    hazardDuring,
    hazardHref,
    hazardImage,
    hazardSummary,
    hazardTitle,
    publicationSummary,
    publicationTitle,
    type DisasterTypeRecord,
} from '../components/hazard';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

function splitBlocks(text: string) {
    return text
        .split(/\n+/)
        .map((block) => block.trim())
        .filter(Boolean);
}

export default function HazardShow({
    ui,
    hazard,
    related,
}: {
    ui: UiCopy;
    hazard: DisasterTypeRecord;
    related: DisasterTypeRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const title = hazardTitle(hazard, locale);
    const summary = hazardSummary(hazard, locale);
    const body = hazardBody(hazard, locale);
    const before = hazardBefore(hazard, locale);
    const during = hazardDuring(hazard, locale);
    const after = hazardAfter(hazard, locale);
    const publications = hazard.publications ?? [];
    const phases = [
        { key: 'before', label: t('hazardBefore'), text: before },
        { key: 'during', label: t('hazardDuring'), text: during },
        { key: 'after', label: t('hazardAfter'), text: after },
    ].filter((phase) => phase.text);

    return (
        <PublicLayout ui={ui} current="hazards">
            <Head title={`${title} | ANDMA`} />

            <article>
                <section className="border-b border-[var(--brand-border)] bg-white">
                    <div
                        className={`${publicContainer} pt-[calc(var(--site-header-offset,7.75rem)+1.75rem)] pb-12 lg:pb-14`}
                    >
                        <Link
                            href="/hazards"
                            className="andma-front-action focus-ring inline-flex items-center gap-2 text-sm font-semibold text-andma-brand"
                        >
                            <PortalIcon name="arrow" className="size-3.5 rotate-180 rtl:rotate-0" />
                            {t('hazardsBack')}
                        </Link>

                        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                            <div className="max-w-2xl lg:col-span-6 xl:col-span-5">
                                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-[var(--brand-accent)] uppercase">
                                    {hazard.code}
                                    <span className="mx-2 text-[var(--brand-border-strong)]" aria-hidden>
                                        ·
                                    </span>
                                    <span className="text-[var(--brand-muted)]">{t('hazardsPhasesLabel')}</span>
                                </p>
                                <h1 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-andma-ink text-balance">
                                    {title}
                                </h1>
                                {summary ? (
                                    <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--brand-muted)]">
                                        {summary}
                                    </p>
                                ) : null}

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <Link
                                        href={portalHref('warnings')}
                                        className="focus-ring btn-solid inline-flex min-h-11 items-center gap-2 px-5 text-sm"
                                    >
                                        <PortalIcon name="warning" className="size-4 shrink-0" />
                                        {t('warnings')}
                                    </Link>
                                    <Link
                                        href={portalHref('contacts')}
                                        className="focus-ring btn-ghost inline-flex min-h-11 items-center gap-2 px-5 text-sm"
                                    >
                                        <PortalIcon name="phone" className="size-4 shrink-0" />
                                        {t('contacts')}
                                    </Link>
                                </div>
                            </div>

                            <div className="relative aspect-[5/4] overflow-hidden bg-[var(--brand-mint)] lg:col-span-6 lg:aspect-[4/5] xl:col-span-7 xl:aspect-[16/11]">
                                <img
                                    src={hazardImage(hazard)}
                                    alt=""
                                    className="absolute inset-0 size-full object-cover"
                                    draggable={false}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {body ? (
                    <section className="border-b border-[var(--brand-border)] bg-white py-12 sm:py-16">
                        <div className={`${publicContainer} max-w-3xl`}>
                            <p className="section-label">{t('hazardOverview')}</p>
                            <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                {t('hazardOverview')}
                            </h2>
                            <div className="mt-6 space-y-5 text-base leading-relaxed text-[var(--brand-muted)] sm:text-[1.05rem]">
                                {splitBlocks(body).map((block) => (
                                    <p key={block}>{block}</p>
                                ))}
                            </div>
                        </div>
                    </section>
                ) : null}

                {phases.length > 0 ? (
                    <section className="border-b border-[var(--brand-border)] bg-white py-14 sm:py-16">
                        <div className={publicContainer}>
                            <div className="max-w-xl">
                                <p className="section-label">{t('hazardGuidance')}</p>
                                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.4rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                    {t('hazardGuidance')}
                                </h2>
                                <p className="mt-3 text-base leading-relaxed text-[var(--brand-muted)]">
                                    {t('hazardsPhasesLabel')}
                                </p>
                            </div>

                            <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-0">
                                {phases.map((phase, index) => (
                                    <li
                                        key={phase.key}
                                        className="sm:border-s sm:border-[var(--brand-border)] sm:px-6 first:sm:border-s-0 first:sm:ps-0"
                                    >
                                        <p className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--brand-accent)]">
                                            {String(index + 1).padStart(2, '0')}
                                        </p>
                                        <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-andma-ink">
                                            {phase.label}
                                        </h3>
                                        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                                            {splitBlocks(phase.text || '').map((line) => (
                                                <li key={line} className="flex gap-3">
                                                    <span
                                                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]"
                                                        aria-hidden
                                                    />
                                                    <span>{line}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>
                ) : null}

                <section className="border-b border-[var(--brand-border)] bg-white py-14 sm:py-16">
                    <div className={publicContainer}>
                        <div className="max-w-xl">
                            <p className="section-label">{t('hazardPublications')}</p>
                            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.4rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                {t('hazardPublications')}
                            </h2>
                            <p className="mt-3 text-base leading-relaxed text-[var(--brand-muted)]">
                                {t('hazardPublicationsIntro')}
                            </p>
                        </div>

                        {publications.length === 0 ? (
                            <p className="mt-8 text-sm text-[var(--brand-muted)]">
                                {t('hazardPublicationsEmpty')}
                            </p>
                        ) : (
                            <ul className="mt-10 divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
                                {publications.map((item) => {
                                    const pubTitle = publicationTitle(item, locale);
                                    const pubSummary = publicationSummary(item, locale);
                                    return (
                                        <li key={item.id}>
                                            <div className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                                                <div>
                                                    <h3 className="text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                                        {pubTitle}
                                                    </h3>
                                                    {pubSummary ? (
                                                        <p className="mt-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                            {pubSummary}
                                                        </p>
                                                    ) : null}
                                                </div>
                                                {item.document_url ? (
                                                    <a
                                                        href={item.document_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="andma-front-action focus-ring inline-flex items-center gap-1.5 text-sm font-semibold text-andma-brand"
                                                    >
                                                        {t('openPublication')}
                                                        <PortalIcon
                                                            name="arrow"
                                                            className="size-3.5 rtl:rotate-180"
                                                        />
                                                    </a>
                                                ) : null}
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </section>

                {related.length > 0 ? (
                    <section className="border-b border-[var(--brand-border)] bg-white py-14 sm:py-16">
                        <div className={publicContainer}>
                            <div className="flex flex-wrap items-end justify-between gap-3">
                                <div>
                                    <p className="section-label">{t('hazardsRelated')}</p>
                                    <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.4rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                        {t('hazardsRelated')}
                                    </h2>
                                </div>
                                <Link
                                    href="/hazards"
                                    className="andma-front-action focus-ring text-sm font-semibold text-andma-brand"
                                >
                                    {t('hazardsBrowseTitle')}
                                </Link>
                            </div>

                            <ul className="mt-10 divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
                                {related.map((item, index) => (
                                    <li key={item.id}>
                                        <Link
                                            href={hazardHref(item.slug)}
                                            className="andma-front-action focus-ring grid gap-4 py-5 transition hover:bg-[var(--brand-cream)]/60 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center"
                                        >
                                            <span className="relative aspect-[5/4] overflow-hidden bg-[var(--brand-mint)] sm:aspect-square">
                                                <img
                                                    src={hazardImage(item)}
                                                    alt=""
                                                    className="absolute inset-0 size-full object-cover"
                                                    loading="lazy"
                                                    draggable={false}
                                                />
                                            </span>
                                            <span>
                                                <span className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                                                    {String(index + 1).padStart(2, '0')}
                                                    <span className="text-andma-brand">{item.code}</span>
                                                </span>
                                                <span className="mt-1 block text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                                    {hazardTitle(item, locale)}
                                                </span>
                                                {hazardSummary(item, locale) ? (
                                                    <span className="mt-1 line-clamp-2 block text-sm text-[var(--brand-muted)]">
                                                        {hazardSummary(item, locale)}
                                                    </span>
                                                ) : null}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-andma-brand">
                                                {t('hazardsOpenGuide')}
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
            </article>

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
