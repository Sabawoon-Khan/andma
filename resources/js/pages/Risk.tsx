import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import GetInTouchBand from '../components/GetInTouchBand';
import {
    hazardHref,
    hazardImage,
    hazardSummary,
    hazardTitle,
    type DisasterTypeRecord,
} from '../components/hazard';
import PortalIcon from '../components/PortalIcon';
import RiskSvgMap, { riskLayerOptions, type RiskLayerFilter } from '../components/RiskSvgMap';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type PortalT = ReturnType<typeof portalText>;

export default function Risk({
    ui,
    disaster_types = [],
}: {
    ui: UiCopy;
    disaster_types?: DisasterTypeRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const [layer, setLayer] = useState<RiskLayerFilter>('all');
    const layers = useMemo(() => riskLayerOptions(), []);

    return (
        <PublicLayout ui={ui} current="risk">
            <Head title={`${t('risk')} | ANDMA`} />

            <section className="relative overflow-hidden border-b border-[var(--brand-border)] bg-white">
                <div
                    className={`${publicContainer} relative grid items-center gap-10 pt-[calc(var(--site-header-offset,7.75rem)+2rem)] pb-12 lg:grid-cols-12 lg:gap-8 lg:pb-16 xl:gap-12`}
                >
                    <div className="max-w-xl lg:col-span-5 xl:col-span-4">
                        <p className="section-label">{t('cycleLine')}</p>
                        <h1 className="mt-4 font-display text-[clamp(2.75rem,6vw,4.25rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-andma-ink">
                            ANDMA
                        </h1>
                        <p className="mt-3 font-display text-[clamp(1.35rem,2.6vw,1.85rem)] font-medium leading-snug tracking-[-0.03em] text-andma-ink/80">
                            {t('risk')}
                        </p>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--brand-muted)]">
                            {t('riskDescription')}
                        </p>
                        <p className="mt-5 text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                            {t('hazardsMapDemo')}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={portalHref('warnings')}
                                className="focus-ring btn-solid inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                            >
                                <PortalIcon name="warning" className="size-4 shrink-0" />
                                {t('warnings')}
                            </Link>
                            <Link
                                href={portalHref('hazards')}
                                className="focus-ring btn-ghost inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                            >
                                {t('hazardsBrowseTitle')}
                            </Link>
                        </div>
                    </div>

                    <div className="relative lg:col-span-7 xl:col-span-8">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                {t('riskLayersLabel')}
                            </p>
                            <div
                                className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-[var(--brand-border)] bg-[var(--brand-cream)] p-1"
                                role="tablist"
                                aria-label={t('riskLayersLabel')}
                            >
                                {layers.map((item) => {
                                    const active = layer === item.key;
                                    return (
                                        <button
                                            key={item.key}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            onClick={() => setLayer(item.key)}
                                            className={`andma-front-action focus-ring shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                                                active
                                                    ? 'bg-[var(--brand-primary)] text-white'
                                                    : 'text-[var(--brand-muted)] hover:text-andma-ink'
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="relative h-[20rem] sm:h-[26rem] lg:h-[30rem] xl:h-[32rem]">
                            <RiskSvgMap
                                active={layer}
                                ariaLabel={t('mapTitle')}
                            />
                        </div>
                        <p className="mt-3 text-sm text-[var(--brand-muted)]">{t('riskMapCaption')}</p>
                    </div>
                </div>
            </section>

            <section className="border-b border-[var(--brand-border)] bg-white py-14 sm:py-16">
                <div className={publicContainer}>
                    <div className="max-w-2xl">
                        <p className="section-label">{t('riskUnavailableTitle')}</p>
                        <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.4rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                            {t('riskUnavailableTitle')}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)]">
                            {t('riskUnavailableBody')}
                        </p>
                    </div>

                    <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-10">
                        {[
                            {
                                title: t('warnings'),
                                body: t('warningsPageIntro'),
                                href: portalHref('warnings'),
                                label: t('warnings'),
                            },
                            {
                                title: t('hazardsBrowseTitle'),
                                body: t('hazardsIntro'),
                                href: portalHref('hazards'),
                                label: t('hazardsBrowseTitle'),
                            },
                            {
                                title: t('contacts'),
                                body: t('helpIntro'),
                                href: portalHref('contacts'),
                                label: t('contacts'),
                            },
                        ].map((item, index) => (
                            <div
                                key={item.href}
                                className="sm:border-s sm:border-[var(--brand-border)] sm:ps-6 first:sm:border-s-0 first:sm:ps-0"
                            >
                                <p className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--brand-accent)]">
                                    {String(index + 1).padStart(2, '0')}
                                </p>
                                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-andma-ink">
                                    {item.title}
                                </h3>
                                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                                    {item.body}
                                </p>
                                <Link
                                    href={item.href}
                                    className="andma-front-action focus-ring mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-andma-brand"
                                >
                                    {item.label}
                                    <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <RiskGuides hazards={disaster_types} t={t} locale={locale} />

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}

function RiskGuides({
    hazards,
    t,
    locale,
}: {
    hazards: DisasterTypeRecord[];
    t: PortalT;
    locale: SharedProps['locale'];
}) {
    if (hazards.length === 0) return null;

    return (
        <section className="border-b border-[var(--brand-border)] bg-white py-14 sm:py-16">
            <div className={publicContainer}>
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-xl">
                        <p className="section-label">{t('riskGuidesTitle')}</p>
                        <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.4rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                            {t('riskGuidesTitle')}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[var(--brand-muted)]">
                            {t('riskGuidesIntro')}
                        </p>
                    </div>
                    <Link
                        href={portalHref('hazards')}
                        className="focus-ring btn-ghost inline-flex min-h-11 items-center gap-2 px-5 text-sm"
                    >
                        {t('hazardsBrowseTitle')}
                        <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                    </Link>
                </div>

                <ul className="mt-10 divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
                    {hazards.slice(0, 6).map((hazard, index) => (
                        <li key={hazard.id}>
                            <Link
                                href={hazardHref(hazard.slug)}
                                className="andma-front-action focus-ring grid gap-4 py-5 transition hover:bg-[var(--brand-cream)]/60 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center"
                            >
                                <span className="relative aspect-[5/4] overflow-hidden bg-[var(--brand-mint)] sm:aspect-square">
                                    <img
                                        src={hazardImage(hazard)}
                                        alt=""
                                        className="absolute inset-0 size-full object-cover"
                                        loading="lazy"
                                        draggable={false}
                                    />
                                </span>
                                <span>
                                    <span className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                                        {String(index + 1).padStart(2, '0')}
                                        <span className="text-andma-brand">{hazard.code}</span>
                                    </span>
                                    <span className="mt-1 block text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                        {hazardTitle(hazard, locale)}
                                    </span>
                                    {hazardSummary(hazard, locale) ? (
                                        <span className="mt-1 line-clamp-2 block text-sm text-[var(--brand-muted)]">
                                            {hazardSummary(hazard, locale)}
                                        </span>
                                    ) : null}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-andma-brand">
                                    {t('hazardsOpenGuide')}
                                    <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
