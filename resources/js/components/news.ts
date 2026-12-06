import { andmaOfficial } from './portal-media';

export type NewsCategory = 'news' | 'announcements' | 'media' | 'publications';

export type NewsArticle = {
    slug: string;
    category: NewsCategory | string;
    published_on: string;
    image: string;
    gallery: string[];
    source_url?: string | null;
    video_url?: string | null;
    document_url?: string | null;
    title: string;
    summary: string;
    body: string[];
};

export type CatalogMeta = {
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    category: string;
    q: string;
};

export type BoardSection = 'announcements' | 'publications';

const imageMap: Record<string, string> = {
    photoMeeting: andmaOfficial.photoMeeting,
    photoField: andmaOfficial.photoField,
    photoGallery1: andmaOfficial.photoGallery1,
    photoGallery2: andmaOfficial.photoGallery2,
    photoHq: andmaOfficial.photoHq,
    heroAndmaBuilding: andmaOfficial.heroAndmaBuilding,
    heroEocOps: andmaOfficial.heroEocOps,
    heroMineField: andmaOfficial.heroMineField,
    bandAmir: andmaOfficial.bandAmir,
    andmaField: andmaOfficial.andmaField,
    bannerPortal: andmaOfficial.bannerPortal,
    bannerAndma: andmaOfficial.bannerAndma,
    bannerEoc: andmaOfficial.bannerEoc,
};

export function newsHref(slug: string) {
    return `/news/${slug}`;
}

export function catalogHref(category: string, slug: string) {
    if (category === 'announcements') return `/announcements/${slug}`;
    if (category === 'publications') return `/publications/${slug}`;
    return newsHref(slug);
}

export function newsImage(src: string | undefined | null) {
    if (!src) return andmaOfficial.photoField;
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
        return src;
    }
    return imageMap[src] ?? andmaOfficial.photoField;
}

export function formatNewsDate(value: string, locale: 'en' | 'dr' | 'ps') {
    const date = new Date(`${value}T12:00:00`);
    if (Number.isNaN(date.getTime())) return value;

    const tag = locale === 'dr' ? 'fa-AF' : locale === 'ps' ? 'ps-AF' : 'en-GB';
    return new Intl.DateTimeFormat(tag, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(date);
}

export function youtubeEmbedUrl(url: string | null | undefined) {
    if (!url) return null;
    try {
        const parsed = new URL(url);
        if (parsed.hostname.includes('youtu.be')) {
            const id = parsed.pathname.replace('/', '');
            return id ? `https://www.youtube.com/embed/${id}` : null;
        }
        if (parsed.hostname.includes('youtube.com')) {
            const id = parsed.searchParams.get('v');
            return id ? `https://www.youtube.com/embed/${id}` : null;
        }
    } catch {
        return null;
    }
    return null;
}
