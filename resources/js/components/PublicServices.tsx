import { Link, usePage } from '@inertiajs/react';

import PortalIcon from './PortalIcon';
import { portalHref, portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps } from '../types/page';

const services = [
    {
        section: 'preparedness',
        icon: 'shield',
        phase: 'prepareStep',
        help: 'preparednessHelp',
        accent: 'blue',
    },
    {
        section: 'risk',
        icon: 'map',
        phase: 'preventStep',
        help: 'riskHelp',
        accent: 'blue',
    },
    {
        section: 'warnings',
        icon: 'warning',
        phase: 'respondStep',
        help: 'warningHelp',
        accent: 'red',
    },
    {
        section: 'contacts',
        icon: 'phone',
        phase: 'recoverStep',
        help: 'contactHelp',
        accent: 'blue',
    },
] as const;

export default function PublicServices() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <section
            aria-labelledby="public-services"
            className="public-services relative scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-28"
        >
            <div className="public-services-wash pointer-events-none absolute inset-0" aria-hidden />

            <div className={`${publicContainer} relative`}>
                <div className="max-w-2xl">
                    <p className="section-label">{t('cycleLine')}</p>
                    <h2
                        id="public-services"
                        className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold tracking-[-0.035em] text-andma-ink"
                    >
                        {t('quickLinks')}
                    </h2>
                    <p className="mt-4 max-w-xl text-base text-[var(--brand-muted)]">{t('helpIntro')}</p>
                </div>

                <ol className="public-services-spine relative mt-12 sm:mt-14">
                    <div className="public-services-rail pointer-events-none absolute inset-y-2 start-[1.15rem] w-px sm:start-[1.35rem] lg:start-auto lg:left-1/2 lg:-translate-x-1/2" aria-hidden />

                    {services.map(({ section, icon, phase, help, accent }, index) => {
                        const side = index % 2 === 0 ? 'start' : 'end';

                        return (
                            <li
                                key={section}
                                className="public-service-lane relative grid gap-4 pb-8 last:pb-0 sm:gap-5 sm:pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-12"
                                style={{ animationDelay: `${index * 90}ms` }}
                            >
                                <span
                                    className={`public-service-node absolute top-7 z-20 grid size-9 place-items-center rounded-full border-2 bg-[var(--brand-surface)] sm:top-8 sm:size-10 ${
                                        accent === 'red'
                                            ? 'border-[var(--brand-red)] text-[var(--brand-red)]'
                                            : 'border-[var(--brand-primary)] text-[var(--brand-primary)]'
                                    } start-[0.35rem] sm:start-[0.45rem] lg:start-auto lg:left-1/2 lg:-translate-x-1/2`}
                                    aria-hidden
                                >
                                    <PortalIcon name={icon} className="size-4 sm:size-[1.1rem]" />
                                </span>

                                <Link
                                    href={portalHref(section)}
                                    className={`public-service-panel focus-ring group relative z-10 ms-12 overflow-hidden rounded-[1.5rem] border border-[var(--brand-border)] bg-[color-mix(in_srgb,var(--brand-surface)_90%,transparent)] p-5 backdrop-blur-sm transition sm:ms-14 sm:rounded-[1.75rem] sm:p-6 lg:ms-0 ${
                                        side === 'start'
                                            ? 'lg:col-start-1 lg:me-10'
                                            : 'lg:col-start-2 lg:ms-10'
                                    } ${accent === 'red' ? 'public-service-panel-urgent' : ''}`}
                                >
                                    <span
                                        className={`public-service-watermark pointer-events-none absolute -end-2 -top-3 font-display text-[4.5rem] font-semibold leading-none tracking-[-0.06em] select-none sm:text-[5.5rem] ${
                                            accent === 'red'
                                                ? 'text-[var(--brand-red)]/[0.07]'
                                                : 'text-[var(--brand-primary)]/[0.07]'
                                        }`}
                                        aria-hidden
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    <div className="relative z-10 flex flex-wrap items-center gap-2">
                                        <span
                                            className={`rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.14em] uppercase ${
                                                accent === 'red'
                                                    ? 'bg-[var(--brand-red)]/10 text-[var(--brand-red)]'
                                                    : 'bg-[var(--brand-mint)] text-[var(--brand-primary)]'
                                            }`}
                                        >
                                            {t(phase)}
                                        </span>
                                        <span className="text-[0.7rem] font-medium tracking-[0.08em] text-[var(--brand-muted)] uppercase tabular-nums">
                                            {String(index + 1).padStart(2, '0')} / 04
                                        </span>
                                    </div>

                                    <h3 className="relative z-10 mt-4 text-xl font-semibold tracking-[-0.025em] text-andma-ink sm:text-[1.35rem]">
                                        {t(section)}
                                    </h3>

                                    <p className="relative z-10 mt-2 max-w-md text-sm leading-relaxed text-[var(--brand-muted)]">
                                        {t(help)}
                                    </p>

                                    <span
                                        className={`relative z-10 mt-5 inline-flex items-center gap-2 text-sm font-semibold ${
                                            accent === 'red'
                                                ? 'text-[var(--brand-red)]'
                                                : 'text-[var(--brand-primary)]'
                                        }`}
                                    >
                                        {t('learnMore')}
                                        <PortalIcon
                                            name="arrow"
                                            className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                                        />
                                    </span>

                                    <span
                                        className={`public-service-accent pointer-events-none absolute inset-y-0 start-0 w-1 ${
                                            side === 'start' ? 'lg:start-auto lg:end-0' : ''
                                        } ${
                                            accent === 'red' ? 'bg-[var(--brand-red)]' : 'bg-[var(--brand-primary)]'
                                        }`}
                                        aria-hidden
                                    />
                                </Link>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
