import { Link } from '@inertiajs/react';

import PortalIcon from './PortalIcon';
import { digetraChrome } from './portal-media';

export default function GetInTouchBand({
    heading,
    description,
    ctaLabel,
    ctaHref,
    headingId = 'cta-heading',
}: {
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    headingId?: string;
}) {
    return (
        <section
            className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36 lg:min-h-[36rem] lg:py-44"
            aria-labelledby={headingId}
            style={{
                background:
                    'radial-gradient(ellipse 55% 48% at 6% 92%, rgba(91,115,196,0.28), transparent 58%), radial-gradient(ellipse 48% 42% at 96% 55%, rgba(232,72,72,0.14), transparent 55%), radial-gradient(ellipse 40% 36% at 88% 12%, rgba(56,80,160,0.16), transparent 60%), #f7f8fc',
            }}
        >
            <div
                className="pointer-events-none absolute end-0 bottom-0 z-0 hidden w-[min(28vw,15rem)] sm:block lg:w-[min(22vw,17rem)]"
                aria-hidden
            >
                <img
                    src={digetraChrome.ctaLattice}
                    alt=""
                    width={180}
                    height={270}
                    className="h-auto w-full opacity-55"
                />
            </div>

            <div className="relative z-[1] mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-6">
                <div className="relative mx-auto flex min-h-[7.5rem] w-full max-w-[40rem] items-center justify-center sm:min-h-[9rem]">
                    <div
                        className="pointer-events-none absolute top-[52%] left-1/2 z-0 w-[min(92%,28rem)] -translate-x-1/2 -translate-y-1/2 select-none sm:w-[min(100%,32rem)]"
                        aria-hidden
                    >
                        <img
                            src={digetraChrome.ctaRibbon}
                            alt=""
                            width={998}
                            height={432}
                            className="h-auto w-full rotate-[-4deg] drop-shadow-[0_18px_40px_rgba(80,50,30,0.12)]"
                        />
                    </div>
                    <h2
                        id={headingId}
                        className="relative z-[1] font-display text-[clamp(2.75rem,6.5vw,4.75rem)] font-semibold tracking-[-0.04em] text-andma-ink"
                    >
                        {heading}
                    </h2>
                </div>

                <p className="relative z-[1] mx-auto mt-6 max-w-xl text-base leading-relaxed text-andma-ink/75 sm:mt-7 sm:text-[1.125rem]">
                    {description}
                </p>

                <div className="relative z-[1] mt-9 flex justify-center sm:mt-10">
                    <Link
                        href={ctaHref}
                        className="focus-ring btn-solid group inline-flex min-h-12 items-center gap-2.5 px-7 py-3.5 text-[0.9375rem]"
                    >
                        {ctaLabel}
                        <PortalIcon
                            name="arrow"
                            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}
