import type { LocaleCode } from '../types/page';

export type PartnerRecord = {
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

export function partnerHref(slug: string) {
    return `/partners/${slug}`;
}

export function partnerName(partner: PartnerRecord, locale: LocaleCode) {
    if (locale === 'dr') return partner.name_dr;
    if (locale === 'ps') return partner.name_ps;
    return partner.name_en;
}

export function partnerFocus(partner: PartnerRecord, locale: LocaleCode) {
    if (locale === 'dr') return partner.focus_dr;
    if (locale === 'ps') return partner.focus_ps;
    return partner.focus_en;
}

export function partnerSummary(partner: PartnerRecord, locale: LocaleCode) {
    if (locale === 'dr') return partner.summary_dr;
    if (locale === 'ps') return partner.summary_ps;
    return partner.summary_en;
}

export function partnerBody(partner: PartnerRecord, locale: LocaleCode) {
    if (locale === 'dr') return partner.body_dr;
    if (locale === 'ps') return partner.body_ps;
    return partner.body_en;
}
