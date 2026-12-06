import { Head, Link, usePage } from '@inertiajs/react';

import GetInTouchBand from '../components/GetInTouchBand';
import {
    hazardHref,
    hazardImage,
    hazardSummary,
    hazardTitle,
    type DisasterTypeRecord,
} from '../components/hazard';
import PortalHero from '../components/PortalHero';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText, type PortalSection } from '../components/portal-copy';
import type { PortalPhotoKey } from '../components/portal-media';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { ServiceItem, SharedProps, UiCopy } from '../types/page';
import type { LeadershipMemberRecord } from '../components/LeadershipChart';
import About from './About';
import ContactUs from './ContactUs';
import Directorates, { type DirectorateRecord } from './Directorates';
import Risk from './Risk';

interface PublicPortalProps {
    section: PortalSection;
    ui: UiCopy;
    services: ServiceItem[];
    directorates?: DirectorateRecord[];
    leadership?: LeadershipMemberRecord[];
    disaster_types?: DisasterTypeRecord[];
}

type ContentSection = Extract<PortalSection, 'preparedness'>;

const sectionPhoto: Record<ContentSection, PortalPhotoKey> = {
    preparedness: 'preparedness',
};

export default function PublicPortal({
    section,
    ui,
    services,
    directorates = [],
    leadership = [],
    disaster_types = [],
}: PublicPortalProps) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    if (section === 'contacts') {
        return <ContactUs ui={ui} />;
    }
    if (section === 'directorates') {
        return <Directorates ui={ui} directorates={directorates} />;
    }
    if (section === 'about') {
        return <About ui={ui} services={services} leadership={leadership} />;
    }
    if (section === 'risk') {
        return <Risk ui={ui} disaster_types={disaster_types} />;
    }

    // Dedicated routes own warnings / news / careers / opportunities / about.
    const content: ContentSection = 'preparedness';

    const heading = t(content);
    const intro = t('hazardsIntro');

    return (
        <PublicLayout ui={ui} current={content}>
            <Head title={`${heading} | ANDMA`} />
            <PortalHero
                eyebrow={t('cycleLine')}
                title={heading}
                intro={intro}
                primary={{ href: portalHref('contacts'), label: t('contacts') }}
                secondary={{ href: '/', label: ui.home }}
                photo={sectionPhoto[content]}
            />

            <div className={`${publicContainer} space-y-10 py-12 sm:space-y-12 sm:py-16`}>
                {content === 'preparedness' && (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {(
                                [
                                    { title: 'plan', body: 'planDetail' },
                                    { title: 'kit', body: 'kitDetail' },
                                ] as const
                            ).map(({ title, body }) => (
                                <article
                                    key={title}
                                    className="public-panel border-s-4 border-s-andma-brand p-6 sm:p-7"
                                >
                                    <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-andma-ink">
                                        {t(title)}
                                    </h2>
                                    <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                                        {t(body)}
                                    </p>
                                </article>
                            ))}
                        </div>
                        <div>
                            <p className="section-label">{t('cycleLine')}</p>
                            <h2 className="public-section-title mt-3">{t('hazardsTitle')}</h2>
                            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--brand-muted)]">
                                {t('hazardsIntro')}
                            </p>
                            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {disaster_types.length === 0 ? (
                                    <p className="text-sm text-[var(--brand-muted)] sm:col-span-2 xl:col-span-3">
                                        {t('hazardsEmpty')}
                                    </p>
                                ) : (
                                    disaster_types.map((hazard) => (
                                        <Link
                                            key={hazard.id}
                                            href={hazardHref(hazard.slug)}
                                            className="group overflow-hidden rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] transition hover:-translate-y-0.5"
                                        >
                                            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--brand-mint)]">
                                                <img
                                                    src={hazardImage(hazard)}
                                                    alt=""
                                                    className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="p-5">
                                                <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--brand-accent)] uppercase">
                                                    {hazard.code}
                                                </p>
                                                <h3 className="mt-2 text-base font-semibold tracking-[-0.02em] text-andma-ink group-hover:text-[var(--brand-primary)]">
                                                    {hazardTitle(hazard, locale)}
                                                </h3>
                                                {hazardSummary(hazard, locale) ? (
                                                    <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                        {hazardSummary(hazard, locale)}
                                                    </p>
                                                ) : null}
                                            </div>
                                        </Link>
                                    ))
                                )}
                            </div>
                            <div className="mt-6">
                                <Link
                                    href={portalHref('hazards')}
                                    className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
                                >
                                    {ui.hazards}
                                </Link>
                            </div>
                        </div>
                        <div className="flex flex-col gap-5 rounded-[1.75rem] bg-andma-brand p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
                            <div>
                                <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">
                                    {t('helpTitle')}
                                </h2>
                                <p className="mt-2 text-sm text-white/70">{t('helpIntro')}</p>
                            </div>
                            <Link
                                href={portalHref('contacts')}
                                className="focus-ring btn-danger inline-flex min-h-11 shrink-0 gap-2 px-5 text-sm"
                            >
                                <PortalIcon name="phone" className="size-4 shrink-0" />
                                {t('contacts')}
                            </Link>
                        </div>
                    </>
                )}

            </div>

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
