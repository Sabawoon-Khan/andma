import { Head, Link, usePage } from '@inertiajs/react';

import GetInTouchBand from '../components/GetInTouchBand';
import {
    partnerFocus,
    partnerHref,
    partnerName,
    partnerSummary,
    type PartnerRecord,
} from '../components/partner';
import PortalIcon from '../components/PortalIcon';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

export default function Partners({ ui, partners }: { ui: UiCopy; partners: PartnerRecord[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <PublicLayout ui={ui} current="partners">
            <Head title={ui.partners} />

            <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)] py-16 sm:py-20">
                <div className={publicContainer}>
                    <p className="section-label">{t('partnersBadge')}</p>
                    <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                        {t('partnersPageTitle')}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--brand-muted)] sm:text-lg">
                        {t('partnersPageIntro')}
                    </p>
                </div>
            </section>

            <section className="py-16 sm:py-20">
                <div className={publicContainer}>
                    {partners.length === 0 ? (
                        <p className="text-base text-[var(--brand-muted)]">{t('partnersEmpty')}</p>
                    ) : (
                        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {partners.map((partner) => {
                                const name = partnerName(partner, locale);
                                const focus = partnerFocus(partner, locale);
                                const summary = partnerSummary(partner, locale);

                                return (
                                    <li key={partner.id}>
                                        <Link
                                            href={partnerHref(partner.slug)}
                                            className="andma-front-action focus-ring group flex h-full flex-col rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 shadow-[var(--brand-shadow)] transition hover:-translate-y-0.5"
                                        >
                                            <div className="flex h-28 items-center justify-center rounded-[1.35rem] bg-[var(--brand-cream)] px-6 sm:h-32">
                                                <img
                                                    src={partner.logo_url}
                                                    alt=""
                                                    className="max-h-16 w-full object-contain sm:max-h-20"
                                                    loading="lazy"
                                                    draggable={false}
                                                />
                                            </div>
                                            <h2 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-andma-ink">
                                                {name}
                                            </h2>
                                            {focus ? (
                                                <p className="mt-2 text-xs font-semibold tracking-[0.1em] text-[var(--brand-primary)] uppercase">
                                                    {focus}
                                                </p>
                                            ) : null}
                                            {summary ? (
                                                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                    {summary}
                                                </p>
                                            ) : null}
                                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]">
                                                {t('partnersReadMore')}
                                                <PortalIcon
                                                    name="arrow"
                                                    className="size-3.5 transition group-hover:translate-x-0.5 rtl:rotate-180"
                                                />
                                            </span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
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
