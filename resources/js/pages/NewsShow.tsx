import { Head, Link, usePage } from '@inertiajs/react';

import GetInTouchBand from '../components/GetInTouchBand';
import PortalIcon from '../components/PortalIcon';
import {
    catalogHref,
    formatNewsDate,
    newsImage,
    youtubeEmbedUrl,
    type NewsArticle,
} from '../components/news';
import { andmaSocial, portalHref, portalText, type PortalSection } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

export default function NewsShow({
    ui,
    article,
    related,
    section = 'news',
    base_path = '/news',
}: {
    ui: UiCopy;
    article: NewsArticle;
    related: NewsArticle[];
    section?: string;
    base_path?: string;
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const embed = youtubeEmbedUrl(article.video_url);
    const hero = newsImage(article.image);
    const gallery = article.gallery.map(newsImage).filter((src) => src !== hero);
    const current = (
        section === 'announcements' || section === 'publications' ? section : 'news'
    ) as PortalSection;
    const backHref = base_path || portalHref(current);
    const backLabel =
        section === 'announcements'
            ? t('announcementsBack')
            : section === 'publications'
              ? t('publicationsBack')
              : t('newsBack');

    const categoryLabel = (() => {
        if (article.category === 'announcements') return t('newsFilterAnnouncements');
        if (article.category === 'media') return t('newsFilterMedia');
        if (article.category === 'publications') return t('newsFilterPublications');
        return t('newsFilterNews');
    })();

    return (
        <PublicLayout ui={ui} current={current}>
            <Head title={`${article.title} | ANDMA`} />

            <article>
                <header className="relative overflow-hidden bg-[linear-gradient(180deg,var(--brand-mint)_0%,var(--brand-surface)_70%)]">
                    <div
                        className={`${publicContainer} pt-[calc(var(--site-header-offset,7.75rem)+1.75rem)] pb-8 sm:pb-10`}
                    >
                        <Link
                            href={backHref}
                            className="andma-front-action focus-ring inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]"
                        >
                            <PortalIcon name="arrow" className="size-4 rotate-180 rtl:rotate-0" />
                            {backLabel}
                        </Link>

                        <div className="mt-8 grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
                            <div className="lg:col-span-6 xl:col-span-5">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                                    {categoryLabel}
                                </p>
                                <h1 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-andma-ink text-balance">
                                    {article.title}
                                </h1>
                                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--brand-muted)] sm:text-[1.0625rem]">
                                    {article.summary}
                                </p>
                                <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                                    <div>
                                        <dt className="text-[var(--brand-muted)]">{t('newsPublished')}</dt>
                                        <dd className="mt-1 font-semibold text-andma-ink">
                                            {formatNewsDate(article.published_on, locale)}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-[var(--brand-muted)]">{t('newsShare')}</dt>
                                        <dd className="mt-1 flex flex-wrap gap-3">
                                            {andmaSocial.slice(0, 3).map(({ label, href }) => (
                                                <a
                                                    key={href}
                                                    href={href}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="andma-front-action focus-ring font-semibold text-[var(--brand-primary)]"
                                                >
                                                    {label}
                                                </a>
                                            ))}
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            <div className="lg:col-span-6 xl:col-span-7">
                                <div className="aspect-[16/11] overflow-hidden bg-[var(--brand-mint)] shadow-[0_28px_60px_-36px_rgba(26,35,64,0.55)]">
                                    <img
                                        src={hero}
                                        alt=""
                                        className="size-full object-cover"
                                        loading="eager"
                                        draggable={false}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <section className="bg-[var(--brand-surface)] py-12 sm:py-16">
                    <div className={`${publicContainer} grid gap-12 lg:grid-cols-12 lg:gap-14`}>
                        <div className="lg:col-span-8">
                            <div className="space-y-5 text-[1.0625rem] leading-[1.75] text-[var(--brand-ink)] sm:text-lg sm:leading-[1.8]">
                                {article.body.map((paragraph) => (
                                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                                ))}
                            </div>

                            {embed ? (
                                <div className="mt-10 overflow-hidden bg-black">
                                    <div className="aspect-video">
                                        <iframe
                                            src={embed}
                                            title={article.title}
                                            className="size-full"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    </div>
                                </div>
                            ) : null}

                            {gallery.length > 0 ? (
                                <div className="mt-12">
                                    <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink">
                                        {t('newsGallery')}
                                    </h2>
                                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                                        {gallery.map((src) => (
                                            <li key={src} className="overflow-hidden bg-[var(--brand-mint)]">
                                                <img
                                                    src={src}
                                                    alt=""
                                                    className="aspect-[4/3] size-full object-cover"
                                                    loading="lazy"
                                                    draggable={false}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : null}

                            <div className="mt-12 flex flex-wrap gap-3 border-t border-[var(--brand-border)] pt-8">
                                {article.document_url ? (
                                    <a
                                        href={article.document_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="focus-ring btn-solid inline-flex min-h-11 items-center gap-2 px-5 text-sm"
                                    >
                                        {t('newsOpenPdf')}
                                    </a>
                                ) : null}
                                {article.source_url ? (
                                    <a
                                        href={article.source_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="focus-ring btn-ghost inline-flex min-h-11 items-center gap-2 bg-[var(--brand-cream)] px-5 text-sm"
                                    >
                                        {t('newsOriginal')}
                                        <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                                    </a>
                                ) : null}
                            </div>
                        </div>

                        <aside className="lg:col-span-4">
                            <div className="border border-[var(--brand-border)] bg-[var(--brand-cream)] p-6 sm:p-7 lg:sticky lg:top-[calc(var(--site-header-offset,7.75rem)+1rem)]">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                                    {t('newsFollow')}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                                    {t('newsFollowIntro')}
                                </p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {andmaSocial.map(({ label, href }) => (
                                        <a
                                            key={href}
                                            href={href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="andma-front-action focus-ring rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-3.5 py-2 text-xs font-semibold text-andma-ink transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                                        >
                                            {label}
                                        </a>
                                    ))}
                                </div>
                                <Link
                                    href={portalHref('contacts')}
                                    className="andma-front-action focus-ring mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]"
                                >
                                    {t('contacts')}
                                    <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </section>

                {related.length > 0 ? (
                    <section className="border-t border-[var(--brand-border)] bg-[var(--brand-cream)] py-14 sm:py-16">
                        <div className={publicContainer}>
                            <div className="flex items-end justify-between gap-4">
                                <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink sm:text-3xl">
                                    {t('newsRelated')}
                                </h2>
                                <Link
                                    href={backHref}
                                    className="andma-front-action focus-ring text-sm font-semibold text-[var(--brand-primary)]"
                                >
                                    {backLabel}
                                </Link>
                            </div>
                            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {related.map((item) => (
                                    <li key={item.slug}>
                                        <Link
                                            href={catalogHref(item.category, item.slug)}
                                            className="andma-front-action focus-ring group block"
                                        >
                                            <div className="aspect-[16/10] overflow-hidden bg-[var(--brand-surface)]">
                                                <img
                                                    src={newsImage(item.image)}
                                                    alt=""
                                                    className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                                    loading="lazy"
                                                    draggable={false}
                                                />
                                            </div>
                                            <p className="mt-4 text-[0.7rem] font-semibold tracking-[0.12em] text-[var(--brand-muted)] uppercase">
                                                {formatNewsDate(item.published_on, locale)}
                                            </p>
                                            <h3 className="mt-2 text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-andma-ink transition-colors group-hover:text-[var(--brand-primary)]">
                                                {item.title}
                                            </h3>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                ) : null}
            </article>

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
