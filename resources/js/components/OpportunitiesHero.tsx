import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

import CareersIcon, { type CareersIconName } from './CareersIcon';
import { andmaOfficial } from './portal-media';
import { publicContainer } from '../layouts/PublicLayout';

type Cta = {
    href: string;
    label: string;
};

type Stat = {
    value: string | number;
    label: string;
};

type Value = {
    title: string;
    body: string;
    icon: CareersIconName;
};

export default function OpportunitiesHero({
    eyebrow,
    title,
    intro,
    primary,
    secondary,
    stats = [],
    values = [],
    imageSrc = andmaOfficial.photoHq,
    secondaryImageSrc = andmaOfficial.photoMeeting,
    tertiaryImageSrc = andmaOfficial.heroAndmaBuilding,
}: {
    eyebrow: string;
    title: ReactNode;
    intro?: ReactNode;
    primary?: Cta;
    secondary?: Cta;
    stats?: Stat[];
    values?: Value[];
    imageSrc?: string;
    secondaryImageSrc?: string;
    tertiaryImageSrc?: string;
}) {
    return (
        <section className="relative overflow-hidden border-b border-[var(--brand-border)] bg-[var(--brand-surface)]">
            <div
                className={`${publicContainer} relative pt-[calc(var(--site-header-offset,7.75rem)+1.5rem)] pb-12 sm:pb-14 lg:pb-16`}
            >
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)] lg:gap-12 xl:gap-16">
                    <div className="max-w-[36rem]">
                        <p className="andma-enter section-label">{eyebrow}</p>
                        <h1 className="andma-enter mt-3 font-display text-[clamp(1.95rem,4.2vw,3.1rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-andma-ink text-balance">
                            {title}
                        </h1>
                        {intro ? (
                            <p className="andma-enter-delay mt-4 max-w-[30rem] text-[0.95rem] leading-[1.65] text-[var(--brand-muted)] sm:text-[0.975rem]">
                                {intro}
                            </p>
                        ) : null}

                        {(primary || secondary) && (
                            <div className="andma-enter-delay mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                                {primary ? (
                                    <Link
                                        href={primary.href}
                                        className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center px-5 text-sm"
                                    >
                                        {primary.label}
                                    </Link>
                                ) : null}
                                {secondary ? (
                                    <Link
                                        href={secondary.href}
                                        className="focus-ring btn-ghost group inline-flex min-h-11 items-center justify-center gap-2 bg-[var(--brand-cream)] px-5 text-sm"
                                    >
                                        {secondary.label}
                                        <CareersIcon
                                            name="chevron"
                                            className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                        />
                                    </Link>
                                ) : null}
                            </div>
                        )}

                        {stats.length > 0 ? (
                            <dl className="andma-enter-delay mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--brand-border)] pt-5">
                                {stats.map((stat) => (
                                    <div key={stat.label}>
                                        <dt className="text-xs font-semibold tracking-wide text-andma-ink-soft uppercase">
                                            {stat.label}
                                        </dt>
                                        <dd className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-andma-brand tabular-nums">
                                            {stat.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        ) : null}
                    </div>

                    <div className="andma-enter-delay mx-auto grid w-full max-w-md grid-cols-[1.15fr_0.85fr] gap-3 sm:max-w-lg lg:mx-0 lg:max-w-none">
                        <div className="andma-front-media relative aspect-[4/5] overflow-hidden rounded-[1.35rem] border border-[var(--brand-border)] bg-[var(--brand-mint)]">
                            <img
                                src={imageSrc}
                                alt=""
                                className="absolute inset-0 h-full w-full object-cover object-[center_32%]"
                            />
                        </div>
                        <div className="grid gap-3">
                            <div className="andma-front-media relative aspect-[5/4] overflow-hidden rounded-[1.2rem] border border-[var(--brand-border)] bg-[var(--brand-mint)]">
                                <img
                                    src={secondaryImageSrc}
                                    alt=""
                                    className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
                                />
                            </div>
                            <div className="andma-front-media relative aspect-[5/4] overflow-hidden rounded-[1.2rem] border border-[var(--brand-border)] bg-[var(--brand-mint)]">
                                <img
                                    src={tertiaryImageSrc}
                                    alt=""
                                    className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {values.length > 0 ? (
                    <ul className="andma-enter-delay mt-10 grid gap-6 border-t border-[var(--brand-border)] pt-8 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:pt-10">
                        {values.map((value, index) => (
                            <li key={value.title} className="min-w-0">
                                <div className="flex items-start gap-3">
                                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-[var(--brand-mint)] text-andma-brand">
                                        <CareersIcon name={value.icon} className="size-4" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-andma-brand tabular-nums uppercase">
                                            {String(index + 1).padStart(2, '0')}
                                        </p>
                                        <h2 className="mt-1 text-[0.95rem] font-semibold tracking-[-0.02em] text-andma-ink">
                                            {value.title}
                                        </h2>
                                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--brand-muted)]">
                                            {value.body}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </section>
    );
}
