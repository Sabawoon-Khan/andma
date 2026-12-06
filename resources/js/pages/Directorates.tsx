import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

import {
    directorateHref,
    localizedDirectorateName,
    localizedDirectorateSummary,
    type DirectorateRecord,
} from '../components/directorate';
import { directorateCover, directorateIntroImage } from '../components/directorate-visuals';
import GetInTouchBand from '../components/GetInTouchBand';
import PortalHero from '../components/PortalHero';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

export type { DirectorateRecord };

const pageCopy = {
    en: {
        intro: 'Central units and provincial offices that carry ANDMA’s mandate across Afghanistan.',
        centralTitle: 'Central directorates',
        centralIntro: 'Headquarters teams that plan, coordinate, and support national disaster management.',
        provincialTitle: 'Provincial offices',
        provincialIntro: 'A local directorate in every province — the operational arm of provincial commissions.',
        search: 'Search provinces',
        searchPlaceholder: 'Type a province name…',
        noResults: 'No provinces match that search.',
        empty: 'Directorate records are not available yet.',
        viewContacts: 'Emergency contacts',
        tabCentral: 'Central',
        tabProvincial: 'Provinces',
        reachBand: 'Offices that serve the country',
        reachBody: 'From the Kabul headquarters to every province — find the unit that matches what you need.',
        openProfile: 'View details',
        browse: 'Browse directory',
    },
    dr: {
        intro: 'واحدهای مرکزی و دفاتر ولایتی که مأموریت اداره را در سراسر افغانستان اجرا می‌کنند.',
        centralTitle: 'ریاست‌های مرکزی',
        centralIntro: 'تیم‌های مقر که برنامه‌ریزی، هماهنگی و حمایت از مدیریت حوادث ملی را بر عهده دارند.',
        provincialTitle: 'دفاتر ولایتی',
        provincialIntro: 'یک ریاست محلی در هر ولایت — بازوی عملیاتی کمیسیون‌های ولایتی.',
        search: 'جستجوی ولایت‌ها',
        searchPlaceholder: 'نام ولایت را بنویسید…',
        noResults: 'هیچ ولایتی با این جستجو هم‌خوانی ندارد.',
        empty: 'سوابق ریاست‌ها هنوز در دسترس نیست.',
        viewContacts: 'تماس‌های اضطراری',
        tabCentral: 'مرکزی',
        tabProvincial: 'ولایات',
        reachBand: 'دفاتری که به کشور خدمت می‌کنند',
        reachBody: 'از مقر کابل تا هر ولایت — واحدی را بیابید که با نیاز شما هم‌خوان است.',
        openProfile: 'مشاهدهٔ جزئیات',
        browse: 'مرور فهرست',
    },
    ps: {
        intro: 'مرکزي واحدونه او ولایتي دفترونه چې د اندما ماموریت په ټول افغانستان کې پلي کوي.',
        centralTitle: 'مرکزي ریاستونه',
        centralIntro: 'هغه مرکزي ټیمونه چې ملي د پېښو مدیریت پلان، همغږي او ملاتړ کوي.',
        provincialTitle: 'ولایتي دفترونه',
        provincialIntro: 'په هر ولایت کې یو محلي ریاست — د ولایتي کمېسیونونو عملیاتي لاس.',
        search: 'ولایتونه ولټوئ',
        searchPlaceholder: 'د ولایت نوم ولیکئ…',
        noResults: 'هیڅ ولایت د دې لټون سره سمون نه لري.',
        empty: 'د ریاستونو ریکارډونه لا شتون نه لري.',
        viewContacts: 'بېړنۍ اړیکې',
        tabCentral: 'مرکزي',
        tabProvincial: 'ولایتونه',
        reachBand: 'هغه دفترونه چې هېواد ته خدمت کوي',
        reachBody: 'له کابل مرکزه تر هر ولایت — هغه واحد ومومئ چې ستاسو اړتیا سره سمون لري.',
        openProfile: 'تفصیل وګورئ',
        browse: 'لېست وګورئ',
    },
} as const;

type Tab = 'central' | 'provincial';

export default function Directorates({
    ui,
    directorates,
}: {
    ui: UiCopy;
    directorates: DirectorateRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const c = pageCopy[locale];
    const t = portalText(locale);
    const [tab, setTab] = useState<Tab>('central');
    const [query, setQuery] = useState('');

    const central = directorates.filter((row) => row.kind === 'central');
    const provincial = directorates.filter((row) => row.kind === 'provincial');
    const needle = query.trim().toLocaleLowerCase();
    const filteredProvinces = needle
        ? provincial.filter((row) => {
              const haystack = `${row.name_en} ${row.name_dr} ${row.name_ps}`.toLocaleLowerCase();
              return haystack.includes(needle);
          })
        : provincial;

    return (
        <PublicLayout ui={ui} current="directorates">
            <Head title={`${ui.directorates} | ANDMA`} />
            <PortalHero
                eyebrow={t('cycleLine')}
                title={ui.directorates}
                intro={c.intro}
                primary={{ href: '#directorates-directory', label: c.browse }}
                secondary={{ href: portalHref('contacts'), label: c.viewContacts }}
                photo="directorates"
            />

            <section className="relative overflow-hidden py-20 sm:py-28">
                <div className={`${publicContainer} relative z-[1]`}>
                    <div className="overflow-hidden rounded-[2rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)]">
                        <div className="grid lg:grid-cols-2">
                            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                                <p className="section-label">ANDMA</p>
                                <h2 className="mt-3 max-w-xl font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink text-balance">
                                    {c.reachBand}
                                </h2>
                                <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--brand-muted)] sm:text-lg">
                                    {c.reachBody}
                                </p>
                                <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTab('central');
                                            document.getElementById('directorates-directory')?.scrollIntoView({
                                                behavior: 'smooth',
                                            });
                                        }}
                                        className="andma-front-action focus-ring rounded-[1.25rem] border border-[var(--brand-border)] bg-[var(--brand-cream)] px-4 py-4 text-start transition hover:-translate-y-0.5 hover:border-andma-brand/25"
                                    >
                                        <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--brand-accent)]">
                                            {central.length}
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-andma-ink">{c.centralTitle}</p>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTab('provincial');
                                            document.getElementById('directorates-directory')?.scrollIntoView({
                                                behavior: 'smooth',
                                            });
                                        }}
                                        className="andma-front-action focus-ring rounded-[1.25rem] border border-[var(--brand-border)] bg-[var(--brand-cream)] px-4 py-4 text-start transition hover:-translate-y-0.5 hover:border-andma-brand/25"
                                    >
                                        <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--brand-accent)]">
                                            {provincial.length}
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-andma-ink">{c.provincialTitle}</p>
                                    </button>
                                </div>
                            </div>
                            <div className="andma-front-media relative min-h-[18rem] bg-[var(--brand-mint)] lg:min-h-full">
                                <img
                                    src={directorateIntroImage}
                                    alt=""
                                    width="1600"
                                    height="1067"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                                <div
                                    className="pointer-events-none absolute inset-0"
                                    style={{
                                        background:
                                            'linear-gradient(to top, rgba(26,35,64,0.42), transparent 48%)',
                                    }}
                                    aria-hidden
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="directorates-directory"
                className="scroll-mt-28 border-t border-[var(--brand-border)] bg-[var(--brand-cream)] py-16 sm:py-24"
                aria-labelledby="directory-heading"
            >
                <div className={publicContainer}>
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="section-label">{ui.directorates}</p>
                            <h2
                                id="directory-heading"
                                className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                            >
                                {tab === 'central' ? c.centralTitle : c.provincialTitle}
                            </h2>
                            <p className="mt-3 text-base leading-relaxed text-[var(--brand-muted)]">
                                {tab === 'central' ? c.centralIntro : c.provincialIntro}
                            </p>
                        </div>

                        <div
                            role="tablist"
                            aria-label={ui.directorates}
                            className="inline-flex rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] p-1 shadow-[var(--brand-shadow)]"
                        >
                            {(
                                [
                                    { id: 'central', label: c.tabCentral },
                                    { id: 'provincial', label: c.tabProvincial },
                                ] as const
                            ).map(({ id, label }) => (
                                <button
                                    key={id}
                                    type="button"
                                    role="tab"
                                    aria-selected={tab === id}
                                    onClick={() => setTab(id)}
                                    className={`focus-ring andma-front-action rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                                        tab === id
                                            ? 'bg-andma-brand text-white'
                                            : 'text-[var(--brand-muted)] hover:text-andma-ink'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {directorates.length === 0 ? (
                        <p className="mt-10 rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 py-10 text-center text-[var(--brand-muted)]">
                            {c.empty}
                        </p>
                    ) : null}

                    {tab === 'central' && central.length > 0 ? (
                        <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {central.map((row, index) => {
                                const name = localizedDirectorateName(row, locale);
                                const summary = localizedDirectorateSummary(row, locale);
                                return (
                                    <li key={row.id}>
                                        <Link
                                            href={directorateHref(row.slug)}
                                            className="andma-front-action focus-ring group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] transition duration-300 hover:-translate-y-1"
                                        >
                                            <div className="andma-front-media relative aspect-[16/10] overflow-hidden bg-[var(--brand-mint)]">
                                                <img
                                                    src={directorateCover(row)}
                                                    alt=""
                                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                                />
                                                <div
                                                    className="pointer-events-none absolute inset-0"
                                                    style={{
                                                        background:
                                                            'linear-gradient(to top, rgba(26,35,64,0.55), transparent 55%)',
                                                    }}
                                                    aria-hidden
                                                />
                                                <span className="absolute start-4 bottom-4 font-display text-2xl font-semibold tracking-[-0.03em] text-white drop-shadow">
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>
                                            </div>
                                            <div className="flex flex-1 flex-col p-6">
                                                <h3 className="text-lg font-semibold tracking-[-0.02em] text-andma-ink text-balance">
                                                    {name}
                                                </h3>
                                                {summary ? (
                                                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                        {summary}
                                                    </p>
                                                ) : (
                                                    <div className="flex-1" />
                                                )}
                                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-andma-brand">
                                                    {c.openProfile}
                                                    <PortalIcon
                                                        name="arrow"
                                                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                                                    />
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : null}

                    {tab === 'provincial' && provincial.length > 0 ? (
                        <div className="mt-10">
                            <label className="sr-only" htmlFor="province-search">
                                {c.search}
                            </label>
                            <div className="relative max-w-md">
                                <PortalIcon
                                    name="map"
                                    className="pointer-events-none absolute top-1/2 start-4 size-4 -translate-y-1/2 text-[var(--brand-muted)]"
                                />
                                <input
                                    id="province-search"
                                    type="search"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder={c.searchPlaceholder}
                                    className="focus-ring w-full rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] py-3.5 ps-11 pe-4 text-sm text-andma-ink shadow-[var(--brand-shadow)] outline-none placeholder:text-neutral-400"
                                />
                            </div>

                            {filteredProvinces.length === 0 ? (
                                <p className="mt-8 text-[var(--brand-muted)]">{c.noResults}</p>
                            ) : (
                                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {filteredProvinces.map((row) => {
                                        const name = localizedDirectorateName(row, locale);
                                        return (
                                            <li key={row.id}>
                                                <Link
                                                    href={directorateHref(row.slug)}
                                                    className="andma-front-action focus-ring group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] transition duration-300 hover:-translate-y-0.5"
                                                >
                                                    <div className="andma-front-media relative aspect-[5/3] overflow-hidden bg-[var(--brand-mint)]">
                                                        <img
                                                            src={directorateCover(row)}
                                                            alt=""
                                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                                                        />
                                                        <div
                                                            className="pointer-events-none absolute inset-0"
                                                            style={{
                                                                background:
                                                                    'linear-gradient(to top, rgba(26,35,64,0.5), transparent 60%)',
                                                            }}
                                                            aria-hidden
                                                        />
                                                    </div>
                                                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                                                        <div className="flex items-start justify-between gap-2">
                                                            <h3 className="text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                                                {name}
                                                            </h3>
                                                            <PortalIcon
                                                                name="arrow"
                                                                className="mt-1 size-3.5 shrink-0 text-[var(--brand-accent)] transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                                            />
                                                        </div>
                                                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--brand-muted)]">
                                                            {localizedDirectorateSummary(row, locale)}
                                                        </p>
                                                        <span className="mt-3 text-sm font-semibold text-andma-brand">
                                                            {c.openProfile}
                                                        </span>
                                                    </div>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    ) : null}

                    <div className="mt-12 flex flex-wrap gap-3">
                        <Link
                            href={portalHref('contacts')}
                            className="focus-ring btn-danger min-h-11 gap-2 px-5 text-sm"
                        >
                            <PortalIcon name="phone" className="size-4 shrink-0" />
                            {t('contacts')}
                        </Link>
                        <Link
                            href={portalHref('about')}
                            className="focus-ring btn-ghost min-h-11 bg-[var(--brand-surface)] px-5 text-sm"
                        >
                            {t('learnAbout')}
                        </Link>
                    </div>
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
