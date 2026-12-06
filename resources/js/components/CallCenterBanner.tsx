import { Link, usePage } from '@inertiajs/react';
import { useEffect, useId, useState } from 'react';

import PortalIcon from './PortalIcon';
import { andmaOfficial } from './portal-media';
import { portalHref, portalText } from './portal-copy';
import type { SharedProps } from '../types/page';

type BannerSlide = {
    id: string;
    number: string;
    badge: 'call115Badge';
    title: 'call115Title' | 'call115TitleAlt';
    rows: Array<'call115Row1' | 'call115Row2' | 'call115Row3'>;
    cta: 'call115Cta' | 'call115CtaAlt';
    href: string;
    image: string;
    imagePosition: string;
};

const slides: BannerSlide[] = [
    {
        id: '115',
        number: '115',
        badge: 'call115Badge',
        title: 'call115Title',
        rows: ['call115Row1', 'call115Row2', 'call115Row3'],
        cta: 'call115Cta',
        href: 'tel:115',
        image: andmaOfficial.photoCallCenter,
        imagePosition: 'object-[58%_35%]',
    },
    {
        id: 'contacts',
        number: '115',
        badge: 'call115Badge',
        title: 'call115TitleAlt',
        rows: ['call115Row2', 'call115Row3', 'call115Row1'],
        cta: 'call115CtaAlt',
        href: portalHref('contacts'),
        image: andmaOfficial.photoCallCenter,
        imagePosition: 'object-[42%_40%]',
    },
];

const INTERVAL_MS = 8000;

export default function CallCenterBanner() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const labelId = useId();
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const slide = slides[active];

    useEffect(() => {
        if (paused) return;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        const id = window.setInterval(() => {
            setActive((current) => (current + 1) % slides.length);
        }, INTERVAL_MS);

        return () => window.clearInterval(id);
    }, [paused, active]);

    const goTo = (index: number) => {
        setActive(((index % slides.length) + slides.length) % slides.length);
    };

    return (
        <section
            aria-labelledby={labelId}
            className="relative scroll-mt-24 w-full bg-white px-4 py-6 sm:px-6 sm:py-7 lg:px-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setPaused(false);
                }
            }}
        >
            <div className="call115-banner relative mx-auto w-full max-w-[90rem] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem]">
                <div className="relative grid items-center gap-5 px-5 py-7 sm:gap-7 sm:px-8 sm:py-8 lg:grid-cols-[auto_minmax(0,1fr)_minmax(15rem,20rem)] lg:gap-8 lg:px-10 lg:py-8 xl:px-12">
                <div className="relative z-10 flex flex-col items-center lg:items-start">
                    <div key={`mark-${slide.id}`} className="call115-mark relative inline-flex items-start">
                        <p className="call115-number font-display font-extrabold">
                            <span className="call115-number-depth" aria-hidden>
                                {slide.number}
                            </span>
                            <span className="call115-number-face">{slide.number}</span>
                        </p>
                        <span className="call115-badge" aria-label={`${t(slide.badge)} · ${t('call115Always')}`}>
                            <span className="call115-badge-bubble">
                                <span className="call115-badge-label">{t(slide.badge)}</span>
                                <span className="call115-badge-sub">{t('call115Always')}</span>
                            </span>
                        </span>
                    </div>
                    <p className="call115-eyebrow mt-3 max-w-[15rem] text-center text-[0.75rem] font-medium text-white/70 lg:text-start">
                        {t('call115Eyebrow')}
                    </p>
                </div>

                <div key={slide.id} className="relative z-10 min-w-0">
                    <h2
                        id={labelId}
                        className="call115-copy-in font-display text-[clamp(1.25rem,2.2vw,1.65rem)] font-semibold leading-snug tracking-[-0.025em] text-balance text-white"
                    >
                        {t(slide.title)}
                    </h2>

                    <ul className="call115-copy-in call115-copy-in-delay mt-3 space-y-1.5">
                        {slide.rows.map((row) => (
                            <li
                                key={row}
                                className="flex items-start gap-2.5 text-[0.8125rem] leading-snug text-white/88 sm:text-[0.875rem]"
                            >
                                <span
                                    className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-white/15 text-[0.55rem] font-bold text-white"
                                    aria-hidden
                                >
                                    ✓
                                </span>
                                <span>{t(row)}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="call115-copy-in call115-copy-in-delay-2 mt-5 flex flex-wrap items-center gap-3">
                        {slide.href.startsWith('tel:') ? (
                            <a
                                href={slide.href}
                                className="focus-ring call115-cta inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--brand-red)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-red-dark)]"
                            >
                                <PortalIcon name="phone" className="size-3.5" />
                                {t(slide.cta)}
                            </a>
                        ) : (
                            <Link
                                href={slide.href}
                                className="focus-ring call115-cta group inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[var(--brand-primary)] transition hover:bg-[#f4f7ff]"
                            >
                                {t(slide.cta)}
                                <PortalIcon
                                    name="arrow"
                                    className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                />
                            </Link>
                        )}

                        <div className="flex items-center gap-1.5" role="tablist" aria-label={t('call115Nav')}>
                            {slides.map((item, index) => {
                                const isActive = index === active;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        aria-label={`${t('call115Nav')} ${index + 1}`}
                                        className={`focus-ring h-1.5 rounded-full transition-all duration-300 ${
                                            isActive ? 'w-6 bg-white' : 'w-1.5 bg-white/35 hover:bg-white/55'
                                        }`}
                                        onClick={() => goTo(index)}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="relative z-10 hidden lg:block">
                    <div className="call115-photo-frame relative aspect-[5/4] overflow-hidden rounded-[1.25rem]">
                        <img
                            key={slide.id}
                            src={slide.image}
                            alt=""
                            width="720"
                            height="576"
                            className={`call115-photo h-full w-full object-cover ${slide.imagePosition}`}
                            draggable={false}
                        />
                        <div className="absolute end-3 top-3 flex items-center gap-2 rounded-xl border border-white/25 bg-black/25 px-2.5 py-1.5 backdrop-blur-md">
                            <img
                                src={andmaOfficial.mark}
                                alt=""
                                width="28"
                                height="28"
                                className="size-7 object-contain"
                            />
                            <span className="pe-0.5 text-xs font-semibold text-white">115</span>
                        </div>
                    </div>
                </div>
                </div>
            </div>
        </section>
    );
}
