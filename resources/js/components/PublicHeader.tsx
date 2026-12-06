import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';

import heroBandAmir from '../../images/andma-hero-band-e-amir.jpg';
import heroHerat from '../../images/andma-hero-herat-citadel.jpg';
import heroHinduKush from '../../images/andma-hero-hindu-kush.jpg';
import heroStormRisk from '../../images/andma-hero-storm-risk.jpg';
import BrandMark from './BrandMark';
import PortalIcon from './PortalIcon';
import { portalHref, portalText, type PortalSection } from './portal-copy';
import { resolveTheme, setTheme as applyThemeMode, type ThemeMode } from '../lib/theme';
import type { LocaleCode, SharedProps, UiCopy } from '../types/page';

type MegaItem = {
    href: string;
    label: string;
    desc: string;
    icon: ReactNode;
};

type MegaCategory = {
    title: string;
    items: MegaItem[];
};

type WhatsNew = {
    title: string;
    body: string;
    href: string;
    cta: string;
    image: string;
};

type MegaMenu = {
    id: string;
    label: string;
    categories: MegaCategory[];
    whatsNew: WhatsNew;
};

const languages = [
    { code: 'en', label: 'EN' },
    { code: 'dr', label: 'دری' },
    { code: 'ps', label: 'پښتو' },
] as const;

function IconCircle({ children }: { children: ReactNode }) {
    return (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-mint)] text-[var(--brand-primary)]">
            {children}
        </span>
    );
}

const icons = {
    warning: <PortalIcon name="warning" className="size-5" />,
    map: <PortalIcon name="map" className="size-5" />,
    shield: <PortalIcon name="shield" className="size-5" />,
    phone: <PortalIcon name="phone" className="size-5" />,
    news: <PortalIcon name="news" className="size-5" />,
    overview: <PortalIcon name="overview" className="size-5" />,
    users: <PortalIcon name="users" className="size-5" />,
    globe: <PortalIcon name="globe" className="size-5" />,
    mail: <PortalIcon name="mail" className="size-5" />,
};

function MegaItemLink({ item, onNavigate }: { item: MegaItem; onNavigate: () => void }) {
    const className =
        'focus-ring group flex gap-3.5 rounded-2xl p-3 transition hover:bg-[var(--brand-mint)]';
    const body = (
        <>
            <IconCircle>{item.icon}</IconCircle>
            <span className="min-w-0 pt-0.5">
                <span className="block text-[0.9375rem] font-semibold tracking-tight text-andma-ink">
                    {item.label}
                </span>
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[var(--brand-muted)] line-clamp-1">
                    {item.desc}
                </span>
            </span>
        </>
    );

    if (item.href.startsWith('mailto:') || item.href.startsWith('http')) {
        return (
            <a href={item.href} className={className} onClick={onNavigate}>
                {body}
            </a>
        );
    }

    return (
        <Link href={item.href} className={className} onClick={onNavigate}>
            {body}
        </Link>
    );
}

function CategoryBlock({ cat, onNavigate }: { cat: MegaCategory; onNavigate: () => void }) {
    return (
        <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)]">
                {cat.title}
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
                {cat.items.map((item) => (
                    <li key={item.href + item.label}>
                        <MegaItemLink item={item} onNavigate={onNavigate} />
                    </li>
                ))}
            </ul>
        </div>
    );
}

function MegaPanel({
    menu,
    panelId,
    whatsNewLabel,
    onNavigate,
}: {
    menu: MegaMenu;
    panelId: string;
    whatsNewLabel: string;
    onNavigate: () => void;
}) {
    return (
        <div
            id={panelId}
            className="mega-panel w-full overflow-hidden rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[0_20px_50px_-28px_rgba(26,35,64,0.4)]"
        >
            <div className="grid lg:grid-cols-[1.7fr_1fr]">
                <div className="space-y-8 p-6 sm:p-8">
                    {menu.categories.map((cat) => (
                        <CategoryBlock key={cat.title} cat={cat} onNavigate={onNavigate} />
                    ))}
                </div>

                <aside className="flex flex-col border-t border-[var(--brand-border)] bg-[var(--brand-mint)] p-6 sm:p-8 lg:border-s lg:border-t-0">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)]">
                        {whatsNewLabel}
                    </p>
                    <div className="mega-story-art group/art relative mt-4 aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-white/40 ring-1 ring-black/[0.04]">
                        <div className="mega-story-art-aura pointer-events-none absolute inset-0" aria-hidden />
                        <img
                            src={menu.whatsNew.image}
                            alt=""
                            className="mega-story-art-img absolute inset-0 size-full object-cover transition duration-500 ease-out group-hover/art:scale-[1.04]"
                            draggable={false}
                        />
                        <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a2340]/25 via-transparent to-white/10"
                            aria-hidden
                        />
                    </div>
                    <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-andma-ink">
                        {menu.whatsNew.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                        {menu.whatsNew.body}
                    </p>
                    <Link
                        href={menu.whatsNew.href}
                        className="focus-ring btn-solid mt-5 inline-flex w-fit items-center gap-2 px-4 py-2.5 text-sm"
                        onClick={onNavigate}
                    >
                        {menu.whatsNew.cta}
                        <svg className="size-3.5 rtl:rotate-180" viewBox="0 0 16 16" fill="none" aria-hidden>
                            <path
                                d="M3 8h10M9 4l4 4-4 4"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </Link>
                </aside>
            </div>
        </div>
    );
}

function buildMegaMenus(locale: LocaleCode, ui: UiCopy): MegaMenu[] {
    const t = portalText(locale);

    return [
        {
            id: 'safety',
            label: t('navSafety'),
            categories: [
                {
                    title: t('navCategoryAlerts'),
                    items: [
                        {
                            href: portalHref('warnings'),
                            label: t('warnings'),
                            desc: t('navSubWarnings'),
                            icon: icons.warning,
                        },
                        {
                            href: portalHref('incidents'),
                            label: ui.incidents,
                            desc: t('navSubIncidents'),
                            icon: icons.overview,
                        },
                        {
                            href: portalHref('risk'),
                            label: t('risk'),
                            desc: t('navSubRisk'),
                            icon: icons.map,
                        },
                        {
                            href: portalHref('hazards'),
                            label: ui.hazards,
                            desc: t('navSubHazards'),
                            icon: icons.warning,
                        },
                        {
                            href: portalHref('warnings'),
                            label: t('warningDetails'),
                            desc: t('navSubWarningDetails'),
                            icon: icons.overview,
                        },
                    ],
                },
                {
                    title: t('navCategoryGuidance'),
                    items: [
                        {
                            href: portalHref('hazards'),
                            label: t('hazardsBrowseTitle'),
                            desc: t('navSubHazards'),
                            icon: icons.shield,
                        },
                        {
                            href: portalHref('preparedness'),
                            label: t('preparedness'),
                            desc: t('navSubPreparedness'),
                            icon: icons.shield,
                        },
                        {
                            href: portalHref('preparedness'),
                            label: t('plan'),
                            desc: t('navSubPlan'),
                            icon: icons.users,
                        },
                        {
                            href: '/contacts#report-disaster',
                            label: t('reportDisaster'),
                            desc: t('navSubReport'),
                            icon: icons.warning,
                        },
                    ],
                },
            ],
            whatsNew: {
                title: t('navWhatsNewHazardsTitle'),
                body: t('navWhatsNewHazardsBody'),
                href: portalHref('hazards'),
                cta: t('navWhatsNewHazardsCta'),
                image: heroStormRisk,
            },
        },
        {
            id: 'updates',
            label: t('navUpdates'),
            categories: [
                {
                    title: t('navCategoryMedia'),
                    items: [
                        {
                            href: portalHref('news'),
                            label: ui.news,
                            desc: t('navSubNews'),
                            icon: icons.news,
                        },
                        {
                            href: portalHref('blogs'),
                            label: ui.blogs,
                            desc: t('navSubBlogs'),
                            icon: icons.news,
                        },
                        {
                            href: portalHref('gallery'),
                            label: ui.gallery,
                            desc: t('navSubGallery'),
                            icon: icons.overview,
                        },
                    ],
                },
                {
                    title: t('navCategoryDocuments'),
                    items: [
                        {
                            href: portalHref('announcements'),
                            label: ui.announcements,
                            desc: t('navSubAnnouncements'),
                            icon: icons.news,
                        },
                        {
                            href: portalHref('publications'),
                            label: ui.publications,
                            desc: t('navSubPublications'),
                            icon: icons.overview,
                        },
                        {
                            href: portalHref('pages'),
                            label: ui.pages,
                            desc: t('navSubPages'),
                            icon: icons.overview,
                        },
                    ],
                },
            ],
            whatsNew: {
                title: t('navWhatsNewUpdatesTitle'),
                body: t('navWhatsNewUpdatesBody'),
                href: portalHref('news'),
                cta: t('navWhatsNewUpdatesCta'),
                image: heroBandAmir,
            },
        },
        {
            id: 'authority',
            label: t('navAuthority'),
            categories: [
                {
                    title: t('navCategoryAbout'),
                    items: [
                        {
                            href: portalHref('about'),
                            label: ui.about,
                            desc: t('navSubAbout'),
                            icon: icons.overview,
                        },
                        {
                            href: portalHref('about') + '#leadership',
                            label: ui.leadership,
                            desc: t('navSubLearnAbout'),
                            icon: icons.users,
                        },
                    ],
                },
                {
                    title: t('navCategoryOrganization'),
                    items: [
                        {
                            href: portalHref('directorates'),
                            label: ui.directorates,
                            desc: t('navSubDirectorates'),
                            icon: icons.users,
                        },
                        {
                            href: portalHref('pages'),
                            label: ui.pages,
                            desc: t('navSubPages'),
                            icon: icons.overview,
                        },
                    ],
                },
            ],
            whatsNew: {
                title: t('navWhatsNewAuthorityTitle'),
                body: t('navWhatsNewAuthorityBody'),
                href: portalHref('about'),
                cta: t('navWhatsNewAuthorityCta'),
                image: heroHerat,
            },
        },
        {
            id: 'engage',
            label: t('navEngage'),
            categories: [
                {
                    title: t('navCategoryJoin'),
                    items: [
                        {
                            href: portalHref('careers'),
                            label: ui.careers,
                            desc: t('navSubCareers'),
                            icon: icons.users,
                        },
                        {
                            href: portalHref('volunteers'),
                            label: ui.volunteers,
                            desc: t('navSubVolunteers'),
                            icon: icons.users,
                        },
                        {
                            href: portalHref('opportunities'),
                            label: ui.opportunities,
                            desc: t('navSubOpportunities'),
                            icon: icons.overview,
                        },
                        {
                            href: portalHref('partners'),
                            label: ui.partners,
                            desc: t('navSubPartners'),
                            icon: icons.globe,
                        },
                    ],
                },
            ],
            whatsNew: {
                title: t('navWhatsNewEngageTitle'),
                body: t('navWhatsNewEngageBody'),
                href: portalHref('careers'),
                cta: t('navWhatsNewEngageCta'),
                image: heroHinduKush,
            },
        },
        {
            id: 'help',
            label: t('navHelp'),
            categories: [
                {
                    title: t('navCategoryConnect'),
                    items: [
                        {
                            href: portalHref('contacts'),
                            label: t('contacts'),
                            desc: t('navSubContacts'),
                            icon: icons.phone,
                        },
                        {
                            href: '/contacts#report-disaster',
                            label: t('reportDisaster'),
                            desc: t('navSubReport'),
                            icon: icons.warning,
                        },
                        {
                            href: 'mailto:info@andma.gov.af',
                            label: 'info@andma.gov.af',
                            desc: t('navSubEmail'),
                            icon: icons.mail,
                        },
                        {
                            href: '/login',
                            label: t('staffLogin'),
                            desc: t('navSubStaffLogin'),
                            icon: icons.shield,
                        },
                    ],
                },
            ],
            whatsNew: {
                title: t('navWhatsNewHelpTitle'),
                body: t('navWhatsNewHelpBody'),
                href: portalHref('contacts'),
                cta: t('navWhatsNewHelpCta'),
                image: heroHinduKush,
            },
        },
    ];
}

export default function PublicHeader({ ui, current }: { ui: UiCopy; current?: PortalSection }) {
    const {
        props: { locale },
        url,
    } = usePage<SharedProps>();
    const t = portalText(locale);
    const path = url.split(/[?#]/, 1)[0];
    const isHome = path === '/';
    const [open, setOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [mobileSection, setMobileSection] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);
    const [theme, setThemeState] = useState<ThemeMode>(() => {
        if (typeof document === 'undefined') return 'light';
        return document.documentElement.classList.contains('dark') ? 'dark' : resolveTheme();
    });
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const navId = useId();
    const searchId = useId();
    const shellRef = useRef<HTMLDivElement>(null);
    const megaMenus = buildMegaMenus(locale, ui);
    const localeHref = (code: string) => {
        if (
            (path.startsWith('/directorates/') && path !== '/directorates') ||
            (path.startsWith('/careers/') && path !== '/careers') ||
            (path.startsWith('/opportunities/') && path !== '/opportunities') ||
            (path.startsWith('/partners/') && path !== '/partners') ||
            (path.startsWith('/blogs/') && path !== '/blogs') ||
            (path.startsWith('/gallery/') && path !== '/gallery') ||
            (path.startsWith('/hazards/') && path !== '/hazards') ||
            (path.startsWith('/pages/') && path !== '/pages') ||
            (path.startsWith('/news/') && path !== '/news') ||
            (path.startsWith('/announcements/') && path !== '/announcements') ||
            (path.startsWith('/publications/') && path !== '/publications') ||
            (path.startsWith('/warnings/') && path !== '/warnings')
        ) {
            return `/locale/${code}${path}`;
        }
        return current ? `/locale/${code}/${current}` : `/locale/${code}`;
    };

    useEffect(() => {
        document.body.style.overflow = open || activeMenu || searchOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open, activeMenu, searchOpen]);

    useEffect(() => {
        if (!searchOpen) return;
        const id = window.setTimeout(() => searchInputRef.current?.focus(), 20);
        return () => window.clearTimeout(id);
    }, [searchOpen]);

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setActiveMenu(null);
                setOpen(false);
                setSearchOpen(false);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [path]);

    function openMenu(id: string) {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setActiveMenu(id);
    }

    function toggleThemeMode() {
        setThemeState((current) => {
            const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
            applyThemeMode(next);
            return next;
        });
    }

    function scheduleClose() {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(() => setActiveMenu(null), 180);
    }

    function closeAll() {
        setActiveMenu(null);
        setOpen(false);
        setSearchOpen(false);
        setMobileSection(null);
    }

    function submitSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const q = searchQuery.trim();
        setSearchOpen(false);
        setActiveMenu(null);
        setOpen(false);
        router.get('/search', q ? { q } : {}, { preserveState: false });
    }

    const activeMega = megaMenus.find((menu) => menu.id === activeMenu) ?? null;

    return (
        <>
            {activeMenu || open || searchOpen ? (
                <button
                    type="button"
                    className={`fixed inset-0 z-[90] ${
                        searchOpen ? 'bg-[rgba(12,20,40,0.45)] backdrop-blur-[2px]' : 'bg-black/10 md:bg-[rgba(26,35,64,0.1)]'
                    }`}
                    aria-label={searchOpen ? t('closeMenu') : t('closeMenu')}
                    onClick={closeAll}
                />
            ) : null}

            <header
                className={`site-header fixed inset-x-0 top-0 z-[100] ${
                    scrolled ? 'site-header-scrolled' : ''
                }`}
            >
                <div className="site-topbar">
                    <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-1.5 sm:gap-4 sm:px-6 lg:px-8">
                        <p className="hidden min-w-0 truncate text-[0.6875rem] font-medium text-white/70 md:block">
                            {t('slogan')}
                        </p>

                        <div className="ms-auto flex min-w-0 shrink-0 items-center gap-1 sm:gap-2">
                            <nav aria-label={t('languages')} className="site-topbar-langs">
                                {languages.map(({ code, label }) => (
                                    <Link
                                        key={code}
                                        href={localeHref(code)}
                                        onClick={closeAll}
                                        lang={code === 'dr' ? 'fa-AF' : code}
                                        aria-current={code === locale ? 'true' : undefined}
                                        className="site-topbar-lang andma-front-action focus-ring"
                                    >
                                        {label}
                                    </Link>
                                ))}
                            </nav>

                            <span className="mx-0.5 hidden h-3.5 w-px bg-white/20 sm:block" aria-hidden />

                            <div className="flex items-center gap-0.5">
                                <button
                                    type="button"
                                    className="site-topbar-icon andma-front-action focus-ring"
                                    aria-label={theme === 'dark' ? t('themeToLight') : t('themeToDark')}
                                    aria-pressed={theme === 'dark'}
                                    title={t('themeToggle')}
                                    onClick={toggleThemeMode}
                                >
                                    <PortalIcon name={theme === 'dark' ? 'sun' : 'moon'} className="size-3.5" />
                                </button>
                                <button
                                    type="button"
                                    className="site-topbar-icon andma-front-action focus-ring"
                                    aria-label={t('search')}
                                    aria-expanded={searchOpen}
                                    aria-controls={searchId}
                                    onClick={() => {
                                        setActiveMenu(null);
                                        setOpen(false);
                                        setSearchOpen((value) => !value);
                                    }}
                                >
                                    <PortalIcon name="search" className="size-3.5" />
                                </button>
                                <a
                                    href="mailto:info@andma.gov.af"
                                    className="site-topbar-icon andma-front-action focus-ring hidden min-[420px]:inline-flex"
                                    aria-label={t('topBarEmail')}
                                >
                                    <PortalIcon name="mail" className="size-3.5" />
                                </a>
                                <Link
                                    href={portalHref('contacts')}
                                    className="site-topbar-icon andma-front-action focus-ring"
                                    aria-label={t('callNow')}
                                    onClick={closeAll}
                                >
                                    <PortalIcon name="phone" className="size-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {searchOpen ? (
                    <div id={searchId} className="site-search-panel" role="dialog" aria-modal="true" aria-label={t('search')}>
                        <div className="mx-auto max-w-6xl px-5 py-4 sm:px-6 sm:py-5 lg:px-8">
                            <form role="search" className="site-search-form" onSubmit={submitSearch}>
                                <PortalIcon name="search" className="size-5 shrink-0 text-[var(--brand-primary)]" />
                                <label htmlFor="header-search-input" className="sr-only">
                                    {t('search')}
                                </label>
                                <input
                                    ref={searchInputRef}
                                    id="header-search-input"
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder={t('searchPlaceholder')}
                                    className="site-search-input"
                                    autoComplete="off"
                                />
                                <button type="submit" className="focus-ring btn-solid px-4 py-2 text-sm">
                                    {t('search')}
                                </button>
                                <button
                                    type="button"
                                    className="focus-ring site-search-close"
                                    aria-label={t('closeMenu')}
                                    onClick={() => setSearchOpen(false)}
                                >
                                    <PortalIcon name="close" className="size-4" />
                                </button>
                            </form>
                            <p className="mt-3 text-sm text-[var(--brand-muted)]">{t('searchEmpty')}</p>
                        </div>
                    </div>
                ) : null}

                <div className="site-header-main">
                    <div
                        ref={shellRef}
                        className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8"
                        onMouseLeave={scheduleClose}
                    >
                        <div className="site-header-bar flex items-center justify-between gap-3">
                            <BrandMark active={isHome} onNavigate={closeAll} />

                            <nav className="hidden items-center gap-0.5 lg:flex" aria-label={t('navigation')}>
                                <Link
                                    href="/"
                                    aria-current={isHome ? 'page' : undefined}
                                    className={`nav-link focus-ring inline-flex items-center rounded-md px-3.5 py-2.5 text-[0.875rem] font-semibold tracking-[-0.01em] transition ${
                                        isHome ? 'nav-active' : ''
                                    }`}
                                    onMouseEnter={() => setActiveMenu(null)}
                                    onClick={closeAll}
                                >
                                    {ui.home}
                                </Link>
                                {megaMenus.map((group) => {
                                    const expanded = activeMenu === group.id;
                                    return (
                                        <button
                                            key={group.id}
                                            type="button"
                                            className={`nav-link focus-ring inline-flex items-center gap-1.5 rounded-md px-3.5 py-2.5 text-[0.875rem] font-semibold tracking-[-0.01em] transition ${
                                                expanded ? 'nav-active' : ''
                                            }`}
                                            aria-expanded={expanded}
                                            aria-haspopup="true"
                                            aria-controls={`${navId}-${group.id}`}
                                            onMouseEnter={() => openMenu(group.id)}
                                            onFocus={() => openMenu(group.id)}
                                            onClick={() => setActiveMenu(expanded ? null : group.id)}
                                        >
                                            {group.label}
                                            <svg
                                                className={`nav-chevron size-3 opacity-60 ${expanded ? 'is-open' : ''}`}
                                                viewBox="0 0 12 12"
                                                fill="none"
                                                aria-hidden
                                            >
                                                <path
                                                    d="M3 4.5L6 7.5L9 4.5"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </button>
                                    );
                                })}
                            </nav>

                            <div className="hidden items-center gap-2.5 lg:flex">
                                <Link
                                    href={portalHref('contacts')}
                                    aria-current={current === 'contacts' ? 'page' : undefined}
                                    className="focus-ring btn-danger inline-flex h-10 items-center gap-2 px-5 text-[0.8125rem] shadow-[0_12px_28px_-14px_rgba(232,72,72,0.7)]"
                                    onClick={closeAll}
                                >
                                    <PortalIcon name="phone" className="size-3.5 shrink-0" />
                                    {t('callNow')}
                                </Link>
                            </div>

                            <button
                                type="button"
                                className="focus-ring inline-flex size-10 items-center justify-center rounded-md text-andma-ink hover:bg-[var(--brand-mint)] lg:hidden"
                                aria-expanded={open}
                                aria-controls="mobile-nav"
                                onClick={() => {
                                    setActiveMenu(null);
                                    setOpen((value) => !value);
                                }}
                            >
                                <span className="sr-only">{open ? t('closeMenu') : t('openMenu')}</span>
                                <span className="relative block h-3.5 w-5">
                                    <span
                                        className={`absolute start-0 top-0 block h-0.5 w-full rounded bg-current transition-all ${
                                            open ? 'translate-y-1.5 rotate-45' : ''
                                        }`}
                                    />
                                    <span
                                        className={`absolute start-0 top-1.5 block h-0.5 w-full rounded bg-current transition-all ${
                                            open ? 'opacity-0' : ''
                                        }`}
                                    />
                                    <span
                                        className={`absolute start-0 top-3 block h-0.5 w-full rounded bg-current transition-all ${
                                            open ? '-translate-y-1.5 -rotate-45' : ''
                                        }`}
                                    />
                                </span>
                            </button>
                        </div>

                        {activeMega ? (
                            <div
                                className="absolute inset-x-5 top-full z-[110] hidden w-[calc(100%-2.5rem)] pt-2 sm:inset-x-6 sm:w-[calc(100%-3rem)] lg:block lg:inset-x-8 lg:w-[calc(100%-4rem)]"
                                onMouseEnter={() => openMenu(activeMega.id)}
                            >
                                <MegaPanel
                                    menu={activeMega}
                                    panelId={`${navId}-${activeMega.id}`}
                                    whatsNewLabel={t('navWhatsNew')}
                                    onNavigate={() => setActiveMenu(null)}
                                />
                            </div>
                        ) : null}

                        <div
                            id="mobile-nav"
                            className={`relative z-[110] mb-3 w-full overflow-hidden border border-[var(--brand-border)] bg-[var(--brand-surface)] lg:hidden ${
                                open ? 'block' : 'hidden'
                            }`}
                        >
                        <nav
                            className="flex max-h-[min(100dvh-6rem,44rem)] flex-col overflow-y-auto"
                            aria-label={t('navigation')}
                        >
                            <Link
                                href="/"
                                aria-current={isHome ? 'page' : undefined}
                                className={`focus-ring border-b border-[var(--brand-border)] px-5 py-3.5 text-sm font-semibold ${
                                    isHome ? 'nav-active' : 'text-andma-ink'
                                }`}
                                onClick={closeAll}
                            >
                                {ui.home}
                            </Link>
                            {megaMenus.map((group) => {
                                const expanded = mobileSection === group.id;
                                return (
                                    <div
                                        key={group.id}
                                        className="border-b border-[var(--brand-border)] last:border-b-0"
                                    >
                                        <button
                                            type="button"
                                            className={`focus-ring flex w-full items-center justify-between px-5 py-3.5 text-start text-sm font-semibold ${
                                                expanded ? 'nav-active' : 'text-andma-ink'
                                            }`}
                                            aria-expanded={expanded}
                                            onClick={() =>
                                                setMobileSection(expanded ? null : group.id)
                                            }
                                        >
                                            {group.label}
                                            <svg
                                                className={`size-3.5 transition ${expanded ? 'rotate-180' : ''}`}
                                                viewBox="0 0 12 12"
                                                fill="none"
                                                aria-hidden
                                            >
                                                <path
                                                    d="M3 4.5L6 7.5L9 4.5"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </button>
                                        {expanded ? (
                                            <div className="pb-3">
                                                {group.categories.map((cat) => (
                                                    <div key={cat.title} className="px-4 pt-2">
                                                        <CategoryBlock
                                                            cat={cat}
                                                            onNavigate={closeAll}
                                                        />
                                                    </div>
                                                ))}
                                                <div className="mx-4 mt-3 rounded-2xl bg-[var(--brand-mint)] p-4">
                                                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)]">
                                                        {t('navWhatsNew')}
                                                    </p>
                                                    <p className="mt-2 text-sm font-semibold text-andma-ink">
                                                        {group.whatsNew.title}
                                                    </p>
                                                    <p className="mt-1 text-xs leading-relaxed text-[var(--brand-muted)]">
                                                        {group.whatsNew.body}
                                                    </p>
                                                    <Link
                                                        href={group.whatsNew.href}
                                                        className="focus-ring btn-solid mt-3 inline-flex px-3.5 py-2 text-xs"
                                                        onClick={closeAll}
                                                    >
                                                        {group.whatsNew.cta}
                                                    </Link>
                                                </div>
                                            </div>
                                        ) : null}
                                    </div>
                                );
                            })}
                            <div className="grid gap-3 bg-[color-mix(in_srgb,var(--brand-mint)_70%,transparent)] px-4 py-4">
                                <nav
                                    aria-label={t('languages')}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    {languages.map(({ code, label }) => (
                                        <Link
                                            key={code}
                                            href={localeHref(code)}
                                            onClick={closeAll}
                                            lang={code === 'dr' ? 'fa-AF' : code}
                                            className={`andma-front-action focus-ring rounded-full px-3 py-1.5 text-xs font-bold ${
                                                code === locale
                                                    ? 'bg-andma-brand text-white'
                                                    : 'bg-[var(--brand-surface)] text-[var(--brand-muted)] ring-1 ring-[var(--brand-border)]'
                                            }`}
                                        >
                                            {label}
                                        </Link>
                                    ))}
                                </nav>
                                <Link
                                    href={portalHref('contacts')}
                                    className="focus-ring btn-danger px-4 py-3 text-center text-sm"
                                    onClick={closeAll}
                                >
                                    {t('callNow')}
                                </Link>
                            </div>
                        </nav>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
