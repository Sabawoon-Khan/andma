import type { LocaleCode } from '../types/page';
import { formatCloseDate } from './career';

export type OpportunityKind = 'procurement' | 'partnership' | 'other';

export type OpportunityRecord = {
    id: number;
    slug: string;
    kind: OpportunityKind;
    title: string;
    department: string | null;
    location: string | null;
    reference_code: string | null;
    summary: string | null;
    body: string;
    contact_email: string | null;
    document_url: string | null;
    closes_on: string | null;
    published: boolean;
    created_at: string;
    updated_at: string;
};

const kindCopy = {
    en: {
        procurement: 'Procurement',
        partnership: 'Partnerships',
        other: 'Other',
    },
    dr: {
        procurement: 'تدارکات',
        partnership: 'مشارکت‌ها',
        other: 'سایر',
    },
    ps: {
        procurement: 'تدارکات',
        partnership: 'ملګرتیاوې',
        other: 'نور',
    },
} as const;

export function opportunityHref(slug: string) {
    return `/opportunities/${slug}`;
}

export function kindLabel(kind: OpportunityKind, locale: LocaleCode) {
    return kindCopy[locale][kind];
}

export function kindTone(kind: OpportunityKind) {
    switch (kind) {
        case 'procurement':
            return {
                badge: 'bg-[#eef2ff] text-[#243a6d]',
                bar: 'bg-andma-brand',
                soft: 'bg-[var(--brand-mint)]',
            };
        case 'partnership':
            return {
                badge: 'bg-[#ecfdf5] text-[#0f766e]',
                bar: 'bg-teal-600',
                soft: 'bg-teal-50',
            };
        default:
            return {
                badge: 'bg-[#fff7ed] text-[#c2410c]',
                bar: 'bg-orange-600',
                soft: 'bg-orange-50',
            };
    }
}

export { formatCloseDate };
