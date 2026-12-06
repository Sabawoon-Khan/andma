import { Head, usePage } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';

import ContactForm from '../components/ContactForm';
import GetInTouchBand from '../components/GetInTouchBand';
import PortalHero from '../components/PortalHero';
import ProvinceContactsMap, { type ProvinceContact } from '../components/ProvinceContactsMap';
import { andmaSocial, portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

const copy = {
    en: {
        title: 'Contact us',
        introduction: 'Official channels for the Afghanistan National Disaster Management Authority.',
        reachTitle: 'Start with a clear conversation',
        reachIntro:
            'Tell us what you need — general questions or a disaster report. We will point you to the right next step.',
        directions: 'Get directions',
        social: 'Follow ANDMA',
        province: 'Provincial emergency contacts',
        provinceIntro: 'Select a province on the list or map to see the demo emergency number.',
        mapHint: 'Click a province to show its contact',
        previousPage: 'Previous page',
        nextPage: 'Next page',
        copyNumber: 'Copy number',
        copied: 'Copied',
        band: 'We can publish every preparedness page. The first conversation still starts with you.',
        sendMessage: 'Send a message',
        reportDisaster: 'Report a disaster',
    },
    dr: {
        title: 'تماس با ما',
        introduction: 'کانال‌های رسمی ادارهٔ ملی آمادگی مبارزه با حوادث افغانستان.',
        reachTitle: 'با یک گفت‌وگوی روشن آغاز کنید',
        reachIntro: 'نیاز خود را بگویید — پرسش عمومی یا گزارش حادثه. ما شما را به گام درست هدایت می‌کنیم.',
        directions: 'مسیر‌یابی',
        social: 'اداره را دنبال کنید',
        province: 'تماس‌های اضطراری ولایت‌ها',
        provinceIntro: 'یک ولایت را از فهرست یا نقشه انتخاب کنید تا شمارهٔ آزمایشی را ببینید.',
        mapHint: 'برای نمایش تماس، روی ولایت کلیک کنید',
        previousPage: 'صفحهٔ قبلی',
        nextPage: 'صفحهٔ بعدی',
        copyNumber: 'کپی شماره',
        copied: 'کپی شد',
        band: 'ما می‌توانیم هر صفحهٔ آمادگی را منتشر کنیم. گفت‌وگوی نخست همچنان از شما آغاز می‌شود.',
        sendMessage: 'پیام بفرستید',
        reportDisaster: 'گزارش حادثه',
    },
    ps: {
        title: 'له موږ سره اړیکه',
        introduction: 'د پېښو سره د مبارزې د چمتووالي ملي ادارې رسمي چینلونه.',
        reachTitle: 'له روښانه خبرو پیل وکړئ',
        reachIntro: 'خپله اړتیا ووایئ — عمومي پوښتنه یا د پېښې راپور. موږ به سمې لارې ته در ورسوو.',
        directions: 'لار ومومئ',
        social: 'اداره تعقیب کړئ',
        province: 'د ولایتونو بېړنۍ اړیکې',
        provinceIntro: 'له لېست یا نقشې څخه یو ولایت وټاکئ ترڅو ازموینه‌يي شمېره وګورئ.',
        mapHint: 'د اړیکې لیدو لپاره پر ولایت کلیک وکړئ',
        previousPage: 'مخکنۍ پاڼه',
        nextPage: 'راتلونکې پاڼه',
        copyNumber: 'شمېره کاپي کړئ',
        copied: 'کاپي شو',
        band: 'موږ هر چمتووالي پاڼه خپرهولی شو. لومړۍ خبرې لا هم له تاسو پیلېږي.',
        sendMessage: 'پیغام واستوئ',
        reportDisaster: 'د پېښې راپور',
    },
};

const PAGE_SIZE = 7;

const email = 'info@andma.gov.af';
const phone = '+93 20 252 7375';
const phoneHref = 'tel:+93202527375';
const mapsHref = 'https://www.google.com/maps/dir/?api=1&destination=34.5379173%2C69.1700401';

const provincialContacts: ProvinceContact[] = [
    {
        id: 'kabul',
        province: { en: 'Kabul', dr: 'کابل', ps: 'کابل' },
        phone: '+93 20 252 7375',
        lat: 34.5553,
        lng: 69.2075,
    },
    {
        id: 'herat',
        province: { en: 'Herat', dr: 'هرات', ps: 'هرات' },
        phone: '+93 40 222 1100',
        lat: 34.3482,
        lng: 62.1997,
    },
    {
        id: 'balkh',
        province: { en: 'Balkh', dr: 'بلخ', ps: 'بلخ' },
        phone: '+93 50 209 4400',
        lat: 36.7069,
        lng: 67.1109,
    },
    {
        id: 'nangarhar',
        province: { en: 'Nangarhar', dr: 'ننگرهار', ps: 'ننګرهار' },
        phone: '+93 60 200 3311',
        lat: 34.4265,
        lng: 70.4515,
    },
    {
        id: 'kandahar',
        province: { en: 'Kandahar', dr: 'قندهار', ps: 'کندهار' },
        phone: '+93 30 201 2255',
        lat: 31.6289,
        lng: 65.7372,
    },
    {
        id: 'bamyan',
        province: { en: 'Bamyan', dr: 'بامیان', ps: 'بامیان' },
        phone: '+93 23 222 0188',
        lat: 34.8216,
        lng: 67.8273,
    },
    {
        id: 'helmand',
        province: { en: 'Helmand', dr: 'هلمند', ps: 'هلمند' },
        phone: '+93 74 200 4410',
        lat: 31.5938,
        lng: 64.3716,
    },
    {
        id: 'badakhshan',
        province: { en: 'Badakhshan', dr: 'بدخشان', ps: 'بدخشان' },
        phone: '+93 79 200 5520',
        lat: 37.1166,
        lng: 70.58,
    },
    {
        id: 'parwan',
        province: { en: 'Parwan', dr: 'پروان', ps: 'پروان' },
        phone: '+93 20 260 1188',
        lat: 35.0136,
        lng: 69.1689,
    },
    {
        id: 'kapisa',
        province: { en: 'Kapisa', dr: 'کاپیسا', ps: 'کاپیسا' },
        phone: '+93 20 270 2244',
        lat: 35.0167,
        lng: 69.3333,
    },
    {
        id: 'logar',
        province: { en: 'Logar', dr: 'لوگر', ps: 'لوګر' },
        phone: '+93 20 280 3366',
        lat: 33.9953,
        lng: 69.0227,
    },
    {
        id: 'ghazni',
        province: { en: 'Ghazni', dr: 'غزنی', ps: 'غزني' },
        phone: '+93 31 200 7788',
        lat: 33.55,
        lng: 68.42,
    },
    {
        id: 'kunduz',
        province: { en: 'Kunduz', dr: 'کندز', ps: 'کندز' },
        phone: '+93 50 220 6699',
        lat: 36.728,
        lng: 68.858,
    },
    {
        id: 'faryab',
        province: { en: 'Faryab', dr: 'فاریاب', ps: 'فاریاب' },
        phone: '+93 57 200 8811',
        lat: 35.9214,
        lng: 64.7836,
    },
    {
        id: 'farah',
        province: { en: 'Farah', dr: 'فراه', ps: 'فراه' },
        phone: '+93 40 250 9922',
        lat: 32.374,
        lng: 62.116,
    },
    {
        id: 'paktia',
        province: { en: 'Paktia', dr: 'پکتیا', ps: 'پکتیا' },
        phone: '+93 60 240 1133',
        lat: 33.5974,
        lng: 69.2259,
    },
].sort((a, b) => a.province.en.localeCompare(b.province.en));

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

export default function ContactUs({ ui }: { ui: UiCopy }) {
    const { locale } = usePage<SharedProps>().props;
    const c = copy[locale];
    const t = portalText(locale);
    const [selectedProvince, setSelectedProvince] = useState<string | null>('kabul');
    const [page, setPage] = useState(() => {
        const index = provincialContacts.findIndex((item) => item.id === 'kabul');
        return Math.max(0, Math.floor(index / PAGE_SIZE));
    });
    const [copied, setCopied] = useState(false);
    const [noticeTick, setNoticeTick] = useState(0);

    const pageCount = Math.max(1, Math.ceil(provincialContacts.length / PAGE_SIZE));
    const pageItems = provincialContacts.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
    const selected = provincialContacts.find((item) => item.id === selectedProvince) ?? null;

    const selectProvince = (id: string, fromMap = false) => {
        setSelectedProvince(id);
        const index = provincialContacts.findIndex((item) => item.id === id);
        if (index >= 0) {
            setPage(Math.floor(index / PAGE_SIZE));
        }
        setCopied(false);
        if (fromMap) {
            setNoticeTick((tick) => tick + 1);
        }
    };

    const goPage = (direction: -1 | 1) => {
        setPage((current) => (current + direction + pageCount) % pageCount);
    };

    const copySelectedNumber = async () => {
        if (!selected) return;
        try {
            await navigator.clipboard.writeText(selected.phone);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            setCopied(false);
        }
    };

    return (
        <PublicLayout ui={ui} current="contacts">
            <Head title={`${c.title} | ANDMA`} />
            <PortalHero
                eyebrow={c.title}
                title={c.title}
                intro={c.introduction}
                primary={{ href: '#contact-form', label: c.sendMessage, danger: true }}
                secondary={{ href: '#report-disaster', label: c.reportDisaster }}
                photo="contacts"
            />

            <section
                className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
                aria-labelledby="contact-reach-heading"
            >
                <div className={`${publicContainer} relative z-[1]`}>
                    <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
                        <div className="lg:pt-6">
                            <p className="section-label">ANDMA</p>
                            <h2
                                id="contact-reach-heading"
                                className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-andma-ink text-balance"
                            >
                                {c.reachTitle}
                            </h2>
                            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--brand-muted)] sm:text-lg">
                                {c.reachIntro}
                            </p>

                            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-andma-ink/80">
                                <li>
                                    <a
                                        href={`mailto:${email}`}
                                        className="focus-ring rounded font-medium transition hover:text-andma-brand"
                                    >
                                        <bdi dir="ltr">{email}</bdi>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={phoneHref}
                                        className="focus-ring rounded font-medium transition hover:text-andma-brand"
                                    >
                                        <bdi dir="ltr">{phone}</bdi>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={mapsHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="focus-ring rounded font-medium transition hover:text-andma-brand"
                                    >
                                        {ui.cityLine}
                                    </a>
                                </li>
                            </ul>

                            <p className="mt-2 text-sm text-[var(--brand-muted)]">
                                {ui.addressLine}
                                {' · '}
                                <a
                                    href={mapsHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="focus-ring rounded font-medium text-andma-brand underline-offset-2 hover:underline"
                                >
                                    {c.directions}
                                </a>
                            </p>

                            <div className="mt-10">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                                    {c.social}
                                </p>
                                <ul className="mt-3 flex flex-wrap gap-2">
                                    {andmaSocial.map(({ label, href }) => (
                                        <li key={label}>
                                            <a
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="focus-ring andma-front-action inline-flex size-10 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-andma-brand transition hover:border-andma-brand/30 hover:bg-[var(--brand-mint)]"
                                                aria-label={label}
                                            >
                                                {socialIcons[label]}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <ContactForm email={email} />
                    </div>
                </div>
            </section>

            <section
                id="emergency-contacts"
                className="scroll-mt-24 border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-20 sm:py-24"
                aria-labelledby="province-heading"
            >
                <div className={publicContainer}>
                    <div className="max-w-2xl">
                        <h2
                            id="province-heading"
                            className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                        >
                            {c.province}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                            {c.provinceIntro}
                        </p>
                    </div>

                    {selected && (
                        <div
                            key={`${selected.id}-${noticeTick}`}
                            className={`province-selected-number mt-8 flex flex-wrap items-center justify-between gap-4 border border-[var(--brand-border)] bg-[linear-gradient(135deg,var(--brand-surface)_0%,var(--brand-mint)_100%)] px-5 py-5 sm:px-6 ${
                                noticeTick > 0 ? 'province-selected-number--notice' : ''
                            }`}
                        >
                            <div className="min-w-0">
                                <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-[var(--brand-muted)] uppercase">
                                    {selected.province[locale]}
                                </p>
                                <a
                                    href={`tel:${selected.phone.replace(/\s+/g, '')}`}
                                    className="mt-2 block font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.03em] text-andma-brand tabular-nums"
                                >
                                    <bdi dir="ltr">{selected.phone}</bdi>
                                </a>
                            </div>
                            <button
                                type="button"
                                onClick={copySelectedNumber}
                                className="focus-ring andma-front-action shrink-0 rounded-full bg-andma-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-hover)]"
                            >
                                {copied ? c.copied : c.copyNumber}
                            </button>
                        </div>
                    )}

                    <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
                        <div>
                            <ul className="divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
                                {pageItems.map((item) => {
                                    const active = selectedProvince === item.id;
                                    const tel = item.phone.replace(/\s+/g, '');
                                    return (
                                        <li key={item.id}>
                                            <button
                                                type="button"
                                                onClick={() => selectProvince(item.id)}
                                                aria-pressed={active}
                                                className={`andma-front-action focus-ring group flex w-full items-center justify-between gap-8 px-4 py-5 text-start transition sm:gap-10 sm:px-5 ${
                                                    active ? 'bg-[color-mix(in_srgb,var(--brand-surface)_70%,transparent)]' : 'hover:bg-[color-mix(in_srgb,var(--brand-surface)_60%,transparent)]'
                                                }`}
                                            >
                                                <span
                                                    className={`text-base font-semibold tracking-[-0.02em] ${
                                                        active ? 'text-andma-brand' : 'text-andma-ink'
                                                    }`}
                                                >
                                                    {item.province[locale]}
                                                </span>
                                                <a
                                                    href={`tel:${tel}`}
                                                    onClick={(event) => event.stopPropagation()}
                                                    className={`text-base font-medium tabular-nums transition ${
                                                        active
                                                            ? 'text-andma-brand'
                                                            : 'text-[var(--brand-muted)] group-hover:text-andma-brand'
                                                    }`}
                                                >
                                                    <bdi dir="ltr">{item.phone}</bdi>
                                                </a>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>

                            <div className="mt-4 flex items-center justify-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => goPage(-1)}
                                    className="focus-ring andma-front-action px-2 text-2xl font-light leading-none text-andma-brand transition hover:text-andma-ink"
                                    aria-label={c.previousPage}
                                >
                                    <span aria-hidden="true">&lt;</span>
                                </button>

                                <p className="text-xs tabular-nums text-[var(--brand-muted)]">
                                    {page + 1} / {pageCount}
                                </p>

                                <button
                                    type="button"
                                    onClick={() => goPage(1)}
                                    className="focus-ring andma-front-action px-2 text-2xl font-light leading-none text-andma-brand transition hover:text-andma-ink"
                                    aria-label={c.nextPage}
                                >
                                    <span aria-hidden="true">&gt;</span>
                                </button>
                            </div>
                        </div>

                        <ProvinceContactsMap
                            contacts={provincialContacts}
                            selectedId={selectedProvince}
                            onSelect={(id) => selectProvince(id, true)}
                            locale={locale}
                            hint={c.mapHint}
                        />
                    </div>
                </div>
            </section>

            <GetInTouchBand
                heading={t('helpTitle')}
                description={c.band}
                ctaLabel={t('callNow')}
                ctaHref={portalHref('contacts')}
                headingId="contact-cta-heading"
            />
        </PublicLayout>
    );
}
