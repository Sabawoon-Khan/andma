import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

import HeroSlideshow from './HeroSlideshow';
import PortalIcon from './PortalIcon';
import type { PortalPhotoKey } from './portal-media';

type Cta = {
    href: string;
    label: string;
    danger?: boolean;
};

export default function PortalHero({
    brand = 'ANDMA',
    eyebrow,
    title,
    intro,
    note,
    primary,
    secondary,
    photo = 'home',
    imageSrc,
    fullHeight = false,
}: {
    brand?: string;
    eyebrow?: string;
    title: ReactNode;
    intro?: ReactNode;
    note?: ReactNode;
    primary?: Cta;
    secondary?: Cta;
    photo?: PortalPhotoKey;
    imageSrc?: string;
    fullHeight?: boolean;
}) {
    return (
        <section
            className={`hero-full relative isolate overflow-hidden ${
                fullHeight ? 'min-h-[100svh]' : 'min-h-[70svh] sm:min-h-[74svh]'
            }`}
        >
            <HeroSlideshow photo={photo} imageSrc={imageSrc} rotating={fullHeight} />
            <div className="hero-full-veil pointer-events-none absolute inset-0 z-[1]" aria-hidden />

            <div
                className={`relative z-10 mx-auto flex max-w-[80rem] flex-col justify-end px-5 pb-20 sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 xl:px-8 ${
                    fullHeight
                        ? 'min-h-[100svh] pt-[calc(7rem+env(safe-area-inset-top,0px))]'
                        : 'min-h-[70svh] pt-[calc(6.5rem+env(safe-area-inset-top,0px))] sm:min-h-[74svh]'
                }`}
            >
                <div className="max-w-[42rem] text-white">
                    <p className="andma-enter text-[0.75rem] font-semibold tracking-[0.2em] text-white/80 uppercase">
                        National Disaster Information
                    </p>
                    <p className="andma-enter mt-4 font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.92] font-semibold tracking-[-0.045em] drop-shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
                        {brand}
                    </p>
                    {eyebrow ? (
                        <p className="andma-enter mt-4 text-[0.75rem] font-semibold tracking-[0.18em] text-white/75 uppercase">
                            {eyebrow}
                        </p>
                    ) : null}
                    <h1 className="andma-enter mt-3 max-w-[18ch] font-display text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1.1] font-medium tracking-[-0.035em] text-balance drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:mt-4">
                        {title}
                    </h1>
                    {intro ? (
                        <p className="andma-enter-delay mt-5 max-w-[34rem] text-base leading-[1.5] text-white/90 drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)] sm:mt-6 sm:text-[1.125rem]">
                            {intro}
                        </p>
                    ) : null}
                    {note ? (
                        <p className="andma-enter-delay mt-4 inline-flex rounded-full border border-white/25 bg-black/30 px-3.5 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
                            {note}
                        </p>
                    ) : null}
                    {(primary || secondary) && (
                        <div className="andma-enter-delay mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
                            {primary ? (
                                <Link
                                    href={primary.href}
                                    className={`focus-ring min-h-[48px] px-6 py-3 text-[0.9375rem] shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)] ${
                                        primary.danger ? 'btn-danger' : 'btn-hero-primary'
                                    }`}
                                >
                                    {primary.label}
                                </Link>
                            ) : null}
                            {secondary ? (
                                <Link
                                    href={secondary.href}
                                    className="focus-ring btn-hero-ghost group min-h-[48px] gap-2 px-6 py-3 text-[0.9375rem]"
                                >
                                    {secondary.label}
                                    <PortalIcon
                                        name="arrow"
                                        className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                    />
                                </Link>
                            ) : null}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
