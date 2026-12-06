import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import { formatShortDate } from '../components/career';
import GetInTouchBand from '../components/GetInTouchBand';
import PortalIcon from '../components/PortalIcon';
import { andmaOfficial } from '../components/portal-media';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type BlogPost = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    body: string;
    cover_image: string | null;
    author_name: string | null;
    category: string | null;
    published_on: string | null;
    created_at: string;
};

const coverFallbacks = [
    andmaOfficial.photoField,
    andmaOfficial.heroEocOps,
    andmaOfficial.photoMeeting,
    andmaOfficial.heroAndmaBuilding,
    andmaOfficial.photoGallery1,
    andmaOfficial.bannerPortal,
] as const;

function blogCover(post: BlogPost, index: number) {
    return post.cover_image || coverFallbacks[index % coverFallbacks.length];
}

function blogExcerpt(post: BlogPost) {
    return post.summary || post.body;
}

function formatCategory(category: string | null) {
    if (!category) return null;
    return category.replace(/[_-]+/g, ' ');
}

function BlogMeta({
    post,
    locale,
}: {
    post: BlogPost;
    locale: SharedProps['locale'];
}) {
    const date = formatShortDate(post.published_on ?? post.created_at, locale);

    return (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--brand-muted)]">
            {post.author_name ? <span className="font-medium text-andma-ink/70">{post.author_name}</span> : null}
            {post.author_name && date ? <span aria-hidden>·</span> : null}
            {date ? (
                <time dateTime={post.published_on ?? post.created_at}>{date}</time>
            ) : null}
        </div>
    );
}

export default function Blogs({ ui, posts }: { ui: UiCopy; posts: BlogPost[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<string>('all');

    const categories = useMemo(() => {
        const counts = new Map<string, number>();
        for (const post of posts) {
            if (!post.category) continue;
            counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
        }
        return [...counts.entries()]
            .sort((a, b) => a[0].localeCompare(b[0]))
            .map(([value, count]) => ({ value, count }));
    }, [posts]);

    const filtered = useMemo(() => {
        const needle = query.trim().toLowerCase();
        return posts.filter((post) => {
            if (category !== 'all' && post.category !== category) return false;
            if (!needle) return true;
            return [post.title, post.summary ?? '', post.body, post.category ?? '', post.author_name ?? '']
                .join(' ')
                .toLowerCase()
                .includes(needle);
        });
    }, [posts, query, category]);

    const featured = filtered[0] ?? null;
    const rest = filtered.slice(1);

    return (
        <PublicLayout ui={ui} current="blogs">
            <Head title={`${ui.blogs} | ANDMA`} />

            <section className="relative overflow-hidden border-b border-[var(--brand-border)] bg-[var(--brand-surface)]">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(ellipse 48% 58% at 8% 12%, rgba(26,74,138,0.12), transparent 58%), radial-gradient(ellipse 36% 42% at 92% 18%, rgba(26,74,138,0.07), transparent 62%)',
                    }}
                />
                <div
                    className={`${publicContainer} relative pt-[calc(var(--site-header-offset,7.75rem)+1.75rem)] pb-12`}
                >
                    <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-[34rem]">
                            <p className="andma-enter section-label">{ui.authority}</p>
                            <h1 className="andma-enter mt-3 font-display text-[clamp(2.4rem,5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-andma-ink text-balance">
                                {ui.blogs}
                            </h1>
                            <p className="andma-enter-delay mt-4 text-[0.975rem] leading-relaxed text-[var(--brand-muted)]">
                                {t('blogsHelp')}
                            </p>
                            <div className="andma-enter-delay mt-7 flex flex-wrap gap-3">
                                <a
                                    href="#blog-stories"
                                    className="focus-ring btn-solid inline-flex min-h-11 items-center gap-2 px-5 text-sm"
                                >
                                    {t('newsLatest')}
                                    <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                                </a>
                                <Link
                                    href={portalHref('news')}
                                    className="focus-ring btn-ghost inline-flex min-h-11 items-center bg-white px-5 text-sm"
                                >
                                    {ui.news}
                                </Link>
                            </div>
                        </div>

                        <dl className="andma-enter-delay grid grid-cols-2 gap-3 sm:min-w-[16rem]">
                            <div className="rounded-2xl border border-[var(--brand-border)] bg-white/85 px-4 py-3 shadow-[0_16px_40px_-32px_rgba(13,47,91,0.45)]">
                                <dt className="text-[0.62rem] font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                    {t('newsLatest')}
                                </dt>
                                <dd className="mt-1 font-display text-[1.55rem] font-semibold tracking-[-0.03em] text-andma-brand tabular-nums">
                                    {posts.length}
                                </dd>
                            </div>
                            <div className="rounded-2xl border border-[var(--brand-border)] bg-white/85 px-4 py-3 shadow-[0_16px_40px_-32px_rgba(13,47,91,0.45)]">
                                <dt className="text-[0.62rem] font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                    {t('newsSidebarCategories')}
                                </dt>
                                <dd className="mt-1 font-display text-[1.55rem] font-semibold tracking-[-0.03em] text-andma-brand tabular-nums">
                                    {categories.length}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            <section
                id="blog-stories"
                className="scroll-mt-24 border-b border-[var(--brand-border)] bg-white py-12 sm:py-16"
            >
                <div className={publicContainer}>
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-xl">
                            <h2 className="font-display text-[clamp(1.55rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                                {t('newsLatest')}
                            </h2>
                            <p className="mt-2 text-sm text-[var(--brand-muted)]">
                                {filtered.length} {ui.blogs.toLowerCase()}
                            </p>
                        </div>

                        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
                            {categories.length > 0 ? (
                                <div
                                    className="flex gap-1.5 overflow-x-auto pb-1"
                                    role="tablist"
                                    aria-label={t('newsSidebarCategories')}
                                >
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={category === 'all'}
                                        onClick={() => setCategory('all')}
                                        className={`andma-front-action focus-ring inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                                            category === 'all'
                                                ? 'bg-andma-brand text-white'
                                                : 'border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-muted)] hover:text-andma-ink'
                                        }`}
                                    >
                                        {t('newsFilterAll')}
                                        <span
                                            className={`rounded-full px-1.5 py-0.5 text-[0.65rem] tabular-nums ${
                                                category === 'all'
                                                    ? 'bg-white/20 text-white'
                                                    : 'bg-white text-andma-brand'
                                            }`}
                                        >
                                            {posts.length}
                                        </span>
                                    </button>
                                    {categories.map((item) => {
                                        const active = category === item.value;
                                        return (
                                            <button
                                                key={item.value}
                                                type="button"
                                                role="tab"
                                                aria-selected={active}
                                                onClick={() => setCategory(item.value)}
                                                className={`andma-front-action focus-ring inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold capitalize transition ${
                                                    active
                                                        ? 'bg-andma-brand text-white'
                                                        : 'border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-muted)] hover:text-andma-ink'
                                                }`}
                                            >
                                                {formatCategory(item.value)}
                                                <span
                                                    className={`rounded-full px-1.5 py-0.5 text-[0.65rem] tabular-nums ${
                                                        active
                                                            ? 'bg-white/20 text-white'
                                                            : 'bg-white text-andma-brand'
                                                    }`}
                                                >
                                                    {item.count}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            ) : null}

                            <label className="flex min-w-[14rem] items-center gap-2 rounded-full bg-[var(--brand-surface)] px-3.5 py-2.5 ring-1 ring-[var(--brand-border)] transition-[box-shadow] focus-within:ring-andma-brand/40">
                                <span className="sr-only">{t('newsSearchPlaceholder')}</span>
                                <PortalIcon name="search" className="size-3.5 shrink-0 text-[var(--brand-muted)]" />
                                <input
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder={t('newsSearchPlaceholder')}
                                    className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--brand-muted)]"
                                />
                            </label>
                        </div>
                    </div>

                    {posts.length === 0 ? (
                        <div className="mt-10 border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 py-16 text-center">
                            <span className="inline-flex size-14 items-center justify-center rounded-full bg-white text-andma-brand">
                                <PortalIcon name="news" className="size-6" />
                            </span>
                            <p className="mt-5 font-display text-xl font-semibold text-andma-ink">
                                {t('blogsEmpty')}
                            </p>
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="mt-10 border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 py-14 text-center">
                            <p className="font-display text-xl font-semibold text-andma-ink">
                                {t('newsNoMatches')}
                            </p>
                            <button
                                type="button"
                                className="focus-ring mt-4 text-sm font-semibold text-andma-brand underline-offset-4 hover:underline"
                                onClick={() => {
                                    setQuery('');
                                    setCategory('all');
                                }}
                            >
                                {t('newsFilterAll')}
                            </button>
                        </div>
                    ) : (
                        <div className="mt-8 space-y-8">
                            {featured ? (
                                <Link
                                    href={`/blogs/${featured.slug}`}
                                    className="andma-front-action focus-ring group grid overflow-hidden border border-[var(--brand-border)] bg-white shadow-[0_40px_80px_-48px_rgba(13,47,91,0.4)] transition duration-300 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
                                >
                                    <div className="relative aspect-[16/11] overflow-hidden bg-[var(--brand-mint)] lg:aspect-auto lg:min-h-[22rem]">
                                        <img
                                            src={blogCover(featured, 0)}
                                            alt=""
                                            className="absolute inset-0 size-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                                            loading="eager"
                                            draggable={false}
                                        />
                                        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(13,47,91,0.35)_100%)] lg:hidden" />
                                    </div>
                                    <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-andma-brand/10 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-andma-brand uppercase">
                                                {t('newsFeatured')}
                                            </span>
                                            {featured.category ? (
                                                <span className="rounded-full bg-[var(--brand-surface)] px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                                                    {formatCategory(featured.category)}
                                                </span>
                                            ) : null}
                                        </div>
                                        <h2 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.35rem)] font-semibold tracking-[-0.035em] text-andma-ink transition-colors group-hover:text-andma-brand">
                                            {featured.title}
                                        </h2>
                                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-[0.975rem]">
                                            {blogExcerpt(featured)}
                                        </p>
                                        <div className="mt-5">
                                            <BlogMeta post={featured} locale={locale} />
                                        </div>
                                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-andma-brand">
                                            {t('newsReadStory')}
                                            <PortalIcon
                                                name="arrow"
                                                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                                            />
                                        </span>
                                    </div>
                                </Link>
                            ) : null}

                            {rest.length > 0 ? (
                                <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                    {rest.map((post, index) => (
                                        <li key={post.id}>
                                            <Link
                                                href={`/blogs/${post.slug}`}
                                                className="andma-front-action focus-ring group flex h-full flex-col overflow-hidden border border-[var(--brand-border)] bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_60px_-40px_rgba(13,47,91,0.45)]"
                                            >
                                                <div className="aspect-[16/10] overflow-hidden bg-[var(--brand-mint)]">
                                                    <img
                                                        src={blogCover(post, index + 1)}
                                                        alt=""
                                                        className="size-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                                                        loading="lazy"
                                                        draggable={false}
                                                    />
                                                </div>
                                                <div className="flex flex-1 flex-col p-5">
                                                    {post.category ? (
                                                        <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-andma-brand uppercase">
                                                            {formatCategory(post.category)}
                                                        </p>
                                                    ) : null}
                                                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink transition-colors group-hover:text-andma-brand">
                                                        {post.title}
                                                    </h3>
                                                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                        {blogExcerpt(post)}
                                                    </p>
                                                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--brand-border)] pt-4">
                                                        <BlogMeta post={post} locale={locale} />
                                                        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-andma-brand">
                                                            {t('newsContinue')}
                                                            <PortalIcon
                                                                name="arrow"
                                                                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </div>
                    )}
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
