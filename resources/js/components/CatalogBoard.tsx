import { FormEvent, useEffect, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';

import GetInTouchBand from './GetInTouchBand';
import PortalIcon from './PortalIcon';
import {
    catalogHref,
    formatNewsDate,
    newsImage,
    type BoardSection,
    type CatalogMeta,
    type NewsArticle,
} from './news';
import { portalHref, portalText } from './portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

const boardCopy = {
    announcements: {
        title: 'announcements' as const,
        eyebrow: 'announcementsEyebrow' as const,
        heading: 'announcementsTitle' as const,
        intro: 'announcementsIntro' as const,
        empty: 'announcementsEmpty' as const,
        placeholder: 'announcementsSearchPlaceholder' as const,
        label: 'newsFilterAnnouncements' as const,
    },
    publications: {
        title: 'publications' as const,
        eyebrow: 'publicationsEyebrow' as const,
        heading: 'publicationsTitle' as const,
        intro: 'publicationsIntro' as const,
        empty: 'publicationsEmpty' as const,
        placeholder: 'publicationsSearchPlaceholder' as const,
        label: 'newsFilterPublications' as const,
    },
};

function browse(section: BoardSection, params: { q?: string; page?: number }) {
    const query: Record<string, string> = {};
    if (params.q?.trim()) query.q = params.q.trim();
    if (params.page && params.page > 1) query.page = String(params.page);
    router.get(`/${section}`, query, { preserveScroll: true, replace: true });
}

export default function CatalogBoard({
    section,
    ui,
    articles,
    meta,
}: {
    section: BoardSection;
    ui: UiCopy;
    articles: NewsArticle[];
    meta: CatalogMeta;
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const copy = boardCopy[section];
    const [search, setSearch] = useState(meta.q);

    useEffect(() => {
        setSearch(meta.q);
    }, [meta.q]);

    const onSearch = (event: FormEvent) => {
        event.preventDefault();
        browse(section, { q: search, page: 1 });
    };

    const pageHref = (page: number) => {
        const query = new URLSearchParams();
        if (meta.q.trim()) query.set('q', meta.q.trim());
        if (page > 1) query.set('page', String(page));
        const qs = query.toString();
        return qs ? `/${section}?${qs}` : `/${section}`;
    };

    return (
        <PublicLayout ui={ui} current={section}>
            <Head title={`${ui[copy.title]} | ANDMA`} />

            <section className="border-b border-[var(--brand-border)] bg-[linear-gradient(180deg,var(--brand-cream)_0%,var(--brand-surface)_100%)]">
                <div
                    className={`${publicContainer} pt-[calc(var(--site-header-offset,7.75rem)+2.25rem)] pb-8 sm:pb-10`}
                >
                    <p className="text-sm font-semibold text-[var(--brand-primary)]">{t(copy.eyebrow)}</p>
                    <h1 className="mt-2 max-w-[14ch] font-display text-[clamp(2.35rem,5vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-andma-ink">
                        {t(copy.heading)}
                    </h1>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--brand-muted)]">
                        {t(copy.intro)}
                    </p>

                    <form
                        onSubmit={onSearch}
                        className="mt-8 flex min-w-0 max-w-2xl items-center gap-2 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-2 shadow-[0_10px_30px_-22px_rgba(56,80,160,0.45)]"
                        role="search"
                    >
                        <PortalIcon name="search" className="size-4 shrink-0 text-[var(--brand-primary)]" />
                        <label htmlFor={`${section}-search`} className="sr-only">
                            {t('search')}
                        </label>
                        <input
                            id={`${section}-search`}
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder={t(copy.placeholder)}
                            className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-andma-ink outline-none placeholder:text-[var(--brand-muted)]"
                        />
                        <button
                            type="submit"
                            className="focus-ring rounded-xl bg-[var(--brand-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-hover)] active:scale-[0.98]"
                        >
                            {t('search')}
                        </button>
                    </form>
                </div>
            </section>

            <section className="bg-[var(--brand-cream)] py-12 sm:py-16">
                <div className={publicContainer}>
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-[var(--brand-muted)]">
                            {t('newsShowing')}{' '}
                            <span className="font-semibold text-andma-ink">{articles.length}</span>{' '}
                            {t('newsOf')}{' '}
                            <span className="font-semibold text-andma-ink">{meta.total}</span>
                            {meta.q ? (
                                <>
                                    {' · '}
                                    <span className="font-medium text-andma-ink">“{meta.q}”</span>
                                </>
                            ) : null}
                        </p>
                        <p className="text-sm text-[var(--brand-muted)]">
                            {t('newsPage')} {meta.page}/{meta.last_page}
                        </p>
                    </div>

                    {articles.length === 0 ? (
                        <p className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-5 py-10 text-sm text-[var(--brand-muted)]">
                            {t(copy.empty)}
                        </p>
                    ) : (
                        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {articles.map((article) => (
                                <li key={article.slug}>
                                    <Link
                                        href={catalogHref(section, article.slug)}
                                        className="andma-front-action focus-ring group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] transition duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[var(--brand-border-strong)] hover:shadow-[0_18px_40px_-28px_rgba(26,35,64,0.45)]"
                                    >
                                        <div className="aspect-[16/10] overflow-hidden bg-[var(--brand-mint)]">
                                            <img
                                                src={newsImage(article.image)}
                                                alt=""
                                                className="size-full object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                                                loading="lazy"
                                                draggable={false}
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col p-5">
                                            <p className="text-[0.7rem] font-semibold tracking-[0.08em] text-[var(--brand-muted)] uppercase">
                                                {t(copy.label)}
                                                <span className="mx-2 text-[var(--brand-border-strong)]">·</span>
                                                {formatNewsDate(article.published_on, locale)}
                                            </p>
                                            <h2 className="mt-2 text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-andma-ink transition-colors group-hover:text-[var(--brand-primary)]">
                                                {article.title}
                                            </h2>
                                            <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                {article.summary}
                                            </p>
                                            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)]">
                                                {article.document_url ? t('newsOpenPdf') : t('newsContinue')}
                                                <PortalIcon
                                                    name="arrow"
                                                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}

                    {meta.last_page > 1 ? (
                        <nav
                            className="mt-10 flex flex-wrap items-center justify-center gap-2"
                            aria-label={t('newsPage')}
                        >
                            {Array.from({ length: meta.last_page }, (_, index) => index + 1).map((page) => (
                                <Link
                                    key={page}
                                    href={pageHref(page)}
                                    className={`focus-ring inline-flex size-10 items-center justify-center rounded-full text-sm font-semibold ${
                                        page === meta.page
                                            ? 'bg-[var(--brand-primary)] text-white'
                                            : 'border border-[var(--brand-border)] bg-[var(--brand-surface)] text-andma-ink hover:border-[var(--brand-primary)]'
                                    }`}
                                    aria-current={page === meta.page ? 'page' : undefined}
                                >
                                    {page}
                                </Link>
                            ))}
                        </nav>
                    ) : null}
                </div>
            </section>

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
