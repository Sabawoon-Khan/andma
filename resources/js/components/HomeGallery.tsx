import { Link, usePage } from '@inertiajs/react';

import PortalIcon from './PortalIcon';
import { portalHref, portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { HomeGalleryAlbum, SharedProps, UiCopy } from '../types/page';

export default function HomeGallery({
    ui,
    albums = [],
}: {
    ui: UiCopy;
    albums?: HomeGalleryAlbum[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const featured = albums[0];
    const rest = albums.slice(1, 4);

    return (
        <section
            aria-labelledby="field-gallery"
            className="scroll-mt-24 border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-20 sm:py-24"
        >
            <div className={publicContainer}>
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-2xl">
                        <p className="section-label">{ui.gallery}</p>
                        <h2
                            id="field-gallery"
                            className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold tracking-[-0.035em] text-andma-ink"
                        >
                            {ui.gallery}
                        </h2>
                        <p className="mt-4 text-base text-[var(--brand-muted)]">{t('galleryIntro')}</p>
                    </div>
                    <Link href={portalHref('gallery')} className="focus-ring btn-ghost h-11 bg-[var(--brand-surface)] px-5 text-sm">
                        {t('viewGallery')}
                    </Link>
                </div>

                {albums.length === 0 ? (
                    <p className="text-sm text-[var(--brand-muted)]">{t('galleryEmpty')}</p>
                ) : (
                    <div className="grid gap-4 lg:grid-cols-12">
                        {featured ? (
                            <Link
                                href={`/gallery/${featured.slug}`}
                                className="group relative overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] lg:col-span-7"
                            >
                                <div className="relative aspect-[16/11] overflow-hidden bg-[var(--brand-mint)] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]">
                                    {featured.cover_image ? (
                                        <img
                                            src={featured.cover_image}
                                            alt=""
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                                        />
                                    ) : null}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1228]/80 via-[#0b1228]/20 to-transparent" />
                                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                                        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-white/70 uppercase">
                                            {t('openAlbum')}
                                        </p>
                                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                                            {featured.title}
                                        </h3>
                                        {featured.summary ? (
                                            <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/75">
                                                {featured.summary}
                                            </p>
                                        ) : null}
                                    </div>
                                </div>
                            </Link>
                        ) : null}

                        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                            {rest.map((album) => (
                                <Link
                                    key={album.id}
                                    href={`/gallery/${album.slug}`}
                                    className="group grid overflow-hidden rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] sm:grid-cols-[7.5rem_1fr] lg:grid-cols-[8.5rem_1fr]"
                                >
                                    <div className="aspect-[16/10] overflow-hidden bg-[var(--brand-mint)] sm:aspect-auto sm:min-h-[7.5rem]">
                                        {album.cover_image ? (
                                            <img
                                                src={album.cover_image}
                                                alt=""
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                                            />
                                        ) : null}
                                    </div>
                                    <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-base font-semibold text-andma-ink group-hover:text-[var(--brand-primary)]">
                                                {album.title}
                                            </h3>
                                            {album.summary ? (
                                                <p className="mt-1 line-clamp-2 text-sm text-[var(--brand-muted)]">
                                                    {album.summary}
                                                </p>
                                            ) : null}
                                        </div>
                                        <PortalIcon
                                            name="arrow"
                                            className="size-4 shrink-0 text-[var(--brand-accent)] transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                        />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
