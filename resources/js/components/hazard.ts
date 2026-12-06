import heroMineField from '../../images/andma-web/hero-mine-field.jpg';
import heroAndmaBuilding from '../../images/andma-web/hero-andma-building.jpg';
import photoField1 from '../../images/andma-web/photo-field-1.jpg';
import modernStorm from '../../images/modern/modern-hero-storm.jpg';
import modernLakes from '../../images/modern/modern-hero-lakes.jpg';
import modernMountains from '../../images/modern/modern-hero-mountains.jpg';
import modernHerat from '../../images/modern/modern-hero-herat.jpg';
import modernValley from '../../images/modern/modern-hero-valley.jpg';
import type { LocaleCode } from '../types/page';

export type DisasterPublicationRecord = {
    id: number;
    slug: string;
    title_en: string;
    title_dr: string;
    title_ps: string;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    document_url: string | null;
    published_on: string | null;
    sort_order: number;
    published?: boolean;
};

export type DisasterTypeRecord = {
    id: number;
    slug: string;
    code: string;
    title_en: string;
    title_dr: string;
    title_ps: string;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    body_en?: string | null;
    body_dr?: string | null;
    body_ps?: string | null;
    before_en?: string | null;
    before_dr?: string | null;
    before_ps?: string | null;
    during_en?: string | null;
    during_dr?: string | null;
    during_ps?: string | null;
    after_en?: string | null;
    after_dr?: string | null;
    after_ps?: string | null;
    cover_image: string | null;
    icon: string | null;
    sort_order: number;
    published?: boolean;
    publications?: DisasterPublicationRecord[];
    publications_count?: number;
};

function pick(
    locale: LocaleCode,
    en: string | null | undefined,
    dr: string | null | undefined,
    ps: string | null | undefined,
) {
    if (locale === 'dr') return dr || en || '';
    if (locale === 'ps') return ps || en || '';
    return en || '';
}

const hazardTypeImages: Record<string, string> = {
    flood: modernLakes,
    earthquake: heroAndmaBuilding,
    landslide: modernMountains,
    storm: modernStorm,
    drought: modernHerat,
    mine: heroMineField,
    avalanche: modernMountains,
    heat: modernHerat,
    cold: modernValley,
    wind: modernStorm,
};

const hazardTypeFallback = photoField1;

export function hazardHref(slug: string) {
    return `/hazards/${slug}`;
}

/** Prefer curated type photography over generic DB cover paths. */
export function hazardImage(hazard: Pick<DisasterTypeRecord, 'slug' | 'icon' | 'cover_image'>) {
    return (
        hazardTypeImages[hazard.slug] ??
        (hazard.icon ? hazardTypeImages[hazard.icon] : undefined) ??
        hazard.cover_image ??
        hazardTypeFallback
    );
}

export function hazardTitle(hazard: DisasterTypeRecord, locale: LocaleCode) {
    return pick(locale, hazard.title_en, hazard.title_dr, hazard.title_ps);
}

export function hazardSummary(hazard: DisasterTypeRecord, locale: LocaleCode) {
    return pick(locale, hazard.summary_en, hazard.summary_dr, hazard.summary_ps) || null;
}

export function hazardBody(hazard: DisasterTypeRecord, locale: LocaleCode) {
    return pick(locale, hazard.body_en, hazard.body_dr, hazard.body_ps) || null;
}

export function hazardBefore(hazard: DisasterTypeRecord, locale: LocaleCode) {
    return pick(locale, hazard.before_en, hazard.before_dr, hazard.before_ps) || null;
}

export function hazardDuring(hazard: DisasterTypeRecord, locale: LocaleCode) {
    return pick(locale, hazard.during_en, hazard.during_dr, hazard.during_ps) || null;
}

export function hazardAfter(hazard: DisasterTypeRecord, locale: LocaleCode) {
    return pick(locale, hazard.after_en, hazard.after_dr, hazard.after_ps) || null;
}

export function publicationTitle(item: DisasterPublicationRecord, locale: LocaleCode) {
    return pick(locale, item.title_en, item.title_dr, item.title_ps);
}

export function publicationSummary(item: DisasterPublicationRecord, locale: LocaleCode) {
    return pick(locale, item.summary_en, item.summary_dr, item.summary_ps) || null;
}
