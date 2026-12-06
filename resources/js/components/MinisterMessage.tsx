import { Link, usePage } from '@inertiajs/react';

import PortalIcon from './PortalIcon';
import { andmaOfficial } from './portal-media';
import { portalHref, portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps } from '../types/page';

export default function MinisterMessage() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <section
            aria-labelledby="minister-message"
            className="minister-message relative scroll-mt-24 overflow-hidden bg-[var(--brand-surface)] py-20 sm:py-28 lg:py-32"
        >
            <div className="minister-message-wash pointer-events-none absolute inset-0" aria-hidden />

            <div className={`${publicContainer} relative`}>
                <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] xl:gap-20">
                    <figure className="minister-message-portrait group relative mx-auto w-full max-w-[26rem] lg:mx-0 lg:max-w-none">
                        <div className="minister-message-frame relative overflow-hidden rounded-[1.25rem]">
                            <img
                                src={andmaOfficial.photoMeeting}
                                alt=""
                                width="960"
                                height="1200"
                                className="minister-message-photo aspect-[4/5] w-full object-cover object-[50%_14%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] sm:aspect-[5/6]"
                                loading="lazy"
                                draggable={false}
                            />
                            <div className="minister-message-photo-veil pointer-events-none absolute inset-0" aria-hidden />
                        </div>

                        <figcaption className="mt-5">
                            <p className="font-display text-lg font-semibold tracking-[-0.02em] text-andma-ink sm:text-xl">
                                {t('ministerName')}
                            </p>
                            <p className="mt-1 max-w-[28ch] text-sm leading-snug text-[var(--brand-muted)]">
                                {t('ministerTitle')}
                            </p>
                        </figcaption>
                    </figure>

                    <div className="minister-message-copy min-w-0">
                        <p className="text-[0.75rem] font-semibold tracking-[0.04em] text-[var(--brand-accent)]">
                            {t('ministerLabel')}
                        </p>

                        <h2
                            id="minister-message"
                            className="mt-3 max-w-[16ch] font-display text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance text-andma-ink"
                        >
                            {t('ministerHeading')}
                        </h2>

                        <blockquote className="minister-message-quote relative mt-8 max-w-[38rem] sm:mt-9">
                            <p className="font-display text-[1.125rem] leading-[1.65] text-andma-ink/85 sm:text-[1.2rem] sm:leading-[1.6]">
                                {t('ministerBody')}
                            </p>
                        </blockquote>

                        <div className="mt-9 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                            <div>
                                <p className="text-[0.75rem] font-medium text-[var(--brand-muted)]">{t('ministerDate')}</p>
                                <p className="mt-1 font-display text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                    {t('ministerName')}
                                </p>
                            </div>

                            <Link
                                href={portalHref('about')}
                                className="focus-ring btn-solid group inline-flex min-h-12 w-fit items-center gap-2.5 px-6 py-3 text-[0.9375rem] shadow-[0_14px_30px_-16px_rgba(56,80,160,0.55)]"
                            >
                                {t('ministerReadMore')}
                                <PortalIcon
                                    name="arrow"
                                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                                />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
