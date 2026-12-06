import { Head, Link, usePage } from '@inertiajs/react';

import galleryFallback from '../../images/andma-web/photo-gallery-1.jpg';
import PortalIcon from '../components/PortalIcon';
import { portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type GalleryPhoto = {
    id: number;
    image_url: string;
    caption: string | null;
    alt_text: string | null;
    sort_order: number;
};

type GalleryAlbum = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    cover_image: string | null;
    photos?: GalleryPhoto[];
};

export default function GalleryShow({
    ui,
    album,
    related,
}: {
    ui: UiCopy;
    album: GalleryAlbum;
    related: GalleryAlbum[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const photos = album.photos ?? [];
    const hero = album.cover_image || photos[0]?.image_url || galleryFallback;

    return (
        <PublicLayout ui={ui} current="gallery">
            <Head title={album.title} />
            <article>
                <section className="relative isolate overflow-hidden border-b border-[var(--brand-border)]">
                    <div className="absolute inset-0">
                        <img
                            src={hero}
                            alt=""
                            className="h-full w-full object-cover object-center"
                            draggable={false}
                        />
                        <div
                            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,40,0.58)_0%,rgba(10,18,40,0.4)_40%,rgba(10,18,40,0.9)_100%)]"
                            aria-hidden
                        />
                    </div>

                    <div
                        className={`${publicContainer} relative z-10 pt-[calc(var(--site-header-offset,7.75rem)+2rem)] pb-12 sm:pb-16`}
                    >
                        <Link
                            href="/gallery"
                            className="andma-front-action focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/16"
                        >
                            <PortalIcon name="arrow" className="size-3.5 rotate-180 rtl:rotate-0" />
                            {t('galleryBack')}
                        </Link>

                        <div className="mt-8 max-w-3xl">
                            <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-white/65 uppercase">
                                {ui.gallery}
                            </p>
                            <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
                                {album.title}
                            </h1>
                            {album.summary ? (
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                                    {album.summary}
                                </p>
                            ) : null}
                            <p className="mt-5 inline-flex rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white/85 backdrop-blur-md">
                                {photos.length} {t('galleryPhotos')}
                            </p>
                        </div>
                    </div>
                </section>

                <section className={`${publicContainer} py-12 sm:py-16`}>
                    {photos.length === 0 ? (
                        <div className="rounded-[1.75rem] border border-dashed border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 py-14 text-center">
                            <p className="text-sm text-[var(--brand-muted)]">{t('galleryEmpty')}</p>
                        </div>
                    ) : (
                        <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
                            {photos.map((photo, index) => (
                                <figure
                                    key={photo.id}
                                    className="group mb-4 break-inside-avoid overflow-hidden rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] sm:mb-5"
                                >
                                    <div className="overflow-hidden">
                                        <img
                                            src={photo.image_url}
                                            alt={photo.alt_text || photo.caption || ''}
                                            className={`w-full object-cover transition duration-700 group-hover:scale-[1.03] ${
                                                index % 5 === 0 ? 'aspect-[4/5]' : index % 3 === 0 ? 'aspect-[16/11]' : 'aspect-[4/3]'
                                            }`}
                                            loading="lazy"
                                        />
                                    </div>
                                    {photo.caption ? (
                                        <figcaption className="px-4 py-3.5 text-sm leading-relaxed text-[var(--brand-muted)]">
                                            {photo.caption}
                                        </figcaption>
                                    ) : null}
                                </figure>
                            ))}
                        </div>
                    )}
                </section>

                {related.length > 0 ? (
                    <section className="border-t border-[var(--brand-border)] bg-[var(--brand-cream)] py-14 sm:py-16">
                        <div className={publicContainer}>
                            <div className="flex flex-wrap items-end justify-between gap-3">
                                <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink sm:text-3xl">
                                    {t('galleryRelated')}
                                </h2>
                                <Link
                                    href="/gallery"
                                    className="andma-front-action focus-ring inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]"
                                >
                                    {t('galleryBack')}
                                    <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                                </Link>
                            </div>

                            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {related.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/gallery/${item.slug}`}
                                        className="group overflow-hidden rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] transition hover:-translate-y-1"
                                    >
                                        <div className="aspect-[16/11] overflow-hidden bg-[var(--brand-mint)]">
                                            <img
                                                src={item.cover_image || galleryFallback}
                                                alt=""
                                                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                                                draggable={false}
                                            />
                                        </div>
                                        <div className="flex items-center justify-between gap-3 p-4">
                                            <span className="min-w-0 truncate text-sm font-semibold text-andma-ink group-hover:text-[var(--brand-primary)]">
                                                {item.title}
                                            </span>
                                            <PortalIcon
                                                name="arrow"
                                                className="size-3.5 shrink-0 text-[var(--brand-accent)] transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                            />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                ) : null}
            </article>
        </PublicLayout>
    );
}
