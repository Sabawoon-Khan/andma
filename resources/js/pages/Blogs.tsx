import { Head, Link, usePage } from '@inertiajs/react';

import { formatShortDate } from '../components/career';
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

export default function Blogs({ ui, posts }: { ui: UiCopy; posts: BlogPost[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <PublicLayout ui={ui} current="blogs">
            <Head title={ui.blogs} />
            <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)]">
                <div className={`${publicContainer} py-12 sm:py-16`}>
                    <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-andma-brand uppercase">
                        {ui.authority}
                    </p>
                    <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em] text-andma-ink">
                        {ui.blogs}
                    </h1>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-andma-ink-soft">{t('blogsHelp')}</p>
                </div>
            </section>

            <section className={`${publicContainer} py-10 sm:py-14`}>
                {posts.length === 0 ? (
                    <p className="text-sm text-andma-ink-soft">{t('blogsEmpty')}</p>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {posts.map((post) => {
                            const date = formatShortDate(post.published_on ?? post.created_at, locale);
                            return (
                                <Link
                                    key={post.id}
                                    href={`/blogs/${post.slug}`}
                                    className="group flex flex-col rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 transition hover:-translate-y-0.5 hover:border-andma-brand/25 hover:shadow-[0_24px_48px_-30px_rgba(15,76,129,0.35)]"
                                >
                                    {post.category ? (
                                        <span className="text-[0.68rem] font-semibold tracking-[0.12em] text-andma-brand uppercase">
                                            {post.category}
                                        </span>
                                    ) : null}
                                    <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink group-hover:text-andma-brand">
                                        {post.title}
                                    </h2>
                                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-andma-ink-soft">
                                        {post.summary || post.body}
                                    </p>
                                    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-andma-ink-soft">
                                        {post.author_name ? <span>{post.author_name}</span> : null}
                                        {post.author_name && date ? <span aria-hidden="true">·</span> : null}
                                        {date ? <time dateTime={post.published_on ?? post.created_at}>{date}</time> : null}
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
