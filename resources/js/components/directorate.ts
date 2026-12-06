import type { LocaleCode } from '../types/page';

export type DirectorateRecord = {
    id: number;
    kind: 'central' | 'provincial';
    slug: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    body_en?: string | null;
    body_dr?: string | null;
    body_ps?: string | null;
    phone: string | null;
    email: string | null;
    sort_order: number;
};

export function directorateHref(slug: string) {
    return `/directorates/${slug}`;
}

export function localizedDirectorateName(row: DirectorateRecord, locale: LocaleCode) {
    if (locale === 'dr') return row.name_dr;
    if (locale === 'ps') return row.name_ps;
    return row.name_en;
}

export function localizedDirectorateSummary(row: DirectorateRecord, locale: LocaleCode) {
    if (locale === 'dr') return row.summary_dr;
    if (locale === 'ps') return row.summary_ps;
    return row.summary_en;
}

export function localizedDirectorateBody(row: DirectorateRecord, locale: LocaleCode) {
    if (locale === 'dr') return row.body_dr ?? row.summary_dr;
    if (locale === 'ps') return row.body_ps ?? row.summary_ps;
    return row.body_en ?? row.summary_en;
}

export function phoneHref(phone: string) {
    return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
