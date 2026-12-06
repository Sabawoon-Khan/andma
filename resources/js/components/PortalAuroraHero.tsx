import { Link, usePage } from '@inertiajs/react';

import HeroAlertMap from './HeroAlertMap';
import PortalIcon from './PortalIcon';
import { portalHref, portalText } from './portal-copy';
import type { SharedProps } from '../types/page';

/**
 * ANDMA brand hero: blue/red atmosphere, copy on the left, hazard map on the right.
 */
export default function PortalAuroraHero() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <section id="top" className="hero-aurora relative overflow-hidden">
            <div className="hero-aurora-orb hero-aurora-orb-a pointer-events-none absolute" aria-hidden />
            <div className="hero-aurora-orb hero-aurora-orb-b pointer-events-none absolute" aria-hidden />
            <div className="hero-aurora-orb hero-aurora-orb-c pointer-events-none absolute" aria-hidden />

            <div className="relative mx-auto min-h-[100svh] max-w-[80rem] px-5 pt-[calc(var(--site-header-offset,8.25rem)+env(safe-area-inset-top,0px))] sm:px-8 lg:px-14 xl:px-8">
                <div className="pointer-events-none relative z-10 max-w-[40rem] pt-10 sm:pt-14 lg:pt-16 xl:pt-20">
                    <p className="hero-fade-up font-display text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-[var(--brand-primary)]">
                        ANDMA
                    </p>
                    <p className="hero-fade-up hero-fade-up-delay-1 mt-5 text-[0.8125rem] font-semibold tracking-[0.04em] text-[var(--brand-muted)] sm:text-[0.875rem]">
                        {t('slogan')}
                    </p>
                    <h1 className="hero-fade-up hero-fade-up-delay-1 mt-4 max-w-[20ch] font-display text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-balance text-andma-ink sm:mt-5">
                        {t('authorityHeroTitle')}
                    </h1>
                    <p className="hero-fade-up hero-fade-up-delay-2 mt-6 max-w-[30rem] text-base leading-[1.55] text-andma-ink/70 sm:mt-7 sm:text-[1.0625rem]">
                        {t('authorityHeroBody')}
                    </p>
                    <div className="hero-fade-up hero-fade-up-delay-3 pointer-events-auto mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
                        <Link
                            href={portalHref('contacts')}
                            className="focus-ring btn-solid min-h-[48px] px-6 py-3 text-[0.9375rem] shadow-[0_16px_36px_-18px_rgba(56,80,160,0.65)] sm:min-h-0"
                        >
                            {t('callNow')}
                        </Link>
                        <Link
                            href={portalHref('about')}
                            className="focus-ring btn-ghost group min-h-[48px] gap-2 bg-[color-mix(in_srgb,var(--brand-surface)_70%,transparent)] px-6 py-3 text-[0.9375rem] backdrop-blur-md sm:min-h-0"
                        >
                            {t('learnMore')}
                            <PortalIcon
                                name="arrow"
                                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                            />
                        </Link>
                    </div>
                </div>

                <div className="relative mt-6 h-[24rem] w-full sm:mt-8 sm:h-[30rem] lg:absolute lg:-end-16 lg:top-[3.5rem] lg:bottom-0 lg:mt-0 lg:h-auto lg:w-[60%] xl:-end-24 xl:w-[58%] 2xl:-end-28">
                    <div className="hero-visual-in relative h-full w-full">
                        <HeroAlertMap locale={locale} />
                    </div>
                </div>
            </div>
        </section>
    );
}
