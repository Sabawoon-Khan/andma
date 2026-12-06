import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import GetInTouchBand from '../components/GetInTouchBand';
import {
    hazardAfter,
    hazardBefore,
    hazardDuring,
    hazardHref,
    hazardImage,
    hazardSummary,
    hazardTitle,
    type DisasterTypeRecord,
} from '../components/hazard';
import HeroAlertMap from '../components/HeroAlertMap';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { LocaleCode, SharedProps, UiCopy } from '../types/page';

function firstLine(text: string | null) {
    if (!text) return null;
    return text.split(/\n+/)[0]?.trim() || null;
}

function HazardsMapHero({
    t,
    locale,
    count,
}: {
    t: ReturnType<typeof portalText>;
    locale: LocaleCode;
    count: number;
}) {
    return (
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
                        {t('hazardsTitle')}
                    </p>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--brand-muted)]">
                        {t('hazardsIntro')}
                    </p>
                    <p className="mt-5 text-sm text-[var(--brand-muted)]">
                        <span className="font-semibold tabular-nums text-andma-ink">{count}</span>{' '}
                        {t('hazardsBrowseLabel').toLowerCase()}
                        <span className="mx-2 text-[var(--brand-border-strong)]" aria-hidden>
                            ·
                        </span>
                        {t('hazardsPhasesLabel')}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="#hazard-guides"
                            className="focus-ring btn-solid inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                        >
                            {t('hazardsBrowseTitle')}
                            <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                        </a>
                        <Link
                            href={portalHref('warnings')}
                            className="focus-ring btn-ghost inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                        >
                            <PortalIcon name="warning" className="size-4 shrink-0" />
                            {t('warnings')}
                        </Link>
                    </div>
                </div>

                <div className="relative lg:col-span-7 xl:col-span-8">
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="text-sm text-[var(--brand-muted)]">{t('hazardsMapCaption')}</p>
                        <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                            {t('hazardsMapDemo')}
                        </p>
                    </div>

                    <div className="relative h-[20rem] sm:h-[26rem] lg:h-[30rem] xl:h-[32rem]">
                        <HeroAlertMap locale={locale} atmosphere={false} className="!transform-none" />
                    </div>
                </div>
            </div>
        </section>
    );
}

function HazardsBrowser({
    hazards,
    locale,
    t,
}: {
    hazards: DisasterTypeRecord[];
    locale: LocaleCode;
    t: ReturnType<typeof portalText>;
}) {
    const [selectedId, setSelectedId] = useState(hazards[0]?.id ?? null);
    const selected = useMemo(
        () => hazards.find((item) => item.id === selectedId) ?? hazards[0] ?? null,
        [hazards, selectedId],
    );

    if (!selected) {
        return (
            <section id="hazard-guides" className="scroll-mt-28 bg-white py-16">
                <div className={publicContainer}>
                    <p className="text-sm text-[var(--brand-muted)]">{t('hazardsEmpty')}</p>
                </div>
            </section>
        );
    }

    const title = hazardTitle(selected, locale);
    const summary = hazardSummary(selected, locale);
    const phases = [
        { key: 'before', label: t('hazardBefore'), text: firstLine(hazardBefore(selected, locale)) },
        { key: 'during', label: t('hazardDuring'), text: firstLine(hazardDuring(selected, locale)) },
        { key: 'after', label: t('hazardAfter'), text: firstLine(hazardAfter(selected, locale)) },
    ].filter((phase) => phase.text);
    const selectedIndex = Math.max(
        0,
        hazards.findIndex((hazard) => hazard.id === selected.id),
    );

    return (
        <section
            id="hazard-guides"
            className="scroll-mt-28 border-b border-[var(--brand-border)] bg-white py-16 sm:py-20"
        >
            <div className={publicContainer}>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-xl">
                        <p className="section-label">{t('hazardsBrowseLabel')}</p>
                        <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                            {t('hazardsBrowseTitle')}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[var(--brand-muted)]">
                            {t('hazardsBrowseIntro')}
                        </p>
                    </div>

                    <div
                        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-[var(--brand-border)] bg-[var(--brand-cream)] p-1"
                        role="tablist"
                        aria-label={t('hazardsBrowseLabel')}
                    >
                        {hazards.map((hazard) => {
                            const active = hazard.id === selected.id;
                            return (
                                <button
                                    key={hazard.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setSelectedId(hazard.id)}
                                    className={`andma-front-action focus-ring shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                                        active
                                            ? 'bg-[var(--brand-primary)] text-white'
                                            : 'text-[var(--brand-muted)] hover:bg-white hover:text-andma-ink'
                                    }`}
                                >
                                    {hazardTitle(hazard, locale)}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <article key={selected.id} className="andma-enter mt-12">
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                        <div className="relative aspect-[5/4] overflow-hidden bg-[var(--brand-mint)] lg:col-span-5 lg:aspect-[4/5]">
                            <img
                                key={selected.id}
                                src={hazardImage(selected)}
                                alt=""
                                className="absolute inset-0 size-full object-cover"
                                loading="lazy"
                                draggable={false}
                            />
                        </div>

                        <div className="lg:col-span-7">
                            <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--brand-accent)] uppercase">
                                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                                {String(hazards.length).padStart(2, '0')} · {selected.code}
                            </p>
                            <h3 className="mt-4 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                {title}
                            </h3>
                            {summary ? (
                                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--brand-muted)] sm:text-[1.05rem]">
                                    {summary}
                                </p>
                            ) : null}

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href={hazardHref(selected.slug)}
                                    className="andma-front-action focus-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-hover)]"
                                >
                                    {t('hazardsOpenGuide')}
                                    <PortalIcon
                                        name="arrow"
                                        className="size-4 shrink-0 rtl:rotate-180"
                                    />
                                </Link>
                                <Link
                                    href={portalHref('warnings')}
                                    className="focus-ring btn-ghost inline-flex min-h-11 items-center px-5 text-sm"
                                >
                                    {t('warnings')}
                                </Link>
                            </div>
                        </div>
                    </div>

                    {phases.length > 0 ? (
                        <div className="mt-12 border-t border-[var(--brand-border)] pt-10">
                            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                                {t('hazardGuidance')}
                            </p>
                            <ol className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-10">
                                {phases.map((phase, index) => (
                                    <li key={phase.key} className="sm:border-s sm:border-[var(--brand-border)] sm:ps-6">
                                        <p className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--brand-accent)]">
                                            {String(index + 1).padStart(2, '0')}
                                        </p>
                                        <h4 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-andma-ink">
                                            {phase.label}
                                        </h4>
                                        <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                            {phase.text}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ) : null}
                </article>
            </div>
        </section>
    );
}

export default function Hazards({ ui, hazards }: { ui: UiCopy; hazards: DisasterTypeRecord[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <PublicLayout ui={ui} current="hazards">
            <Head title={`${ui.hazards} | ANDMA`} />
            <HazardsMapHero t={t} locale={locale} count={hazards.length} />
            <HazardsBrowser hazards={hazards} locale={locale} t={t} />
            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
