import { Head, Link, usePage } from '@inertiajs/react';

import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { LocaleCode, SharedProps, UiCopy } from '../types/page';

interface LibraryPage {
    title: string;
    source: string;
    locale: LocaleCode;
    html?: string;
    kind?: 'document' | 'video' | 'gallery' | 'empty' | 'unavailable';
    images?: string[];
    alternates?: Partial<Record<LocaleCode, string>>;
    alternateTitles?: Partial<Record<LocaleCode, string>>;
}

const languageNames = { en: 'English', dr: 'دری', ps: 'پښتو' };

export default function PublicLibrary({ page, ui }: { page: LibraryPage; ui: UiCopy }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const title = page.alternateTitles?.[locale] ?? page.title;
    const contentLanguage = page.locale === 'dr' ? 'fa-AF' : page.locale;
    const contentDirection = page.locale === 'en' ? 'ltr' : 'rtl';
    const sourceUrl = new URL(page.source);
    const videoId = page.kind === 'video' ? (sourceUrl.searchParams.get('v') ?? sourceUrl.pathname.slice(1)) : '';
    const pdf =
        page.kind === 'document' &&
        sourceUrl.hostname === 'andma.gov.af' &&
        sourceUrl.pathname.toLowerCase().endsWith('.pdf');
    const embeddedVideo = /^[\w-]{11}$/.test(videoId);

    return (
        <PublicLayout ui={ui}>
            <Head title={`${title} | ANDMA`} />
            <div className="public-page-hero">
                <div className={`${publicContainer} py-8 sm:py-12`}>
                    <Link
                        href={portalHref('news')}
                        className="andma-front-action public-link mb-4 inline-flex min-h-11 items-center gap-2 text-sm"
                    >
                        <PortalIcon name="arrow" className="size-4 rotate-180 rtl:rotate-0" />
                        {ui.news}
                    </Link>
                    <h1
                        lang={contentLanguage}
                        dir={contentDirection}
                        className="max-w-4xl font-display text-3xl leading-tight font-medium break-words text-andma-brand-deep sm:text-5xl"
                    >
                        {title}
                    </h1>
                    {Object.keys(page.alternates ?? {}).length > 1 && (
                        <nav aria-label={t('languages')} className="mt-4 flex flex-wrap gap-2">
                            {Object.entries(page.alternates ?? {}).map(([language, href]) => (
                                <Link
                                    key={language}
                                    href={href}
                                    lang={language === 'dr' ? 'fa-AF' : language}
                                    aria-current={language === page.locale ? 'page' : undefined}
                                    className="andma-front-action inline-flex min-h-11 items-center rounded-lg border border-andma-line bg-[var(--brand-surface)] px-3 text-sm font-semibold text-andma-brand-deep"
                                >
                                    {languageNames[language as LocaleCode]}
                                </Link>
                            ))}
                        </nav>
                    )}
                </div>
            </div>

            <div className={`${publicContainer} py-8 sm:py-12`}>
                <div className="public-panel p-5 sm:p-8">
                    {page.html && (
                        <article
                            lang={contentLanguage}
                            dir={contentDirection}
                            className="andma-library-content"
                            dangerouslySetInnerHTML={{ __html: page.html }}
                        />
                    )}
                    {pdf && (
                        <iframe
                            className="h-[70svh] min-h-96 w-full rounded-lg border border-andma-line"
                            src={page.source}
                            title={title}
                            loading="lazy"
                        />
                    )}
                    {embeddedVideo && (
                        <iframe
                            className="aspect-video w-full rounded-lg"
                            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                            title={title}
                            loading="lazy"
                            allowFullScreen
                        />
                    )}
                    {page.images && (
                        <div className="grid gap-4 sm:grid-cols-2">
                            {page.images.map((src) => (
                                <a key={src} href={src} className="andma-front-action block rounded-lg">
                                    <img src={src} alt={title} loading="lazy" className="h-auto w-full rounded-lg" />
                                </a>
                            ))}
                        </div>
                    )}
                    {page.kind === 'empty' && <p>{t('resourceEmpty')}</p>}
                    {page.kind === 'unavailable' && <p>{t('resourceUnavailable')}</p>}
                    <a
                        href={page.source}
                        className="andma-front-action mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-andma-line px-4 text-sm font-bold text-andma-brand"
                    >
                        {t(
                            page.kind === 'document'
                                ? 'openDocument'
                                : page.kind === 'video'
                                  ? 'watchVideo'
                                  : 'originalPublication',
                        )}
                        <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                    </a>
                </div>
            </div>
        </PublicLayout>
    );
}
