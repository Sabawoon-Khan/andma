import { Head, Link, usePage } from '@inertiajs/react';

import {
    hazardAfter,
    hazardBefore,
    hazardBody,
    hazardDuring,
    hazardHref,
    hazardImage,
    hazardSummary,
    hazardTitle,
    publicationSummary,
    publicationTitle,
    type DisasterTypeRecord,
} from '../components/hazard';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

function splitBlocks(text: string) {
    return text
        .split(/\n+/)
        .map((block) => block.trim())
        .filter(Boolean);
}

export default function HazardShow({
    ui,
    hazard,
    related,
}: {
    ui: UiCopy;
    hazard: DisasterTypeRecord;
    related: DisasterTypeRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const title = hazardTitle(hazard, locale);
    const summary = hazardSummary(hazard, locale);
    const body = hazardBody(hazard, locale);
    const before = hazardBefore(hazard, locale);
    const during = hazardDuring(hazard, locale);
    const after = hazardAfter(hazard, locale);
    const publications = hazard.publications ?? [];
    const phases = [
        { key: 'before', label: t('hazardBefore'), text: before },
        { key: 'during', label: t('hazardDuring'), text: during },
        { key: 'after', label: t('hazardAfter'), text: after },
    ].filter((phase) => phase.text);

    return (
        <PublicLayout ui={ui} current="hazards">
            <Head title={title} />
            <article>
                <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)]">
                    <div className={`${publicContainer} py-12 sm:py-16`}>
                        <Link
                            href="/hazards"
                            className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
                        >
                            {t('hazardsBack')}
                        </Link>
                        <p className="mt-5 text-[0.7rem] font-semibold tracking-[0.14em] text-[var(--brand-accent)] uppercase">
                            {hazard.code}
                        </p>
                        <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em] text-andma-ink">
                            {title}
                        </h1>
                        {summary ? (
                            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--brand-muted)]">
                                {summary}
                            </p>
                        ) : null}
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link href={portalHref('warnings')} className="focus-ring btn-solid h-11 px-5 text-sm">
                                {t('warnings')}
                            </Link>
                            <Link
                                href={portalHref('contacts')}
                                className="focus-ring btn-ghost h-11 bg-white px-5 text-sm"
                            >
                                {t('contacts')}
                            </Link>
                        </div>
                    </div>
                </section>

                <div className={`${publicContainer} pt-8`}>
                    <img
                        src={hazardImage(hazard)}
                        alt=""
                        className="aspect-[16/8] w-full rounded-[1.75rem] object-cover"
                    />
                </div>

                {body ? (
                    <section className={`${publicContainer} max-w-3xl py-10 sm:py-12`}>
                        <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                            {t('hazardOverview')}
                        </h2>
                        <div className="mt-4 space-y-4 text-base leading-7 text-[var(--brand-muted)]">
                            {splitBlocks(body).map((block) => (
                                <p key={block}>{block}</p>
                            ))}
                        </div>
                    </section>
                ) : null}

                {phases.length > 0 ? (
                    <section className="border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-12 sm:py-16">
                        <div className={publicContainer}>
                            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                                {t('hazardGuidance')}
                            </h2>
                            <div className="mt-8 grid gap-4 lg:grid-cols-3">
                                {phases.map((phase, index) => (
                                    <article
                                        key={phase.key}
                                        className="rounded-[1.5rem] border border-[var(--brand-border)] bg-white p-6 shadow-[var(--brand-shadow)]"
                                    >
                                        <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--brand-accent)]">
                                            {String(index + 1).padStart(2, '0')}
                                        </p>
                                        <h3 className="mt-3 text-lg font-semibold text-andma-ink">{phase.label}</h3>
                                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                            {splitBlocks(phase.text || '').map((line) => (
                                                <li key={line} className="flex gap-2">
                                                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]" />
                                                    <span>{line}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>
                ) : null}

                <section className={`${publicContainer} py-12 sm:py-16`}>
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                                {t('hazardPublications')}
                            </h2>
                            <p className="mt-2 text-sm text-[var(--brand-muted)]">{t('hazardPublicationsIntro')}</p>
                        </div>
                    </div>
                    {publications.length === 0 ? (
                        <p className="text-sm text-[var(--brand-muted)]">{t('hazardPublicationsEmpty')}</p>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2">
                            {publications.map((item) => {
                                const pubTitle = publicationTitle(item, locale);
                                const pubSummary = publicationSummary(item, locale);
                                return (
                                    <article
                                        key={item.id}
                                        className="rounded-[1.4rem] border border-[var(--brand-border)] bg-white p-5 shadow-[var(--brand-shadow)]"
                                    >
                                        <h3 className="text-lg font-semibold text-andma-ink">{pubTitle}</h3>
                                        {pubSummary ? (
                                            <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                {pubSummary}
                                            </p>
                                        ) : null}
                                        {item.document_url ? (
                                            <a
                                                href={item.document_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
                                            >
                                                {t('openPublication')}
                                                <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                            </a>
                                        ) : null}
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>

                {related.length > 0 ? (
                    <section className="border-t border-[var(--brand-border)] bg-[var(--brand-cream)] py-12 sm:py-16">
                        <div className={publicContainer}>
                            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                                {t('hazardsRelated')}
                            </h2>
                            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {related.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={hazardHref(item.slug)}
                                        className="group overflow-hidden rounded-[1.35rem] border border-[var(--brand-border)] bg-white transition hover:-translate-y-0.5"
                                    >
                                        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--brand-mint)]">
                                            <img
                                                src={hazardImage(item)}
                                                alt=""
                                                className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="p-5">
                                            <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-accent)] uppercase">
                                                {item.code}
                                            </p>
                                            <h3 className="mt-2 flex items-center justify-between gap-2 font-semibold text-andma-ink">
                                                <span>{hazardTitle(item, locale)}</span>
                                                <PortalIcon
                                                    name="arrow"
                                                    className="size-3.5 text-[var(--brand-accent)] rtl:rotate-180"
                                                />
                                            </h3>
                                            {hazardSummary(item, locale) ? (
                                                <p className="mt-2 line-clamp-2 text-sm text-[var(--brand-muted)]">
                                                    {hazardSummary(item, locale)}
                                                </p>
                                            ) : null}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                ) : null}
            </article>
        </PublicLayout>
    );
}
