import { Head, Link, usePage } from '@inertiajs/react';

import {
    directorateHref,
    localizedDirectorateBody,
    localizedDirectorateName,
    localizedDirectorateSummary,
    phoneHref,
    type DirectorateRecord,
} from '../components/directorate';
import { directorateCover } from '../components/directorate-visuals';
import GetInTouchBand from '../components/GetInTouchBand';
import PortalHero from '../components/PortalHero';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

const pageCopy = {
    en: {
        back: 'All directorates',
        central: 'Central directorate',
        provincial: 'Provincial office',
        about: 'About this office',
        contact: 'Contact this office',
        related: 'Related offices',
        relatedIntro: 'Other units in the same part of ANDMA’s structure.',
        open: 'View details',
        noBody: 'Detailed information for this office will appear here when published.',
    },
    dr: {
        back: 'همهٔ ریاست‌ها',
        central: 'ریاست مرکزی',
        provincial: 'دفتر ولایتی',
        about: 'دربارهٔ این دفتر',
        contact: 'تماس با این دفتر',
        related: 'دفاتر مرتبط',
        relatedIntro: 'سایر واحدها در همین بخش از ساختار اداره.',
        open: 'مشاهدهٔ جزئیات',
        noBody: 'اطلاعات تفصیلی این دفتر پس از نشر اینجا نمایش داده می‌شود.',
    },
    ps: {
        back: 'ټول ریاستونه',
        central: 'مرکزي ریاست',
        provincial: 'ولایتي دفتر',
        about: 'د دې دفتر په اړه',
        contact: 'له دې دفتر سره اړیکه',
        related: 'اړوند دفترونه',
        relatedIntro: 'د اندما په همدې برخه کې نور واحدونه.',
        open: 'تفصیل وګورئ',
        noBody: 'د دې دفتر تفصيلي معلومات به د خپرېدو وروسته دلته راشي.',
    },
} as const;

export default function DirectorateShow({
    ui,
    directorate,
    related,
}: {
    ui: UiCopy;
    directorate: DirectorateRecord;
    related: DirectorateRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale];
    const t = portalText(locale);
    const name = localizedDirectorateName(directorate, locale);
    const summary = localizedDirectorateSummary(directorate, locale);
    const body = localizedDirectorateBody(directorate, locale);
    const kindLabel = directorate.kind === 'central' ? c.central : c.provincial;
    const cover = directorateCover(directorate);

    return (
        <PublicLayout ui={ui} current="directorates">
            <Head title={`${name} | ANDMA`} />
            <PortalHero
                eyebrow={kindLabel}
                title={name}
                intro={summary ?? undefined}
                primary={{ href: portalHref('contacts'), label: t('contacts'), danger: true }}
                secondary={{ href: portalHref('directorates'), label: c.back }}
                imageSrc={cover}
            />

            <section className="relative overflow-hidden py-16 sm:py-24">
                <div className={publicContainer}>
                    <Link
                        href={portalHref('directorates')}
                        className="andma-front-action public-link mb-8 inline-flex min-h-11 items-center gap-2 text-sm"
                    >
                        <PortalIcon name="arrow" className="size-4 rotate-180 rtl:rotate-0" />
                        {c.back}
                    </Link>

                    <div className="grid items-stretch gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
                        <article className="rounded-[2rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-7 shadow-[var(--brand-shadow)] sm:p-10">
                            <p className="section-label">{kindLabel}</p>
                            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink text-balance">
                                {c.about}
                            </h2>
                            {body ? (
                                <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--brand-muted)] sm:text-lg">
                                    {body.split(/\n+/).map((paragraph) => (
                                        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-6 text-base text-[var(--brand-muted)]">{c.noBody}</p>
                            )}
                        </article>

                        <aside className="flex flex-col overflow-hidden rounded-[2rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)]">
                            <div className="andma-front-media relative aspect-[4/3] overflow-hidden bg-[var(--brand-mint)]">
                                <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
                            </div>
                            <div className="flex flex-1 flex-col bg-[var(--brand-cream)] p-6 sm:p-7">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                    {c.contact}
                                </p>
                                <ul className="mt-5 space-y-3">
                                    {directorate.phone ? (
                                        <li>
                                            <a
                                                href={phoneHref(directorate.phone)}
                                                className="focus-ring andma-front-action flex min-h-12 items-center gap-3 rounded-[1.15rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/30"
                                            >
                                                <span className="grid size-9 place-items-center rounded-full bg-[var(--brand-mint)] text-andma-brand">
                                                    <PortalIcon name="phone" className="size-4" />
                                                </span>
                                                <bdi dir="ltr">{directorate.phone}</bdi>
                                            </a>
                                        </li>
                                    ) : null}
                                    {directorate.email ? (
                                        <li>
                                            <a
                                                href={`mailto:${directorate.email}`}
                                                className="focus-ring andma-front-action flex min-h-12 items-center gap-3 rounded-[1.15rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 text-sm font-semibold text-andma-ink transition hover:border-andma-brand/30"
                                            >
                                                <span className="grid size-9 place-items-center rounded-full bg-[var(--brand-mint)] text-andma-brand">
                                                    <PortalIcon name="mail" className="size-4" />
                                                </span>
                                                <bdi dir="ltr" className="min-w-0 break-all">
                                                    {directorate.email}
                                                </bdi>
                                            </a>
                                        </li>
                                    ) : null}
                                    <li>
                                        <Link
                                            href={portalHref('contacts')}
                                            className="focus-ring andma-front-action flex min-h-12 items-center justify-between gap-3 rounded-[1.15rem] bg-andma-brand px-4 text-sm font-semibold text-white transition hover:bg-andma-brand-mid"
                                        >
                                            {t('contacts')}
                                            <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {related.length > 0 ? (
                <section
                    className="border-t border-[var(--brand-border)] bg-[var(--brand-bg)] py-16 sm:py-20"
                    aria-labelledby="related-heading"
                >
                    <div className={publicContainer}>
                        <p className="section-label">{ui.directorates}</p>
                        <h2
                            id="related-heading"
                            className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                        >
                            {c.related}
                        </h2>
                        <p className="mt-3 max-w-2xl text-base text-[var(--brand-muted)]">{c.relatedIntro}</p>
                        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((row) => (
                                <li key={row.id}>
                                    <Link
                                        href={directorateHref(row.slug)}
                                        className="andma-front-action focus-ring group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] transition duration-300 hover:-translate-y-0.5"
                                    >
                                        <div className="andma-front-media relative aspect-[16/9] overflow-hidden bg-[var(--brand-mint)]">
                                            <img
                                                src={directorateCover(row)}
                                                alt=""
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col p-5">
                                            <span className="flex items-start justify-between gap-3">
                                                <span className="text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                                    {localizedDirectorateName(row, locale)}
                                                </span>
                                                <PortalIcon
                                                    name="arrow"
                                                    className="mt-1 size-4 shrink-0 text-[var(--brand-accent)] transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                                />
                                            </span>
                                            {localizedDirectorateSummary(row, locale) ? (
                                                <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                    {localizedDirectorateSummary(row, locale)}
                                                </span>
                                            ) : null}
                                            <span className="mt-4 text-sm font-semibold text-andma-brand">
                                                {c.open}
                                            </span>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            ) : null}

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
