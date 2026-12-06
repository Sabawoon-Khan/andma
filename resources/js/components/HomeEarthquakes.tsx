import { Link, usePage } from '@inertiajs/react';

import PortalIcon from './PortalIcon';
import { portalHref, portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps } from '../types/page';

const quakes = [
    {
        mag: '5.2',
        place: 'quakePlaceBadakhshan',
        when: 'quakeWhenHours',
        depth: '12 km',
        level: 'moderate' as const,
    },
    {
        mag: '4.1',
        place: 'quakePlaceHinduKush',
        when: 'quakeWhenToday',
        depth: '85 km',
        level: 'light' as const,
    },
    {
        mag: '3.6',
        place: 'quakePlaceHerat',
        when: 'quakeWhenYesterday',
        depth: '18 km',
        level: 'light' as const,
    },
] as const;

const otherHazards = [
    { title: 'hazardFlood', href: 'warnings' as const, icon: 'warning' as const, urgent: true },
    { title: 'hazardLandslide', href: 'risk' as const, icon: 'map' as const, urgent: false },
    { title: 'hazardStorm', href: 'warnings' as const, icon: 'cloud' as const, urgent: false },
    { title: 'hazardDrought', href: 'preparedness' as const, icon: 'sun' as const, urgent: false },
] as const;

export default function HomeEarthquakes() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const [featured, ...rest] = quakes;

    return (
        <section
            aria-labelledby="home-earthquakes"
            className="home-earthquakes scroll-mt-24 border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-16 sm:py-20"
        >
            <div className={publicContainer}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-2xl">
                        <p className="section-label">{t('quakeBadge')}</p>
                        <h2
                            id="home-earthquakes"
                            className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                        >
                            {t('quakeTitle')}
                        </h2>
                        <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--brand-muted)]">
                            {t('quakeIntro')}
                        </p>
                    </div>
                    <Link
                        href={portalHref('risk')}
                        className="andma-front-action focus-ring inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]"
                    >
                        {t('quakeCta')}
                        <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                    </Link>
                </div>

                <p className="mt-5 text-xs font-medium tracking-[0.04em] text-[var(--brand-muted)]">
                    {t('quakePreviewNote')}
                </p>

                <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:gap-6">
                    <article className="home-earthquake-feature relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#2a1f24_0%,#3d2228_42%,#1a2338_100%)] p-6 text-white sm:p-8 lg:col-span-5">
                        <div className="home-earthquake-rings pointer-events-none absolute inset-0" aria-hidden />
                        <div className="relative z-10 flex h-full flex-col">
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/55 uppercase">
                                    {t('quakeListTitle')}
                                </p>
                                <span className="rounded-full bg-[var(--brand-red)]/20 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.1em] text-[#ffb4b4] uppercase">
                                    {t('quakeIntensityModerate')}
                                </span>
                            </div>

                            <div className="mt-8 flex items-end gap-4">
                                <p className="font-display text-[clamp(3.5rem,8vw,4.75rem)] leading-none font-semibold tracking-[-0.06em]">
                                    {featured.mag}
                                </p>
                                <div className="pb-2">
                                    <p className="text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
                                        {t('quakeMag')}
                                    </p>
                                    <p className="mt-1 text-sm text-white/70">{t('quakeFelt')}</p>
                                </div>
                            </div>

                            <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
                                {t(featured.place)}
                            </h3>
                            <p className="mt-2 text-sm text-white/65">
                                {t(featured.when)} · {t('quakeDepth')} {featured.depth}
                            </p>

                            <Link
                                href={portalHref('warnings')}
                                className="andma-front-action focus-ring mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-semibold text-white"
                            >
                                {t('weatherCta')}
                                <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                            </Link>
                        </div>
                    </article>

                    <div className="flex flex-col gap-5 lg:col-span-7">
                        <ul className="overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)]">
                            {rest.map((quake, index) => (
                                <li
                                    key={quake.place}
                                    className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:gap-5 sm:px-6 sm:py-5 ${
                                        index > 0 ? 'border-t border-[var(--brand-border)]' : ''
                                    }`}
                                >
                                    <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-andma-ink tabular-nums sm:text-[1.75rem]">
                                        {quake.mag}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-andma-ink sm:text-base">
                                            {t(quake.place)}
                                        </p>
                                        <p className="mt-1 text-xs text-[var(--brand-muted)] sm:text-sm">
                                            {t(quake.when)} · {t('quakeDepth')} {quake.depth}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-[var(--brand-mint)] px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.08em] text-[var(--brand-primary)] uppercase">
                                        {t('quakeIntensityLight')}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div>
                            <h3 className="text-sm font-semibold tracking-[0.12em] text-andma-ink uppercase">
                                {t('otherHazardsTitle')}
                            </h3>
                            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                                {otherHazards.map(({ title, href, icon, urgent }) => (
                                    <li key={title}>
                                        <Link
                                            href={portalHref(href)}
                                            className="andma-front-action focus-ring group flex h-full flex-col items-start gap-3 rounded-[1.25rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-4 transition hover:border-[var(--brand-primary)]/30 hover:shadow-[var(--brand-shadow)]"
                                        >
                                            <span
                                                className={`inline-flex size-9 items-center justify-center rounded-full ${
                                                    urgent
                                                        ? 'bg-[var(--brand-red-soft)] text-[var(--brand-red)]'
                                                        : 'bg-[var(--brand-mint)] text-[var(--brand-primary)]'
                                                }`}
                                            >
                                                <PortalIcon name={icon} className="size-4" />
                                            </span>
                                            <span className="flex w-full items-center justify-between gap-2">
                                                <span className="text-sm font-semibold text-andma-ink">{t(title)}</span>
                                                <PortalIcon
                                                    name="arrow"
                                                    className="size-3.5 shrink-0 text-[var(--brand-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--brand-primary)] rtl:rotate-180"
                                                />
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
