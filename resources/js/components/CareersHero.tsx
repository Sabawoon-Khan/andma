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

export default function CareersHero({
    eyebrow,
    title,
    intro,
    chips = [],
    primary,
    secondary,
    stats = [],
    values = [],
    imageSrc = andmaOfficial.photoMeeting,
    imagePosition = 'object-[center_32%]',
}: {
    eyebrow: string;
    title: ReactNode;
    intro?: ReactNode;
    chips?: string[];
    primary?: Cta;
    secondary?: Cta;
    stats?: Stat[];
    values?: Value[];
    imageSrc?: string;
    imagePosition?: string;
}) {
    return (
        <section className="relative overflow-hidden border-b border-[var(--brand-border)] bg-[var(--brand-surface)]">
            <div
                className={`${publicContainer} relative pt-[calc(var(--site-header-offset,7.75rem)+1.75rem)] pb-14 sm:pb-16 lg:pb-20`}
            >
                <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-16">
                    <div className="max-w-[38rem]">
                        <p className="andma-enter section-label">{eyebrow}</p>
                        {chips.length > 0 ? (
                            <div className="andma-enter mt-4 flex flex-wrap gap-2">
                                {chips.map((chip) => (
                                    <span
                                        key={chip}
                                        className="inline-flex rounded-full border border-[var(--brand-border)] bg-[var(--brand-cream)] px-3 py-1 text-xs font-semibold text-andma-ink-soft"
                                    >
                                        {chip}
                                    </span>
                                ))}
                            </div>
                        ) : null}
                        <h1 className="andma-enter mt-4 font-display text-[clamp(2.1rem,4.8vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-andma-ink text-balance">
                            {title}
                        </h1>
                        {intro ? (
                            <p className="andma-enter-delay mt-4 max-w-[32rem] text-[0.975rem] leading-[1.65] text-[var(--brand-muted)] sm:text-base">
                                {intro}
                            </p>
                        ) : null}
                        {(primary || secondary) && (
                            <div className="andma-enter-delay mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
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
                            <dl className="andma-enter-delay mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--brand-border)] pt-6">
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

                    <div className="andma-front-media relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-mint)] lg:max-w-none">
                        <img
                            src={imageSrc}
                            alt=""
                            className={`absolute inset-0 h-full w-full object-cover ${imagePosition}`}
                        />
                    </div>
                </div>

                {values.length > 0 ? (
                    <ul className="andma-enter-delay mt-12 grid gap-5 border-t border-[var(--brand-border)] pt-10 sm:grid-cols-3 sm:gap-6">
                        {values.map((value) => (
                            <li key={value.title} className="min-w-0">
                                <span className="grid size-10 place-items-center rounded-full bg-[var(--brand-mint)] text-andma-brand">
                                    <CareersIcon name={value.icon} className="size-[1.15rem]" />
                                </span>
                                <h2 className="mt-3.5 text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                    {value.title}
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed text-[var(--brand-muted)]">{value.body}</p>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </section>
    );
}
