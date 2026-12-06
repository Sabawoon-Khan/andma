import { Head, Link, usePage } from '@inertiajs/react';

import { formatShortDate } from '../components/career';
import { portalText } from '../components/portal-copy';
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

function splitBlocks(text: string) {
    return text
        .split(/\n+/)
        .map((block) => block.trim())
        .filter(Boolean);
}

export default function BlogShow({
    ui,
    post,
    related,
}: {
    ui: UiCopy;
    post: BlogPost;
    related: BlogPost[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const date = formatShortDate(post.published_on ?? post.created_at, locale);
    const blocks = splitBlocks(post.body);

    return (
        <PublicLayout ui={ui} current="blogs">
            <Head title={post.title} />
            <article>
                <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)]">
                    <div className={`${publicContainer} max-w-3xl py-12 sm:py-16`}>
                        <Link
                            href="/blogs"
                            className="text-sm font-semibold text-andma-brand hover:underline"
                        >
                            {t('blogsBack')}
                        </Link>
                        {post.category ? (
                            <p className="mt-5 text-[0.7rem] font-semibold tracking-[0.14em] text-andma-brand uppercase">
                                {post.category}
                            </p>
                        ) : null}
                        <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em] text-andma-ink">
                            {post.title}
                        </h1>
                        {post.summary ? (
                            <p className="mt-4 text-base leading-7 text-andma-ink-soft">{post.summary}</p>
                        ) : null}
                        <div className="mt-5 flex flex-wrap gap-2 text-sm text-andma-ink-soft">
                            {post.author_name ? <span>{post.author_name}</span> : null}
                            {post.author_name && date ? <span aria-hidden="true">·</span> : null}
                            {date ? <time dateTime={post.published_on ?? post.created_at}>{date}</time> : null}
                        </div>
                    </div>
                </section>

                {post.cover_image ? (
                    <div className={`${publicContainer} max-w-4xl pt-8`}>
                        <img
                            src={post.cover_image}
                            alt=""
                            className="aspect-[16/9] w-full rounded-2xl object-cover"
                        />
                    </div>
                ) : null}

                <div className={`${publicContainer} max-w-3xl py-10 sm:py-14`}>
                    <div className="grid gap-5 text-base leading-8 text-andma-ink">
                        {blocks.map((block) => (
                            <p key={block}>{block}</p>
                        ))}
                    </div>
                </div>
            </article>

            {related.length > 0 ? (
                <section className="border-t border-[var(--brand-border)] bg-[var(--brand-cream)]">
                    <div className={`${publicContainer} py-10 sm:py-12`}>
                        <div className="mb-5 flex items-end justify-between gap-3">
                            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">
                                {t('blogsRelated')}
                            </h2>
                            <Link href="/blogs" className="text-sm font-semibold text-andma-brand hover:underline">
                                {ui.blogs}
                            </Link>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                            {related.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/blogs/${item.slug}`}
                                    className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 transition hover:border-andma-brand/25"
                                >
                                    <h3 className="font-semibold tracking-[-0.02em] text-andma-ink">{item.title}</h3>
                                    <p className="mt-2 line-clamp-2 text-sm text-andma-ink-soft">
                                        {item.summary || item.body}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}
        </PublicLayout>
    );
}
