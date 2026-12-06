import { Link, usePage } from '@inertiajs/react';
import { useEffect, useId, useState } from 'react';

import AfghanistanHazardMap from './AfghanistanHazardMap';
import LibraryLink from './LibraryLink';
import PortalIcon from './PortalIcon';
import source from './andma-source-content.json';
import { andmaOfficial } from './portal-media';
import { portalHref, portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps } from '../types/page';

type SlideKind = 'photo' | 'map';

type HomeSlide = {
    id: string;
    kind: SlideKind;
    tab: 'heroTabAuthority' | 'heroTabEmergency' | 'heroTabMine' | 'heroTabRecovery' | 'heroTabHazards';
    title: 'authorityHeroTitle' | 'responseHeroTitle' | 'mineHeroTitle' | 'recoveryHeroTitle' | 'hazardsHeroTitle';
    body: 'authorityHeroBody' | 'responseHeroBody' | 'mineHeroBody' | 'recoveryHeroBody' | 'hazardsHeroBody';
    accent: 'blue' | 'red';
    src?: string;
    thumb?: string;
    position?: string;
    work?: 'response' | 'mineAction' | 'recovery';
    primaryPortal?: 'warnings' | 'preparedness' | 'risk' | 'about';
};

const slides: HomeSlide[] = [
    {
        id: 'authority',
        kind: 'photo',
        tab: 'heroTabAuthority',
        title: 'authorityHeroTitle',
        body: 'authorityHeroBody',
        accent: 'blue',
        src: andmaOfficial.heroAndmaBuilding,
        position: 'object-[center_40%]',
        primaryPortal: 'about',
    },
    {
        id: 'emergency',
        kind: 'photo',
        tab: 'heroTabEmergency',
        title: 'responseHeroTitle',
        body: 'responseHeroBody',
        accent: 'red',
        src: andmaOfficial.heroEocOps,
        position: 'object-[center_42%]',
        work: 'response',
        primaryPortal: 'warnings',
    },
    {
        id: 'mine',
        kind: 'photo',
        tab: 'heroTabMine',
        title: 'mineHeroTitle',
        body: 'mineHeroBody',
        accent: 'red',
        src: andmaOfficial.heroMineField,
        position: 'object-[center_48%]',
        work: 'mineAction',
    },
    {
        id: 'recovery',
        kind: 'photo',
        tab: 'heroTabRecovery',
        title: 'recoveryHeroTitle',
        body: 'recoveryHeroBody',
        accent: 'blue',
        src: andmaOfficial.photoField,
        position: 'object-[center_40%]',
        work: 'recovery',
        primaryPortal: 'preparedness',
    },
    {
        id: 'hazards',
        kind: 'map',
        tab: 'heroTabHazards',
        title: 'hazardsHeroTitle',
        body: 'hazardsHeroBody',
        accent: 'blue',
        thumb: andmaOfficial.bannerPortal,
        primaryPortal: 'risk',
    },
];

const INTERVAL_MS = 8000;

export default function HomeHero() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const labelId = useId();
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [tick, setTick] = useState(0);
    const slide = slides[active];
    const others = slides.map((item, index) => ({ item, index })).filter(({ index }) => index !== active);

    useEffect(() => {
        if (paused) return;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        const id = window.setInterval(() => {
            setActive((current) => (current + 1) % slides.length);
            setTick((value) => value + 1);
        }, INTERVAL_MS);

        return () => window.clearInterval(id);
    }, [paused, active]);

    const goTo = (index: number) => {
        setActive(((index % slides.length) + slides.length) % slides.length);
        setTick((value) => value + 1);
    };

    const workHref = slide.work ? source[locale].work[slide.work] : null;
    const primaryHref = slide.primaryPortal ? portalHref(slide.primaryPortal) : workHref;
    const primaryLabel =
        slide.work ? t('learnMore') : slide.primaryPortal === 'risk' ? t('viewHazards') : t('learnMore');

    return (
        <section
            aria-labelledby={labelId}
            className="home-bento relative scroll-mt-24 overflow-hidden bg-[var(--brand-cream)] py-16 sm:py-20 lg:py-24"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setPaused(false);
                }
            }}
        >
            <div className="home-bento-wash pointer-events-none absolute inset-0" aria-hidden />

            <div className={`${publicContainer} relative`}>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
                    <div className="max-w-2xl">
                        <p className="section-label">{t('homeChaptersLabel')}</p>
                        <h2
                            id={labelId}
                            className="mt-2.5 font-display text-[clamp(1.9rem,3.5vw,2.75rem)] font-semibold tracking-[-0.035em] text-andma-ink"
                        >
                            {t('homeChaptersTitle')}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <p className="hidden font-display text-sm font-semibold tracking-[0.08em] text-[var(--brand-accent)] tabular-nums sm:block">
                            {String(active + 1).padStart(2, '0')}
                            <span className="mx-1 text-[var(--brand-border-strong)]">/</span>
                            {String(slides.length).padStart(2, '0')}
                        </p>
                        <button
                            type="button"
                            className="focus-ring home-bento-nav inline-grid size-11 place-items-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-andma-ink transition hover:-translate-y-0.5 hover:border-[var(--brand-border-strong)] hover:shadow-[var(--brand-shadow)]"
                            aria-label={t('homeChaptersPrev')}
                            onClick={() => goTo(active - 1)}
                        >
                            <PortalIcon name="arrow" className="size-4 rotate-180 rtl:rotate-0" />
                        </button>
                        <button
                            type="button"
                            className="focus-ring home-bento-nav inline-grid size-11 place-items-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-andma-ink transition hover:-translate-y-0.5 hover:border-[var(--brand-border-strong)] hover:shadow-[var(--brand-shadow)]"
                            aria-label={t('homeChaptersNext')}
                            onClick={() => goTo(active + 1)}
                        >
                            <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                        </button>
                    </div>
                </div>

                <div className="grid items-stretch gap-4 lg:grid-cols-[1.5fr_0.95fr] lg:gap-5">
                    <article
                        key={`feature-${slide.id}-${tick}`}
                        className={`home-bento-feature group relative min-h-[24rem] overflow-hidden rounded-[1.85rem] sm:min-h-[28rem] lg:min-h-full ${
                            slide.accent === 'red' ? 'home-bento-feature-urgent' : ''
                        }`}
                    >
                        {slide.kind === 'map' ? (
                            <div className="absolute inset-0" aria-hidden>
                                <div className="afg-map-backdrop absolute inset-0" />
                                <AfghanistanHazardMap active />
                            </div>
                        ) : (
                            <img
                                src={slide.src}
                                alt=""
                                width="1400"
                                height="1000"
                                className={`home-bento-feature-img absolute inset-0 h-full w-full object-cover ${slide.position}`}
                                draggable={false}
                            />
                        )}

                        <div className="home-bento-feature-veil pointer-events-none absolute inset-0" aria-hidden />

                        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 sm:p-6">
                            <span
                                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.14em] uppercase backdrop-blur-md ${
                                    slide.accent === 'red'
                                        ? 'border-white/20 bg-[var(--brand-red)]/90 text-white'
                                        : 'border-white/25 bg-white/15 text-white'
                                }`}
                            >
                                {t(slide.tab)}
                            </span>
                            <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-white/25 tabular-nums sm:text-4xl">
                                {String(active + 1).padStart(2, '0')}
                            </span>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 lg:p-8">
                            <div className="home-bento-feature-copy max-w-xl rounded-[1.25rem] border border-white/15 bg-black/25 p-5 backdrop-blur-xl sm:p-6">
                                <h3 className="font-display text-[clamp(1.45rem,2.8vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-balance text-white">
                                    {t(slide.title)}
                                </h3>

                                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/85 sm:text-[0.95rem]">
                                    {t(slide.body)}
                                </p>

                                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                                    {primaryHref ? (
                                        workHref && slide.work ? (
                                            <LibraryLink
                                                href={workHref}
                                                className={`focus-ring min-h-11 px-5 py-2.5 text-sm shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)] ${
                                                    slide.accent === 'red' ? 'btn-danger' : 'btn-hero-primary'
                                                }`}
                                            >
                                                {primaryLabel}
                                            </LibraryLink>
                                        ) : (
                                            <Link
                                                href={primaryHref}
                                                className="focus-ring btn-hero-primary min-h-11 px-5 py-2.5 text-sm shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)]"
                                            >
                                                {primaryLabel}
                                            </Link>
                                        )
                                    ) : null}
                                    <Link
                                        href={portalHref('contacts')}
                                        className="focus-ring btn-hero-ghost group min-h-11 gap-2 px-5 py-2.5 text-sm"
                                    >
                                        {t('contacts')}
                                        <PortalIcon
                                            name="arrow"
                                            className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                        />
                                    </Link>
                                </div>

                                <div
                                    className="mt-5 h-[3px] overflow-hidden rounded-full bg-white/20"
                                    aria-hidden
                                >
                                    {!paused ? (
                                        <span
                                            key={tick}
                                            className={`home-bento-progress-fill block h-full origin-left rtl:origin-right ${
                                                slide.accent === 'red' ? 'bg-[var(--brand-red)]' : 'bg-white'
                                            }`}
                                            style={{ animationDuration: `${INTERVAL_MS}ms` }}
                                        />
                                    ) : (
                                        <span
                                            className={`block h-full w-2/5 ${
                                                slide.accent === 'red' ? 'bg-[var(--brand-red)]' : 'bg-white'
                                            }`}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </article>

                    <div
                        className="grid grid-cols-2 content-stretch gap-3 sm:gap-4 lg:grid-cols-2 lg:grid-rows-2"
                        role="tablist"
                        aria-label={t('homeChaptersNav')}
                    >
                        {others.map(({ item, index }, order) => (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={false}
                                aria-label={t(item.tab)}
                                className={`home-bento-tile focus-ring group relative overflow-hidden rounded-[1.4rem] text-start ${
                                    order >= 2 ? 'hidden sm:block' : ''
                                }`}
                                style={{ animationDelay: `${80 + order * 70}ms` }}
                                onClick={() => goTo(index)}
                            >
                                {item.kind === 'map' ? (
                                    <img
                                        src={item.thumb}
                                        alt=""
                                        width="640"
                                        height="480"
                                        className="absolute inset-0 h-full w-full object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                                        draggable={false}
                                    />
                                ) : (
                                    <img
                                        src={item.src}
                                        alt=""
                                        width="640"
                                        height="480"
                                        className={`absolute inset-0 h-full w-full object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] ${item.position}`}
                                        draggable={false}
                                    />
                                )}

                                <div className="home-bento-tile-veil absolute inset-0" aria-hidden />

                                <div className="absolute inset-x-0 top-0 z-10 flex justify-between p-3.5">
                                    <span
                                        className={`inline-flex rounded-full px-2 py-1 font-display text-[0.65rem] font-semibold tracking-[0.1em] tabular-nums backdrop-blur-md ${
                                            item.accent === 'red'
                                                ? 'bg-[var(--brand-red)] text-white'
                                                : 'bg-[color-mix(in_srgb,var(--brand-surface)_90%,transparent)] text-[var(--brand-primary)]'
                                        }`}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="grid size-7 place-items-center rounded-full border border-white/25 bg-white/10 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                                        <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                    </span>
                                </div>

                                <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-4">
                                    <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-white/70 uppercase">
                                        {t(item.tab)}
                                    </p>
                                    <p className="mt-1 line-clamp-2 text-[0.8125rem] font-semibold leading-snug tracking-[-0.015em] text-white sm:text-[0.875rem]">
                                        {t(item.title)}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-5 flex gap-2 overflow-x-auto pb-1 sm:hidden" role="tablist" aria-label={t('homeChaptersNav')}>
                    {slides.map((item, index) => {
                        const isActive = index === active;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={`focus-ring shrink-0 rounded-full px-3.5 py-2 text-[0.75rem] font-semibold transition ${
                                    isActive
                                        ? item.accent === 'red'
                                            ? 'bg-[var(--brand-red)] text-white'
                                            : 'bg-[var(--brand-primary)] text-white'
                                        : 'border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-muted)]'
                                }`}
                                onClick={() => goTo(index)}
                            >
                                {String(index + 1).padStart(2, '0')} · {t(item.tab)}
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
