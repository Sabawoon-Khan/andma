import { Head, Link, usePage } from '@inertiajs/react';

import { portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type SitePage = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    body: string;
    sort_order: number;
};

function splitBlocks(text: string) {
    return text
        .split(/\n+/)
        .map((block) => block.trim())
        .filter(Boolean);
}

export default function SitePageShow({
    ui,
    page,
    related,
}: {
    ui: UiCopy;
    page: SitePage;
    related: SitePage[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const blocks = splitBlocks(page.body);

    return (
        <PublicLayout ui={ui} current="pages">
            <Head title={page.title} />
            <article>
                <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)]">
                    <div className={`${publicContainer} max-w-3xl py-12 sm:py-16`}>
                        <Link href="/pages" className="text-sm font-semibold text-andma-brand hover:underline">
                            {t('pagesBack')}
                        </Link>
                        <p className="mt-5 text-[0.7rem] font-semibold tracking-[0.14em] text-andma-brand uppercase">
                            {ui.pages}
                        </p>
                        <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em] text-andma-ink">
                            {page.title}
                        </h1>
                        {page.summary ? (
                            <p className="mt-4 text-base leading-7 text-andma-ink-soft">{page.summary}</p>
                        ) : null}
                    </div>
                </section>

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
                        <h2 className="mb-5 font-display text-2xl font-semibold tracking-[-0.03em]">
                            {t('pagesRelated')}
                        </h2>
                        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                            {related.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/pages/${item.slug}`}
                                    className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-5 py-4 font-semibold text-andma-ink transition hover:border-andma-brand/25 hover:text-andma-brand"
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}
        </PublicLayout>
    );
}
