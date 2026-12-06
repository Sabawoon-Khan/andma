import { Head, Link, usePage } from '@inertiajs/react';

import galleryFallback from '../../images/andma-web/photo-gallery-1.jpg';
import PortalIcon from '../components/PortalIcon';
import { portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type GalleryAlbum = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    cover_image: string | null;
    sort_order: number;
    published_on: string | null;
    photos_count?: number;
};

function AlbumCover({
    src,
    className = 'h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]',
}: {
    src: string | null;
    className?: string;
}) {
    return <img src={src || galleryFallback} alt="" className={className} draggable={false} />;
}

export default function Gallery({ ui, albums }: { ui: UiCopy; albums: GalleryAlbum[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const featured = albums[0];
    const secondary = albums.slice(1, 3);
    const rest = albums.slice(3);
    const photoTotal = albums.reduce((sum, album) => sum + (album.photos_count ?? 0), 0);

    return (
        <PublicLayout ui={ui} current="gallery">
            <Head title={ui.gallery} />

            <section className="relative isolate overflow-hidden border-b border-[var(--brand-border)]">
                <div className="absolute inset-0">
                    <AlbumCover
                        src={featured?.cover_image ?? null}
                        className="h-full w-full scale-[1.02] object-cover object-center"
                    />
                    <div
                        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,40,0.55)_0%,rgba(10,18,40,0.35)_38%,rgba(10,18,40,0.88)_100%)]"
                        aria-hidden
                    />
                    <div
                        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_15%_20%,rgba(56,80,160,0.35),transparent_60%)]"
                        aria-hidden
                    />
                </div>

                <div
                    className={`${publicContainer} relative z-10 pt-[calc(var(--site-header-offset,7.75rem)+2.5rem)] pb-14 sm:pb-16 lg:pb-20`}
                >
                    <div className="max-w-3xl">
                        <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-white/70 uppercase">
                            {ui.authority}
                        </p>
                        <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white">
                            {ui.gallery}
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                            {t('galleryIntro')}
                        </p>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center gap-6 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white backdrop-blur-md">
                            <p>
                                <span className="font-display text-xl font-semibold tracking-tight">
                                    {albums.length}
                                </span>
                                <span className="ms-2 text-white/65">{t('galleryAlbums')}</span>
                            </p>
                            <span className="h-4 w-px bg-white/20" aria-hidden />
                            <p>
                                <span className="font-display text-xl font-semibold tracking-tight">
                                    {photoTotal}
                                </span>
                                <span className="ms-2 text-white/65">{t('galleryPhotos')}</span>
                            </p>
                        </div>
                        {albums.length > 0 ? (
                            <a
                                href="#gallery-albums"
                                className="focus-ring andma-front-action inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#15244f] transition hover:bg-white/92 active:scale-[0.98]"
                            >
                                {t('galleryBrowse')}
                                <PortalIcon name="arrow" className="size-3.5 rtl:rotate-180" />
                            </a>
                        ) : null}
                    </div>
                </div>
            </section>

            <section id="gallery-albums" className="scroll-mt-28 bg-[var(--brand-bg)] py-14 sm:py-16 lg:py-20">
                <div className={publicContainer}>
                    {albums.length === 0 ? (
                        <div className="rounded-[1.85rem] border border-dashed border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 py-16 text-center">
                            <p className="text-sm text-[var(--brand-muted)]">{t('galleryEmpty')}</p>
                        </div>
                    ) : (
                        <>
                            {featured ? (
                                <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
                                    <Link
                                        href={`/gallery/${featured.slug}`}
                                        className="group relative isolate min-h-[22rem] overflow-hidden rounded-[1.85rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] sm:min-h-[26rem] lg:col-span-8 lg:min-h-[32rem]"
                                    >
                                        <AlbumCover src={featured.cover_image} />
                                        <div
                                            className="absolute inset-0 bg-gradient-to-t from-[#0b1228]/90 via-[#0b1228]/25 to-transparent transition duration-500 group-hover:from-[#0b1228]/95"
                                            aria-hidden
                                        />
                                        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                                            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/65 uppercase">
                                                {t('galleryFeatured')}
                                            </p>
                                            <h2 className="mt-3 max-w-xl font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-semibold tracking-[-0.04em] text-white">
                                                {featured.title}
                                            </h2>
                                            {featured.summary ? (
                                                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                                                    {featured.summary}
                                                </p>
                                            ) : null}
                                            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition group-hover:bg-white/22">
                                                {t('galleryOpen')}
                                                <PortalIcon
                                                    name="arrow"
                                                    className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                                                />
                                            </span>
                                        </div>
                                        {typeof featured.photos_count === 'number' ? (
                                            <span className="absolute end-4 top-4 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[0.7rem] font-semibold text-white backdrop-blur-md sm:end-6 sm:top-6">
                                                {featured.photos_count} {t('galleryPhotos')}
                                            </span>
                                        ) : null}
                                    </Link>

                                    <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                                        {secondary.map((album) => (
                                            <Link
                                                key={album.id}
                                                href={`/gallery/${album.slug}`}
                                                className="group relative isolate min-h-[14rem] overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] lg:min-h-0"
                                            >
                                                <AlbumCover src={album.cover_image} />
                                                <div
                                                    className="absolute inset-0 bg-gradient-to-t from-[#0b1228]/88 via-[#0b1228]/20 to-transparent"
                                                    aria-hidden
                                                />
                                                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                                                    <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-white">
                                                        {album.title}
                                                    </h2>
                                                    {typeof album.photos_count === 'number' ? (
                                                        <p className="mt-2 text-xs font-medium text-white/70">
                                                            {album.photos_count} {t('galleryPhotos')}
                                                        </p>
                                                    ) : null}
                                                </div>
                                            </Link>
                                        ))}
                                        {secondary.length === 0 ? (
                                            <div className="rounded-[1.75rem] border border-dashed border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 text-sm text-[var(--brand-muted)] lg:flex lg:items-center">
                                                {t('galleryIntro')}
                                            </div>
                                        ) : null}
                                    </div>
                                </div>
                            ) : null}

                            {rest.length > 0 ? (
                                <div className="mt-10 sm:mt-12">
                                    <div className="mb-5 flex items-end justify-between gap-3">
                                        <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                                            {t('galleryBrowse')}
                                        </h2>
                                        <p className="text-sm text-[var(--brand-muted)]">
                                            {rest.length} {t('galleryAlbums')}
                                        </p>
                                    </div>

                                    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                        {rest.map((album, index) => (
                                            <li key={album.id} className={index === 0 ? 'sm:col-span-2 xl:col-span-1' : ''}>
                                                <Link
                                                    href={`/gallery/${album.slug}`}
                                                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)] transition hover:-translate-y-1 hover:border-[var(--brand-border-strong)]"
                                                >
                                                    <div
                                                        className={`relative overflow-hidden bg-[var(--brand-mint)] ${
                                                            index % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                                                        }`}
                                                    >
                                                        <AlbumCover src={album.cover_image} />
                                                        <div
                                                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1228]/35 via-transparent to-transparent opacity-80"
                                                            aria-hidden
                                                        />
                                                        {typeof album.photos_count === 'number' ? (
                                                            <span className="absolute end-3 bottom-3 rounded-full bg-[color-mix(in_srgb,var(--brand-surface)_92%,transparent)] px-2.5 py-1 text-[0.7rem] font-semibold text-andma-ink backdrop-blur-sm">
                                                                {album.photos_count} {t('galleryPhotos')}
                                                            </span>
                                                        ) : null}
                                                    </div>
                                                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                                                        <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-andma-ink transition group-hover:text-[var(--brand-primary)]">
                                                            {album.title}
                                                        </h3>
                                                        {album.summary ? (
                                                            <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                                                                {album.summary}
                                                            </p>
                                                        ) : (
                                                            <span className="flex-1" />
                                                        )}
                                                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]">
                                                            {t('galleryOpen')}
                                                            <PortalIcon
                                                                name="arrow"
                                                                className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                                                            />
                                                        </span>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : null}
                        </>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
