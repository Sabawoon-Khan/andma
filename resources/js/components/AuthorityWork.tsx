import { Link, usePage } from '@inertiajs/react';

import PortalIcon from './PortalIcon';
import source from './andma-source-content.json';
import LibraryLink from './LibraryLink';
import { andmaOfficial } from './portal-media';
import { portalHref, portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps } from '../types/page';

const workCards = [
    {
        topic: 'response',
        image: andmaOfficial.heroEocOps,
        phase: 'respondStep',
        href: portalHref('warnings'),
        external: false,
        accent: 'red',
    },
    {
        topic: 'recovery',
        image: andmaOfficial.photoField,
        phase: 'recoverStep',
        href: portalHref('preparedness'),
        external: false,
        accent: 'blue',
    },
    {
        topic: 'mineAction',
        image: andmaOfficial.heroMineField,
        phase: 'preventStep',
        hrefKey: 'mineAction' as const,
        external: true,
        accent: 'blue',
    },
] as const;

export default function AuthorityWork() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <section
            aria-labelledby="authority-work"
            className="authority-work relative scroll-mt-24 overflow-hidden py-20 sm:py-24"
        >
            <div className="authority-work-wash pointer-events-none absolute inset-0" aria-hidden />

            <div className={`${publicContainer} relative`}>
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div className="max-w-2xl">
                        <p className="section-label">{t('slogan')}</p>
                        <h2
                            id="authority-work"
                            className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold tracking-[-0.035em] text-andma-ink"
                        >
                            {t('authorityWork')}
                        </h2>
                        <p className="mt-4 max-w-xl text-base text-[var(--brand-muted)]">
                            {t('authorityWorkIntro')}
                        </p>
                    </div>
                    <Link
                        href={portalHref('about')}
                        className="focus-ring btn-ghost h-11 bg-[var(--brand-surface)] px-5 text-sm"
                    >
                        {t('learnAbout')}
                    </Link>
                </div>

                <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:gap-5">
                    {workCards.map(({ topic, image, phase, accent, ...link }, index) => {
                        const className = `authority-work-card focus-ring group relative overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] ${
                            index === 0 ? 'lg:col-span-6 lg:min-h-[28rem]' : 'lg:col-span-3 lg:min-h-[28rem]'
                        }`;

                        const body = (
                            <>
                                <div className="absolute inset-0">
                                    <img
                                        src={image}
                                        alt=""
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                                    />
                                    <div
                                        className={`absolute inset-0 ${
                                            accent === 'red'
                                                ? 'bg-gradient-to-t from-[#3a1010]/92 via-[#3a1010]/35 to-transparent'
                                                : 'bg-gradient-to-t from-[#0b1228]/92 via-[#0b1228]/35 to-transparent'
                                        }`}
                                    />
                                </div>

                                <div className="relative z-10 flex h-full min-h-[22rem] flex-col justify-end p-6 sm:p-7 lg:min-h-0">
                                    <span
                                        className={`inline-flex w-fit rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.14em] uppercase ${
                                            accent === 'red'
                                                ? 'bg-[var(--brand-red)] text-white'
                                                : 'bg-white/15 text-white'
                                        }`}
                                    >
                                        {t(phase)}
                                    </span>
                                    <h3 className="mt-4 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-semibold tracking-[-0.03em] text-white">
                                        {t(topic)}
                                    </h3>
                                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">
                                        {t(`${topic}Detail`)}
                                    </p>
                                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                                        {t('learnMore')}
                                        <PortalIcon
                                            name="arrow"
                                            className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                                        />
                                    </span>
                                </div>
                            </>
                        );

                        if (link.external) {
                            return (
                                <LibraryLink
                                    key={topic}
                                    href={source[locale].work[link.hrefKey]}
                                    className={className}
                                >
                                    {body}
                                </LibraryLink>
                            );
                        }

                        return (
                            <Link key={topic} href={link.href} className={className}>
                                {body}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
