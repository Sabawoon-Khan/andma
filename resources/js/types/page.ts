export type LocaleCode = 'en' | 'ps' | 'dr';

export type SharedProps = {
    name: string;
    status: string | null;
    locale: LocaleCode;
    dir: 'ltr' | 'rtl';
};

export interface Alert {
    title: string;
    body: string;
}

export interface DirectorMessage {
    quote: string;
    attribution: string;
}

export interface NewsItem {
    date: string;
    title: string;
    excerpt: string;
}

export interface ServiceItem {
    num: string;
    title: string;
    body: string;
}

export interface UiCopy {
    authority: string;
    home: string;
    about: string;
    directorates: string;
    careers: string;
    opportunities: string;
    partners: string;
    volunteers: string;
    incidents: string;
    blogs: string;
    pages: string;
    gallery: string;
    hazards: string;
    news: string;
    announcements: string;
    publications: string;
    provinces: string;
    reportEmergency: string;
    heroEyebrow: string;
    heroLine: string;
    viewAlerts: string;
    readNews: string;
    leadership: string;
    fromDirector: string;
    updates: string;
    latestNews: string;
    viewAllNews: string;
    mandate: string;
    howServes: string;
    footerBlurb: string;
    addressLine: string;
    cityLine: string;
}

export type HomeGalleryPhoto = {
    id: number;
    image_url: string;
    caption: string | null;
    alt_text: string | null;
    sort_order: number;
};

export type HomeGalleryAlbum = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    cover_image: string | null;
    sort_order: number;
    photos?: HomeGalleryPhoto[];
    photos_count?: number;
};

export type HomePartner = {
    id: number;
    slug: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    logo_url: string;
    website_url: string | null;
    focus_en: string | null;
    focus_dr: string | null;
    focus_ps: string | null;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    body_en: string | null;
    body_dr: string | null;
    body_ps: string | null;
    sort_order: number;
    published: boolean;
};

export type HomeDisasterType = {
    id: number;
    slug: string;
    code: string;
    title_en: string;
    title_dr: string;
    title_ps: string;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    cover_image: string | null;
    sort_order: number;
};

export interface HomeProps {
    alert: Alert;
    director: DirectorMessage;
    news: NewsItem[];
    services: ServiceItem[];
    ui: UiCopy;
    galleryAlbums?: HomeGalleryAlbum[];
    partners?: HomePartner[];
    disasterTypes?: HomeDisasterType[];
}
