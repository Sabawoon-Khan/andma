import { Head, Link, router, usePage } from '@inertiajs/react';
import { FormEvent, useEffect, useState } from 'react';

import GetInTouchBand from '../components/GetInTouchBand';
import PortalIcon from '../components/PortalIcon';
import {
    catalogHref,
    formatNewsDate,
    newsImage,
    type NewsArticle,
} from '../components/news';
import { andmaSocial, portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type CategoryKey = 'all' | 'news' | 'announcements' | 'media' | 'publications';

type NewsMeta = {
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    category: string;
    q: string;
    counts: Record<string, number>;
};

function categoryLabel(category: string, t: ReturnType<typeof portalText>) {
    if (category === 'announcements') return t('newsFilterAnnouncements');
    if (category === 'media') return t('newsFilterMedia');
    if (category === 'publications') return t('newsFilterPublications');
    if (category === 'all') return t('newsFilterAll');
    return t('newsFilterNews');
}

function browse(params: { q?: string; category?: string; page?: number }) {
    if (params.category === 'announcements' || params.category === 'publications') {
        const query: Record<string, string> = {};
        if (params.q?.trim()) query.q = params.q.trim();
        router.get(`/${params.category}`, query, { preserveScroll: true, replace: true });
        return;
    }

    const query: Record<string, string> = {};
    if (params.q?.trim()) query.q = params.q.trim();
    if (params.category && params.category !== 'all') query.category = params.category;
    if (params.page && params.page > 1) query.page = String(params.page);
    router.get('/news', query, { preserveScroll: true, replace: true });
}

function NewsCard({
    article,
    locale,
    label,
    readLabel,
}: {
    article: NewsArticle;
    locale: SharedProps['locale'];
    label: string;
    readLabel: string;
}) {
    return (
        <Link
            href={catalogHref(article.category, article.slug)}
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
                    {label}
                    <span className="mx-2 text-[var(--brand-border-strong)]">·</span>
                    {formatNewsDate(article.published_on, locale)}
                </p>
                <h3 className="mt-2 text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-andma-ink transition-colors group-hover:text-[var(--brand-primary)]">
                    {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                    {article.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)]">
                    {readLabel}
                    <PortalIcon
                        name="arrow"
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                    />
                </span>
            </div>
        </Link>
    );
}

function NewsRow({
    article,
    locale,
    label,
    continueLabel,
}: {
    article: NewsArticle;
    locale: SharedProps['locale'];
    label: string;
    continueLabel: string;
}) {
    return (
        <Link
            href={catalogHref(article.category, article.slug)}
            className="andma-front-action focus-ring group grid gap-4 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-3 transition duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[var(--brand-border-strong)] hover:shadow-[0_16px_36px_-28px_rgba(26,35,64,0.45)] sm:grid-cols-[9.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:p-3.5"
        >
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[var(--brand-mint)] sm:aspect-auto sm:h-[5.5rem]">
                <img
                    src={newsImage(article.image)}
                    alt=""
                    className="size-full object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    loading="lazy"
                    draggable={false}
                />
            </div>
            <div className="min-w-0 pe-1">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--brand-mint)] px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.06em] text-[var(--brand-primary)] uppercase">
                        {label}
                    </span>
                    <span className="text-xs text-[var(--brand-muted)]">
                        {formatNewsDate(article.published_on, locale)}
                    </span>
                </div>
                <h3 className="mt-2 text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-andma-ink transition-colors group-hover:text-[var(--brand-primary)]">
                    {article.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                    {article.summary}
                </p>
            </div>
            <span className="hidden h-10 items-center gap-1.5 self-center rounded-full border border-[var(--brand-border)] px-3.5 text-sm font-semibold text-[var(--brand-primary)] transition group-hover:border-[var(--brand-primary)] group-hover:bg-[var(--brand-primary)] group-hover:text-white lg:inline-flex">
                {continueLabel}
                <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
            </span>
        </Link>
    );
}

export default function News({
    ui,
    articles,
    meta,
}: {
    ui: UiCopy;
    articles: NewsArticle[];
    meta: NewsMeta;
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const [search, setSearch] = useState(meta.q);
    const [view, setView] = useState<'grid' | 'list'>('grid');
    const category = (meta.category || 'all') as CategoryKey;

    useEffect(() => {
        setSearch(meta.q);
    }, [meta.q]);

    const isFirstPage = meta.page <= 1 && !meta.q && category === 'all';
    const featured = isFirstPage ? articles[0] : undefined;
    const rest = isFirstPage ? articles.slice(1) : articles;

    const filters: Array<{ key: CategoryKey; label: string; count: number }> = [
        { key: 'all', label: t('newsFilterAll'), count: meta.counts.all ?? meta.total },
        { key: 'news', label: t('newsFilterNews'), count: meta.counts.news ?? 0 },
        {
            key: 'announcements',
            label: t('newsFilterAnnouncements'),
            count: meta.counts.announcements ?? 0,
        },
        { key: 'media', label: t('newsFilterMedia'), count: meta.counts.media ?? 0 },
        {
            key: 'publications',
            label: t('newsFilterPublications'),
            count: meta.counts.publications ?? 0,
        },
    ];

    const onSearch = (event: FormEvent) => {
        event.preventDefault();
        browse({ q: search, category, page: 1 });
    };

    const pageHref = (page: number) => {
        const query = new URLSearchParams();
        if (meta.q.trim()) query.set('q', meta.q.trim());
        if (category !== 'all') query.set('category', category);
        if (page > 1) query.set('page', String(page));
        const qs = query.toString();
        return qs ? `/news?${qs}` : '/news';
    };

    return (
        <PublicLayout ui={ui} current="news">
            <Head title={`${ui.news} | ANDMA`} />

            <section className="border-b border-[var(--brand-border)] bg-[linear-gradient(180deg,var(--brand-cream)_0%,var(--brand-surface)_100%)]">
                <div
                    className={`${publicContainer} pt-[calc(var(--site-header-offset,7.75rem)+2.25rem)] pb-8 sm:pb-10`}
                >
                    <p className="text-sm font-semibold text-[var(--brand-primary)]">
                        {t('newsHubEyebrow')}
                    </p>
                    <h1 className="mt-2 max-w-[12ch] font-display text-[clamp(2.35rem,5vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-andma-ink">
                        {t('newsHubTitle')}
                    </h1>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--brand-muted)]">
                        {t('newsHubIntro')}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <form
                            onSubmit={onSearch}
                            className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-2 shadow-[0_10px_30px_-22px_rgba(56,80,160,0.45)]"
                            role="search"
                        >
                            <PortalIcon name="search" className="size-4 shrink-0 text-[var(--brand-primary)]" />
                            <label htmlFor="news-search" className="sr-only">
                                {t('search')}
                            </label>
                            <input
                                id="news-search"
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder={t('newsSearchPlaceholder')}
                                className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-andma-ink outline-none placeholder:text-[var(--brand-muted)]"
                            />
                            <button
                                type="submit"
                                className="focus-ring rounded-xl bg-[var(--brand-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-hover)] active:scale-[0.98]"
                            >
                                {t('search')}
                            </button>
                        </form>

                        <label className="relative block w-full sm:w-[15.5rem]">
                            <span className="sr-only">{t('newsFilterAll')}</span>
                            <select
                                value={category}
                                onChange={(event) =>
                                    browse({
                                        q: meta.q,
                                        category: event.target.value as CategoryKey,
                                        page: 1,
                                    })
                                }
                                className="focus-ring w-full appearance-none rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] py-3.5 pe-10 ps-4 text-sm font-semibold text-andma-ink shadow-[0_10px_30px_-22px_rgba(56,80,160,0.45)]"
                            >
                                {filters.map(({ key, label, count }) => (
                                    <option key={key} value={key}>
                                        {label} ({count})
                                    </option>
                                ))}
                            </select>
                            <svg
                                aria-hidden
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--brand-muted)]"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </label>
                    </div>
                </div>
            </section>

            <section className="bg-[var(--brand-cream)] pb-20 sm:pb-24">
                <div className="mx-auto w-full max-w-[92rem] px-5 pt-8 sm:px-6 sm:pt-10 lg:ps-8 lg:pe-5 xl:pe-6">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10 xl:gap-12">
                        <div className="min-w-0 flex-1">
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
                                <div className="flex items-center gap-3">
                                    <p className="text-sm text-[var(--brand-muted)]">
                                        {t('newsPage')} {meta.page}/{meta.last_page}
                                    </p>
                                    <div className="flex overflow-hidden rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)]">
                                        <button
                                            type="button"
                                            className={`focus-ring px-3 py-1.5 text-xs font-semibold ${
                                                view === 'grid'
                                                    ? 'bg-[var(--brand-primary)] text-white'
                                                    : 'text-[var(--brand-muted)]'
                                            }`}
                                            aria-pressed={view === 'grid'}
                                            onClick={() => setView('grid')}
                                        >
                                            {t('newsViewGrid')}
                                        </button>
                                        <button
                                            type="button"
                                            className={`focus-ring px-3 py-1.5 text-xs font-semibold ${
                                                view === 'list'
                                                    ? 'bg-[var(--brand-primary)] text-white'
                                                    : 'text-[var(--brand-muted)]'
                                            }`}
                                            aria-pressed={view === 'list'}
                                            onClick={() => setView('list')}
                                        >
                                            {t('newsViewList')}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {articles.length === 0 ? (
                                <p className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-8 text-[var(--brand-muted)]">
                                    {t('newsNoMatches')}
                                </p>
                            ) : (
                                <div className="space-y-8">
                                    {featured ? (
                                        <article className="overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[0_18px_40px_-28px_rgba(26,35,64,0.35)]">
                                            <div className="grid lg:grid-cols-12">
                                                <Link
                                                    href={catalogHref(featured.category, featured.slug)}
                                                    className="andma-front-action focus-ring group relative block overflow-hidden lg:col-span-7"
                                                >
                                                    <div className="aspect-[16/11] bg-[var(--brand-mint)] lg:aspect-auto lg:h-full lg:min-h-[22rem]">
                                                        <img
                                                            src={newsImage(featured.image)}
                                                            alt=""
                                                            className="size-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                                                            loading="eager"
                                                            draggable={false}
                                                        />
                                                    </div>
                                                </Link>
                                                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                                                    <p className="text-xs font-semibold tracking-[0.1em] text-[var(--brand-primary)] uppercase">
                                                        {t('newsFeatured')}
                                                        <span className="mx-2 text-[var(--brand-border-strong)]">/</span>
                                                        {categoryLabel(featured.category, t)}
                                                    </p>
                                                    <p className="mt-3 text-sm text-[var(--brand-muted)]">
                                                        {formatNewsDate(featured.published_on, locale)}
                                                    </p>
                                                    <h2 className="mt-3 font-display text-[clamp(1.45rem,2.8vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-andma-ink">
                                                        <Link
                                                            href={catalogHref(featured.category, featured.slug)}
                                                            className="andma-front-action focus-ring transition-colors hover:text-[var(--brand-primary)]"
                                                        >
                                                            {featured.title}
                                                        </Link>
                                                    </h2>
                                                    <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                                                        {featured.summary}
                                                    </p>
                                                    <Link
                                                        href={catalogHref(featured.category, featured.slug)}
                                                        className="andma-front-action focus-ring mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--brand-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-hover)] active:scale-[0.98]"
                                                    >
                                                        {t('newsReadStory')}
                                                        <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </article>
                                    ) : null}

                                    {rest.length > 0 ? (
                                        view === 'grid' ? (
                                            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                                {rest.map((article) => (
                                                    <li key={article.slug}>
                                                        <NewsCard
                                                            article={article}
                                                            locale={locale}
                                                            label={categoryLabel(article.category, t)}
                                                            readLabel={t('newsReadStory')}
                                                        />
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <ul className="grid gap-3">
                                                {rest.map((article) => (
                                                    <li key={article.slug}>
                                                        <NewsRow
                                                            article={article}
                                                            locale={locale}
                                                            label={categoryLabel(article.category, t)}
                                                            continueLabel={t('newsContinue')}
                                                        />
                                                    </li>
                                                ))}
                                            </ul>
                                        )
                                    ) : null}

                                    {meta.last_page > 1 ? (
                                        <nav
                                            aria-label={t('newsPage')}
                                            className="flex flex-wrap items-center justify-between gap-4 pt-2"
                                        >
                                            {meta.page > 1 ? (
                                                <Link
                                                    href={pageHref(meta.page - 1)}
                                                    className="andma-front-action focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-2 text-sm font-semibold text-andma-ink"
                                                    preserveScroll
                                                >
                                                    <PortalIcon name="arrow" className="size-4 rotate-180 rtl:rotate-0" />
                                                    {t('newsPrev')}
                                                </Link>
                                            ) : (
                                                <span />
                                            )}
                                            <div className="flex flex-wrap items-center gap-1">
                                                {Array.from({ length: meta.last_page }, (_, index) => index + 1)
                                                    .filter((page) => {
                                                        if (meta.last_page <= 7) return true;
                                                        return (
                                                            page === 1 ||
                                                            page === meta.last_page ||
                                                            Math.abs(page - meta.page) <= 1
                                                        );
                                                    })
                                                    .reduce<number[]>((acc, page, index, list) => {
                                                        if (index > 0 && page - list[index - 1] > 1) acc.push(-page);
                                                        acc.push(page);
                                                        return acc;
                                                    }, [])
                                                    .map((page) =>
                                                        page < 0 ? (
                                                            <span
                                                                key={`gap-${page}`}
                                                                className="px-1 text-[var(--brand-muted)]"
                                                            >
                                                                …
                                                            </span>
                                                        ) : (
                                                            <Link
                                                                key={page}
                                                                href={pageHref(page)}
                                                                preserveScroll
                                                                className={`focus-ring grid size-9 place-items-center rounded-full text-sm font-semibold ${
                                                                    page === meta.page
                                                                        ? 'bg-[var(--brand-primary)] text-white'
                                                                        : 'text-[var(--brand-muted)] hover:bg-[var(--brand-surface)] hover:text-andma-ink'
                                                                }`}
                                                                aria-current={page === meta.page ? 'page' : undefined}
                                                            >
                                                                {page}
                                                            </Link>
                                                        ),
                                                    )}
                                            </div>
                                            {meta.page < meta.last_page ? (
                                                <Link
                                                    href={pageHref(meta.page + 1)}
                                                    className="andma-front-action focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-2 text-sm font-semibold text-andma-ink"
                                                    preserveScroll
                                                >
                                                    {t('newsNext')}
                                                    <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                                                </Link>
                                            ) : (
                                                <span />
                                            )}
                                        </nav>
                                    ) : null}
                                </div>
                            )}
                        </div>

                        <aside className="w-full shrink-0 space-y-4 lg:sticky lg:top-[calc(var(--site-header-offset,7.75rem)+1rem)] lg:w-[17rem] lg:ms-auto xl:w-[18rem]">
                            <div className="overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)]">
                                <div className="border-b border-[var(--brand-border)] px-5 py-4">
                                    <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                                        {t('newsSidebarCategories')}
                                    </p>
                                </div>
                                <ul className="divide-y divide-[var(--brand-border)]">
                                    {filters.map(({ key, label, count }) => {
                                        const active = category === key;
                                        return (
                                            <li key={key}>
                                                <button
                                                    type="button"
                                                    className={`focus-ring flex w-full items-center justify-between gap-3 px-5 py-3.5 text-start text-sm font-semibold transition ${
                                                        active
                                                            ? 'bg-[var(--brand-mint)] text-[var(--brand-primary)]'
                                                            : 'text-andma-ink hover:bg-[var(--brand-cream)]'
                                                    }`}
                                                    aria-pressed={active}
                                                    onClick={() =>
                                                        browse({ q: meta.q, category: key, page: 1 })
                                                    }
                                                >
                                                    <span className="flex items-center gap-2.5">
                                                        <span
                                                            className={`size-1.5 rounded-full ${
                                                                active
                                                                    ? 'bg-[var(--brand-primary)]'
                                                                    : 'bg-[var(--brand-border-strong)]'
                                                            }`}
                                                            aria-hidden
                                                        />
                                                        {label}
                                                    </span>
                                                    <span
                                                        className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                                                            active
                                                                ? 'bg-[var(--brand-primary)] text-white'
                                                                : 'bg-[var(--brand-cream)] text-[var(--brand-muted)]'
                                                        }`}
                                                    >
                                                        {count}
                                                    </span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            <div className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5">
                                <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                                    {t('newsSidebarQuick')}
                                </p>
                                <ul className="mt-4 space-y-1">
                                    {(
                                        [
                                            { href: portalHref('warnings'), label: t('warnings'), icon: 'warning' as const },
                                            {
                                                href: portalHref('preparedness'),
                                                label: t('preparedness'),
                                                icon: 'shield' as const,
                                            },
                                            {
                                                href: portalHref('contacts'),
                                                label: t('contacts'),
                                                icon: 'phone' as const,
                                            },
                                            { href: portalHref('about'), label: ui.about, icon: 'overview' as const },
                                        ] as const
                                    ).map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                className="andma-front-action focus-ring flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-andma-ink transition hover:bg-[var(--brand-cream)]"
                                            >
                                                <PortalIcon
                                                    name={item.icon}
                                                    className="size-4 shrink-0 text-[var(--brand-primary)]"
                                                />
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5">
                                <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                                    {t('newsFollow')}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                                    {t('newsFollowIntro')}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {andmaSocial.map(({ label, href }) => (
                                        <a
                                            key={href}
                                            href={href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="andma-front-action focus-ring rounded-full border border-[var(--brand-border)] px-3 py-1.5 text-xs font-semibold text-andma-ink transition hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                                        >
                                            {label}
                                        </a>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl bg-[var(--brand-primary)] p-5 text-white">
                                <p className="text-xs font-semibold tracking-[0.12em] text-white/70 uppercase">
                                    {t('newsSidebarHelp')}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-white/85">{t('helpIntro')}</p>
                                <Link
                                    href={portalHref('contacts')}
                                    className="andma-front-action focus-ring mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--brand-surface)] px-4 py-2 text-sm font-semibold text-[var(--brand-primary)]"
                                >
                                    {t('contacts')}
                                    <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                </Link>
                            </div>
                        </aside>
                    </div>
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
