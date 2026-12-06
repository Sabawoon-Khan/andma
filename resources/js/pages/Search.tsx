import { Head, Link, router, usePage } from '@inertiajs/react';
import { FormEvent, useMemo, useState } from 'react';

import LibraryLink from '../components/LibraryLink';
import PortalIcon from '../components/PortalIcon';
import { portalText } from '../components/portal-copy';
import { searchPortal, type SearchHit } from '../components/portal-search';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type NewsHit = {
    id: string;
    title: string;
    body: string;
    href: string;
    category: string;
};

type SearchProps = {
    q: string;
    ui: UiCopy;
    newsHits?: NewsHit[];
};

export default function Search({ q, ui, newsHits = [] }: SearchProps) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const [value, setValue] = useState(q);

    const results = useMemo(() => {
        const portal = searchPortal(locale, q);
        const news: SearchHit[] = newsHits.map((hit) => ({
            id: hit.id,
            title: hit.title,
            body: hit.body,
            href: hit.href,
        }));
        const seen = new Set<string>();
        return [...news, ...portal].filter((hit) => {
            if (seen.has(hit.id)) return false;
            seen.add(hit.id);
            return true;
        });
    }, [locale, newsHits, q]);

    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        router.get('/search', { q: value.trim() }, { preserveScroll: true, replace: true });
    };

    return (
        <PublicLayout ui={ui}>
            <Head title={t('searchResults')} />

            <section className="scroll-mt-24 bg-[linear-gradient(180deg,var(--brand-mint)_0%,var(--brand-cream)_55%,var(--brand-surface)_100%)] py-16 sm:py-24">
                <div className={publicContainer}>
                    <div className="max-w-3xl">
                        <p className="text-[0.75rem] font-semibold tracking-[0.04em] text-[var(--brand-accent)]">
                            {t('search')}
                        </p>
                        <h1 className="mt-3 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                            {t('searchResults')}
                        </h1>

                        <form
                            onSubmit={onSubmit}
                            className="mt-8 flex items-center gap-3 border border-[var(--brand-border)] bg-[var(--brand-surface)] p-2 ps-4"
                            role="search"
                        >
                            <label htmlFor="portal-search" className="sr-only">
                                {t('search')}
                            </label>
                            <PortalIcon name="search" className="size-4 shrink-0 text-[var(--brand-primary)]" />
                            <input
                                id="portal-search"
                                type="search"
                                value={value}
                                onChange={(event) => setValue(event.target.value)}
                                placeholder={t('searchPlaceholder')}
                                className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-andma-ink outline-none placeholder:text-[var(--brand-muted)] sm:text-base"
                                autoFocus
                            />
                            <button type="submit" className="focus-ring btn-solid px-5 py-2.5 text-sm">
                                {t('search')}
                            </button>
                        </form>
                    </div>

                    <div className="mt-12">
                        {!q.trim() ? (
                            <p className="max-w-xl text-[var(--brand-muted)]">{t('searchEmpty')}</p>
                        ) : results.length === 0 ? (
                            <p className="max-w-xl text-[var(--brand-muted)]">{t('searchNoResults')}</p>
                        ) : (
                            <>
                                <p className="text-sm text-[var(--brand-muted)]">
                                    {results.length} {t('searchCount')}
                                    {' · '}
                                    <span className="font-medium text-andma-ink">“{q.trim()}”</span>
                                </p>
                                <ul className="mt-5 grid gap-3 md:grid-cols-2">
                                    {results.map((hit) => {
                                        const className =
                                            'andma-front-action focus-ring group block border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--brand-border-strong)]';
                                        const body = (
                                            <>
                                                <span className="flex items-start justify-between gap-3">
                                                    <span className="text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                                        {hit.title}
                                                    </span>
                                                    <PortalIcon
                                                        name="arrow"
                                                        className="mt-1 size-4 shrink-0 text-[var(--brand-accent)] opacity-0 transition group-hover:opacity-100 rtl:rotate-180"
                                                    />
                                                </span>
                                                <span className="mt-2 block text-sm leading-relaxed text-[var(--brand-muted)]">
                                                    {hit.body}
                                                </span>
                                            </>
                                        );

                                        return (
                                            <li key={hit.id}>
                                                {hit.external ? (
                                                    <LibraryLink href={hit.href} className={className}>
                                                        {body}
                                                    </LibraryLink>
                                                ) : (
                                                    <Link href={hit.href} className={className}>
                                                        {body}
                                                    </Link>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
