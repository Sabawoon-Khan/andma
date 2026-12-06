import { Link, usePage } from '@inertiajs/react';
import { useId, useState } from 'react';

import { partnerHref, partnerName, type PartnerRecord } from './partner';
import PortalIcon from './PortalIcon';
import { portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps } from '../types/page';

function PartnerLogo({ partner, locale, duplicate }: { partner: PartnerRecord; locale: 'en' | 'dr' | 'ps'; duplicate?: boolean }) {
    const name = partnerName(partner, locale);

    return (
        <Link
            href={partnerHref(partner.slug)}
            className="andma-front-action focus-ring partners-marquee-item group inline-flex shrink-0 items-center justify-center px-8 sm:px-10"
            aria-label={name}
            tabIndex={duplicate ? -1 : undefined}
            aria-hidden={duplicate || undefined}
        >
            <img
                src={partner.logo_url}
                alt={duplicate ? '' : name}
                className="h-12 w-auto max-w-[10rem] object-contain opacity-85 transition duration-300 group-hover:scale-[1.05] group-hover:opacity-100 sm:h-14 sm:max-w-[11rem]"
                loading="lazy"
                draggable={false}
            />
        </Link>
    );
}

export default function HomePartners({ partners }: { partners: PartnerRecord[] }) {
    const { locale, dir } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const labelId = useId();
    const [paused, setPaused] = useState(false);

    if (partners.length === 0) {
        return null;
    }

    const loop = [...partners, ...partners];

    return (
        <section
            aria-labelledby={labelId}
            className="scroll-mt-24 border-y border-[var(--brand-border)] bg-[var(--brand-surface)] py-12 sm:py-14"
        >
            <div className={publicContainer}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="section-label">{t('partnersBadge')}</p>
                        <h2
                            id={labelId}
                            className="mt-2 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                        >
                            {t('partnersTitle')}
                        </h2>
                    </div>
                    <Link
                        href="/partners"
                        className="andma-front-action focus-ring inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]"
                    >
                        {t('partnersAll')}
                        <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                    </Link>
                </div>
            </div>

            <div
                className="partners-marquee mt-8"
                data-paused={paused ? 'true' : 'false'}
                data-dir={dir}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocusCapture={() => setPaused(true)}
                onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setPaused(false);
                    }
                }}
            >
                <div className="partners-marquee-track">
                    {loop.map((partner, index) => (
                        <PartnerLogo
                            key={`${partner.id}-${index}`}
                            partner={partner}
                            locale={locale}
                            duplicate={index >= partners.length}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
