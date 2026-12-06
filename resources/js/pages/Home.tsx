import { Head, Link, usePage } from '@inertiajs/react';

import AuthorityWork from '../components/AuthorityWork';
import GetInTouchBand from '../components/GetInTouchBand';
import CallCenterBanner from '../components/CallCenterBanner';
import HomeEarthquakes from '../components/HomeEarthquakes';
import HomeGallery from '../components/HomeGallery';
import HomeHero from '../components/HomeHero';
import HomePartners from '../components/HomePartners';
import HomeWeather from '../components/HomeWeather';
import MinisterMessage from '../components/MinisterMessage';
import PortalAuroraHero from '../components/PortalAuroraHero';
import PublicServices from '../components/PublicServices';
import {
    hazardHref,
    hazardSummary,
    hazardTitle,
    type DisasterTypeRecord,
} from '../components/hazard';
import type { PartnerRecord } from '../components/partner';
import { andmaOfficial } from '../components/portal-media';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { HomeProps, SharedProps } from '../types/page';

const cycleSteps = [
    { title: 'prepareStep', body: 'prepareStepDetail' },
    { title: 'preventStep', body: 'preventStepDetail' },
    { title: 'respondStep', body: 'respondStepDetail' },
    { title: 'recoverStep', body: 'recoverStepDetail' },
] as const;

export default function Home({
    ui,
    galleryAlbums = [],
    partners = [],
    disasterTypes = [],
}: HomeProps) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <PublicLayout ui={ui}>
            <Head title={t('title')}>
                <meta head-key="description" name="description" content={ui.heroLine} />
            </Head>

            <PortalAuroraHero />
            <MinisterMessage />
            <HomePartners partners={partners as PartnerRecord[]} />
            <CallCenterBanner />
            <HomeWeather />
            <HomeEarthquakes />
            <HomeHero />
            <PublicServices />

            <section
                aria-labelledby="andma-cycle"
                className="scroll-mt-24 border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-24 sm:py-32"
            >
                <div className={publicContainer}>
                    <p className="section-label">{t('cycleLine')}</p>
                    <h2
                        id="andma-cycle"
                        className="mt-3 max-w-2xl font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                    >
                        {t('cycleTitle')}
                    </h2>
                    <p className="mt-4 max-w-2xl text-base text-[var(--brand-muted)]">{t('cycleIntro')}</p>
                    <ol className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {cycleSteps.map(({ title, body }, index) => (
                            <li
                                key={title}
                                className="rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 shadow-[var(--brand-shadow)]"
                            >
                                <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--brand-accent)]">
                                    {String(index + 1).padStart(2, '0')}
                                </p>
                                <h3 className="mt-4 text-lg font-semibold text-andma-ink">{t(title)}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">{t(body)}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section aria-labelledby="portal-mandate" className="scroll-mt-24 py-24 sm:py-32">
                <div
                    className={`${publicContainer} overflow-hidden rounded-[2rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)]`}
                >
                    <div className="grid lg:grid-cols-2">
                        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                            <p className="section-label">{t('slogan')}</p>
                            <h2
                                id="portal-mandate"
                                className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                            >
                                {t('mandateTitle')}
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)]">
                                {t('mandateIntro')}
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href={portalHref('about')} className="focus-ring btn-solid h-11 px-5 text-sm">
                                    {t('learnAbout')}
                                </Link>
                                <Link
                                    href={portalHref('news')}
                                    className="focus-ring btn-ghost h-11 bg-[var(--brand-bg)] px-5 text-sm"
                                >
                                    {ui.news}
                                </Link>
                            </div>
                        </div>
                        <div className="andma-front-media relative min-h-[18rem] bg-[var(--brand-mint)] lg:min-h-full">
                            <img
                                src={andmaOfficial.photoMeeting}
                                alt=""
                                width="1280"
                                height="854"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <div
                                className="pointer-events-none absolute inset-0"
                                style={{
                                    background: 'linear-gradient(to top, rgba(56,80,160,0.4), transparent 45%)',
                                }}
                                aria-hidden
                            />
                        </div>
                    </div>
                </div>
            </section>

            <AuthorityWork />
            <HomeGallery ui={ui} albums={galleryAlbums} />

            <section aria-labelledby="hazard-guidance" className="scroll-mt-24 py-24 sm:py-32">
                <div className={publicContainer}>
                    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                        <div className="max-w-2xl">
                            <p className="section-label">{ui.hazards}</p>
                            <h2
                                id="hazard-guidance"
                                className="mt-3 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                            >
                                {t('hazardsTitle')}
                            </h2>
                            <p className="mt-4 text-base text-[var(--brand-muted)]">{t('hazardsIntro')}</p>
                        </div>
                        <Link
                            href={portalHref('hazards')}
                            className="focus-ring btn-ghost h-10 bg-[var(--brand-surface)] px-4 text-sm"
                        >
                            {ui.hazards}
                        </Link>
                    </div>
                    {disasterTypes.length === 0 ? (
                        <p className="text-sm text-[var(--brand-muted)]">{t('hazardsEmpty')}</p>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {disasterTypes.map((hazard) => {
                                const record = hazard as DisasterTypeRecord;
                                return (
                                    <Link
                                        key={hazard.id}
                                        href={hazardHref(hazard.slug)}
                                        className="group rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-cream)] p-6 transition hover:-translate-y-0.5 hover:border-[var(--brand-primary)]/25"
                                    >
                                        <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-accent)] uppercase">
                                            {hazard.code}
                                        </p>
                                        <h3 className="mt-2 text-base font-semibold text-andma-ink group-hover:text-[var(--brand-primary)]">
                                            {hazardTitle(record, locale)}
                                        </h3>
                                        {hazardSummary(record, locale) ? (
                                            <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                {hazardSummary(record, locale)}
                                            </p>
                                        ) : null}
                                    </Link>
                                );
                            })}
                        </div>
                    )}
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
