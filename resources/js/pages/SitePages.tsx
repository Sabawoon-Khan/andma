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

export default function SitePages({ ui, pages }: { ui: UiCopy; pages: SitePage[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <PublicLayout ui={ui} current="pages">
            <Head title={ui.pages} />
            <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)]">
                <div className={`${publicContainer} py-12 sm:py-16`}>
                    <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-andma-brand uppercase">
                        {ui.authority}
                    </p>
                    <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em] text-andma-ink">
                        {ui.pages}
                    </h1>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-andma-ink-soft">{t('pagesHelp')}</p>
                </div>
            </section>

            <section className={`${publicContainer} py-10 sm:py-14`}>
                {pages.length === 0 ? (
                    <p className="text-sm text-andma-ink-soft">{t('pagesEmpty')}</p>
                ) : (
                    <div className="grid gap-4">
                        {pages.map((page) => (
                            <Link
                                key={page.id}
                                href={`/pages/${page.slug}`}
                                className="group rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 py-5 transition hover:border-andma-brand/25 hover:shadow-[0_18px_40px_-34px_rgba(15,40,80,0.45)]"
                            >
                                <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink group-hover:text-andma-brand">
                                    {page.title}
                                </h2>
                                {page.summary ? (
                                    <p className="mt-2 max-w-3xl text-sm leading-6 text-andma-ink-soft">
                                        {page.summary}
                                    </p>
                                ) : null}
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
