import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';

import emblem from '../../images/andma-web/andma-logo-nav.png';
import PortalIcon from '../components/PortalIcon';
import PublicHeader from '../components/PublicHeader';
import { andmaSocial, portalHref, portalText, type PortalSection } from '../components/portal-copy';
import type { LocaleCode, SharedProps, UiCopy } from '../types/page';

function FooterNewsletter({ locale }: { locale: LocaleCode }) {
    const t = portalText(locale);
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);

    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        const value = email.trim();
        if (!value) return;
        window.location.href = `mailto:info@andma.gov.af?subject=${encodeURIComponent(
            'Newsletter signup',
        )}&body=${encodeURIComponent(`Please add me to the ANDMA newsletter: ${value}`)}`;
        setSent(true);
    };

    return (
        <form onSubmit={onSubmit} className="mt-4">
            <label htmlFor="footer-newsletter" className="sr-only">
                {t('footerNewsletter')}
            </label>
            <div className="flex items-center rounded-full bg-white p-1 ps-4">
                <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t('footerNewsletterPlaceholder')}
                    className="min-w-0 flex-1 bg-transparent text-sm text-andma-ink outline-none placeholder:text-neutral-400"
                />
                <button
                    type="submit"
                    className="focus-ring andma-front-action flex size-9 shrink-0 items-center justify-center rounded-full bg-[#15244f] text-white transition hover:bg-andma-brand active:scale-95"
                    aria-label={t('footerNewsletterSubmit')}
                >
                    <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                </button>
            </div>
            {sent ? (
                <p className="mt-2 text-xs text-white/45" role="status">
                    {t('footerNewsletterSent')}
                </p>
            ) : null}
        </form>
    );
}

const languages = [
    { code: 'en', label: 'EN' },
    { code: 'dr', label: 'دری' },
    { code: 'ps', label: 'پښتو' },
] as const;

export const publicContainer = 'mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8';

const socialIcons: Record<(typeof andmaSocial)[number]['label'], ReactNode> = {
    Facebook: (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
            <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1Z" />
        </svg>
    ),
    X: (
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
            <path d="M17.5 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.3l4.4 5.8L17.5 3Zm-1.1 16.2h1.7L7.7 4.7H5.9l10.5 14.5Z" />
        </svg>
    ),
    Instagram: (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
        </svg>
    ),
    YouTube: (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
            <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
        </svg>
    ),
};

export default function PublicLayout({
    children,
    ui,
    current,
}: {
    children: ReactNode;
    ui: UiCopy;
    current?: PortalSection;
}) {
    const {
        props: { locale, dir },
        url,
    } = usePage<SharedProps>();
    const t = portalText(locale);
    const path = url.split(/[?#]/, 1)[0];

    useEffect(() => {
        document.documentElement.lang = locale === 'dr' ? 'fa-AF' : locale;
        document.documentElement.dir = dir;
    }, [locale, dir]);

    const footerSafety = [
        { label: ui.home, href: '/' },
        { label: t('warnings'), href: portalHref('warnings') },
        { label: ui.incidents, href: portalHref('incidents') },
        { label: t('risk'), href: portalHref('risk') },
        { label: t('preparedness'), href: portalHref('preparedness') },
        { label: ui.hazards, href: portalHref('hazards') },
    ];
    const footerUpdates = [
        { label: ui.news, href: portalHref('news') },
        { label: ui.announcements, href: portalHref('announcements') },
        { label: ui.publications, href: portalHref('publications') },
        { label: ui.gallery, href: portalHref('gallery') },
    ];
    const footerAuthority = [
        { label: ui.about, href: portalHref('about') },
        { label: ui.directorates, href: portalHref('directorates') },
        { label: ui.careers, href: portalHref('careers') },
        { label: ui.partners, href: portalHref('partners') },
        { label: ui.volunteers, href: portalHref('volunteers') },
        { label: t('contacts'), href: portalHref('contacts') },
    ];

    const localeHref = (code: string) => {
        if (
            (path.startsWith('/directorates/') && path !== '/directorates') ||
            (path.startsWith('/careers/') && path !== '/careers') ||
            (path.startsWith('/opportunities/') && path !== '/opportunities') ||
            (path.startsWith('/partners/') && path !== '/partners') ||
            (path.startsWith('/news/') && path !== '/news') ||
            (path.startsWith('/announcements/') && path !== '/announcements') ||
            (path.startsWith('/publications/') && path !== '/publications') ||
            (path.startsWith('/blogs/') && path !== '/blogs') ||
            (path.startsWith('/gallery/') && path !== '/gallery') ||
            (path.startsWith('/hazards/') && path !== '/hazards') ||
            (path.startsWith('/warnings/') && path !== '/warnings')
        ) {
            return `/locale/${code}${path}`;
        }
        return current ? `/locale/${code}/${current}` : `/locale/${code}`;
    };

    return (
        <div className="page-aura flex min-h-screen flex-col text-andma-ink" dir={dir}>
            <a
                href="#main"
                className="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[110] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
            >
                {t('skip')}
            </a>

            <PublicHeader ui={ui} current={current} />

            <main id="main" tabIndex={-1} className="flex-1">
                {children}
            </main>

            <footer className="bg-[#15244f] text-white">
                <div className={`${publicContainer} py-14 sm:py-16 lg:py-20`}>
                    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-3">
                            <Link
                                href="/"
                                className="focus-ring andma-front-action inline-flex items-center gap-3.5 rounded-full text-white"
                            >
                                <span className="grid size-14 place-items-center rounded-full bg-white p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] sm:size-16">
                                    <img
                                        src={emblem}
                                        width="64"
                                        height="64"
                                        alt=""
                                        className="size-12 rounded-full sm:size-14"
                                    />
                                </span>
                                <span>
                                    <span
                                        lang="en"
                                        className="block font-display text-xl font-semibold tracking-tight sm:text-2xl"
                                    >
                                        ANDMA
                                    </span>
                                    <span className="mt-1 block max-w-[11rem] text-xs leading-snug text-white/50">
                                        {t('footerIdentity')}
                                    </span>
                                </span>
                            </Link>

                            <p className="mt-8 text-base font-medium text-white">{t('footerConnect')}</p>
                            <a
                                href="mailto:info@andma.gov.af"
                                className="focus-ring andma-front-action mt-2 block text-sm text-white/55 transition hover:text-white"
                            >
                                <bdi dir="ltr">info@andma.gov.af</bdi>
                            </a>
                            <p className="mt-1 text-sm text-white/55">
                                {ui.cityLine} · <bdi dir="ltr">+93 20 252 7375</bdi>
                            </p>

                            <ul className="mt-5 flex flex-wrap gap-2">
                                {andmaSocial.map(({ label, href }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="andma-front-action focus-ring inline-flex size-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-white/30 hover:text-white"
                                            aria-label={label}
                                        >
                                            {socialIcons[label]}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
                            <nav aria-label={t('navSafety')}>
                                <p className="text-sm font-semibold text-white">{t('navSafety')}</p>
                                <ul className="mt-4 space-y-2.5">
                                    {footerSafety.map(({ label, href }) => (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                className="focus-ring andma-front-action rounded text-sm text-white/55 transition hover:text-white"
                                            >
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <nav aria-label={t('navUpdates')}>
                                <p className="text-sm font-semibold text-white">{t('navUpdates')}</p>
                                <ul className="mt-4 space-y-2.5">
                                    {footerUpdates.map(({ label, href }) => (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                className="focus-ring andma-front-action rounded text-sm text-white/55 transition hover:text-white"
                                            >
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <nav aria-label={t('navAuthority')} className="col-span-2 sm:col-span-1">
                                <p className="text-sm font-semibold text-white">{t('navAuthority')}</p>
                                <ul className="mt-4 space-y-2.5">
                                    {footerAuthority.map(({ label, href }) => (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                className="focus-ring andma-front-action rounded text-sm text-white/55 transition hover:text-white"
                                            >
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>

                        <div className="lg:col-span-4">
                            <p className="text-base font-medium text-white">{t('footerNewsletter')}</p>
                            <p className="mt-2 text-sm leading-relaxed text-white/50">{t('slogan')}</p>
                            <FooterNewsletter locale={locale} />

                            <p className="mt-8 text-base font-medium text-white">{t('languages')}</p>
                            <nav
                                aria-label={t('languages')}
                                className="mt-3 inline-flex items-center rounded-full border border-white/15 bg-white/5 p-1"
                            >
                                {languages.map(({ code, label }) => (
                                    <Link
                                        key={code}
                                        href={localeHref(code)}
                                        lang={code === 'dr' ? 'fa-AF' : code}
                                        aria-current={code === locale ? 'true' : undefined}
                                        className={`andma-front-action focus-ring rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                                            code === locale
                                                ? 'bg-white text-[#15244f]'
                                                : 'text-white/60 hover:text-white'
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>

                    <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
                        <p lang="en">© {new Date().getFullYear()} ANDMA · Kabul</p>
                        <p>Photos: andma.gov.af · EOC: FEMA · Demo hazards</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
