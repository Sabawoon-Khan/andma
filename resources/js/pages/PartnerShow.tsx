import { Head, Link, usePage } from '@inertiajs/react';

import GetInTouchBand from '../components/GetInTouchBand';
import {
    partnerBody,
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

function splitBlocks(text: string) {
    return text
        .split(/\n+/)
        .map((block) => block.trim())
        .filter(Boolean);
}

export default function PartnerShow({
    ui,
    partner,
    related,
}: {
    ui: UiCopy;
    partner: PartnerRecord;
    related: PartnerRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const name = partnerName(partner, locale);
    const focus = partnerFocus(partner, locale);
    const summary = partnerSummary(partner, locale);
    const body = partnerBody(partner, locale);
    const blocks = body ? splitBlocks(body) : [];

    return (
        <PublicLayout ui={ui} current="partners">
            <Head title={`${name} | ${ui.partners}`} />

            <section className="border-b border-[var(--brand-border)] bg-[var(--brand-cream)] py-12 sm:py-16">
                <div className={publicContainer}>
                    <Link
                        href="/partners"
                        className="andma-front-action public-link mb-6 inline-flex min-h-11 items-center gap-2 text-sm"
                    >
                        <PortalIcon name="arrow" className="size-4 rotate-180 rtl:rotate-0" />
                        {t('partnersAll')}
                    </Link>

                    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-12">
                        <div className="flex min-h-[11rem] items-center justify-center rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-8 py-10 shadow-[var(--brand-shadow)] sm:min-h-[13rem]">
                            <img
                                src={partner.logo_url}
                                alt=""
                                className="max-h-24 w-full object-contain sm:max-h-28"
                                draggable={false}
                            />
                        </div>
                        <div>
                            {focus ? (
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                                    {focus}
                                </p>
                            ) : null}
                            <h1 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.85rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                {name}
                            </h1>
                            {summary ? (
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--brand-muted)] sm:text-lg">
                                    {summary}
                                </p>
                            ) : null}
                            {partner.website_url ? (
                                <a
                                    href={partner.website_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="andma-front-action focus-ring mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-semibold text-white"
                                >
                                    {t('partnersWebsite')}
                                    <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                </a>
                            ) : null}
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-20">
                <div className={`${publicContainer} grid gap-10 lg:grid-cols-12`}>
                    <article className="lg:col-span-8">
                        <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                            {t('partnersAboutTitle')}
                        </h2>
                        <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--brand-muted)]">
                            {blocks.length > 0 ? (
                                blocks.map((block) => <p key={block.slice(0, 48)}>{block}</p>)
                            ) : (
                                <p>{t('partnersEmptyDetail')}</p>
                            )}
                        </div>
                    </article>

                    <aside className="lg:col-span-4">
                        <div className="rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-cream)] p-6">
                            <h3 className="text-sm font-semibold tracking-[0.12em] text-andma-ink uppercase">
                                {t('partnersHowTitle')}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                                {t('partnersHowBody')}
                            </p>
                            <Link
                                href={portalHref('about')}
                                className="andma-front-action mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]"
                            >
                                {t('learnAbout')}
                                <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                            </Link>
                        </div>
                    </aside>
                </div>
            </section>

            {related.length > 0 ? (
                <section className="border-t border-[var(--brand-border)] bg-[var(--brand-cream)] py-14 sm:py-16">
                    <div className={publicContainer}>
                        <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                            {t('partnersRelated')}
                        </h2>
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {related.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        href={partnerHref(item.slug)}
                                        className="andma-front-action focus-ring flex h-full flex-col items-center rounded-[1.35rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-5 py-6 text-center transition hover:shadow-[var(--brand-shadow)]"
                                    >
                                        <img
                                            src={item.logo_url}
                                            alt=""
                                            className="max-h-14 w-full object-contain"
                                            loading="lazy"
                                            draggable={false}
                                        />
                                        <span className="mt-4 text-sm font-semibold text-andma-ink">
                                            {partnerName(item, locale)}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            ) : null}

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
