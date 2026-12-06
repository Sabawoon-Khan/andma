import type { LocaleCode } from '../types/page';
import { portalText } from './portal-copy';

export type EmploymentType =
    | 'full_time'
    | 'part_time'
    | 'contract'
    | 'temporary'
    | 'internship';

export type JobOpeningRecord = {
    id: number;
    slug: string;
    title: string;
    department: string;
    location: string;
    employment_type: EmploymentType;
    description: string;
    requirements: string | null;
    application_email: string | null;
    application_url: string | null;
    closes_on: string | null;
    published: boolean;
    created_at: string;
    updated_at: string;
};

export function careerHref(slug: string) {
    return `/careers/${slug}`;
}

export function employmentTypeLabel(type: EmploymentType, locale: LocaleCode) {
    const t = portalText(locale);
    switch (type) {
        case 'part_time':
            return t('employmentPartTime');
        case 'contract':
            return t('employmentContract');
        case 'temporary':
            return t('employmentTemporary');
        case 'internship':
            return t('employmentInternship');
        default:
            return t('employmentFullTime');
    }
}

export function formatCloseDate(value: string | null, locale: LocaleCode) {
    if (!value) return null;
    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return value;
    const tag = locale === 'dr' ? 'fa-AF' : locale === 'ps' ? 'ps-AF' : 'en-GB';
    return new Intl.DateTimeFormat(tag, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(date);
}

export function formatShortDate(value: string | null, locale: LocaleCode) {
    if (!value) return null;
    const raw = value.includes('T') ? value : `${value}T00:00:00Z`;
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return value;
    const tag = locale === 'dr' ? 'fa-AF' : locale === 'ps' ? 'ps-AF' : 'en-GB';
    return new Intl.DateTimeFormat(tag, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(date);
}

export function formatPostedAgo(value: string, locale: LocaleCode) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;

    const diffMs = Date.now() - date.getTime();
    const minutes = Math.max(0, Math.floor(diffMs / 60000));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (locale === 'dr') {
        if (days >= 1) return `${days} روز پیش`;
        if (hours >= 1) return `${hours} ساعت پیش`;
        if (minutes >= 1) return `${minutes} دقیقه پیش`;
        return 'همین حالا';
    }

    if (locale === 'ps') {
        if (days >= 1) return `${days} ورځې مخکې`;
        if (hours >= 1) return `${hours} ساعتونه مخکې`;
        if (minutes >= 1) return `${minutes} دقیقې مخکې`;
        return 'همدا اوس';
    }

    if (days >= 1) return `${days} day${days === 1 ? '' : 's'} ago`;
    if (hours >= 1) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    if (minutes >= 1) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
    return 'Just now';
}

export function isNewOpening(value: string, withinDays = 14) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return false;
    return Date.now() - date.getTime() <= withinDays * 24 * 60 * 60 * 1000;
}
