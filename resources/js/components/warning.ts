export type WarningType =
    | 'flood'
    | 'earthquake'
    | 'storm'
    | 'landslide'
    | 'drought'
    | 'mine'
    | 'other';

export type WarningSeverity = 'advisory' | 'watch' | 'warning' | 'emergency';

export type WarningStatus = 'draft' | 'active' | 'expired' | 'cancelled';

export type WarningRecord = {
    id: number;
    slug: string;
    title: string;
    warning_type: WarningType;
    severity: WarningSeverity;
    status: WarningStatus;
    starts_on: string | null;
    ends_on: string | null;
    details: string;
    location: string;
    latitude: number;
    longitude: number;
    created_at: string;
    updated_at: string;
};

export const warningTypeLabels: Record<WarningType, string> = {
    flood: 'Flood',
    earthquake: 'Earthquake',
    storm: 'Storm',
    landslide: 'Landslide',
    drought: 'Drought',
    mine: 'Mine action',
    other: 'Other',
};

export const warningSeverityLabels: Record<WarningSeverity, string> = {
    advisory: 'Advisory',
    watch: 'Watch',
    warning: 'Warning',
    emergency: 'Emergency',
};

export const warningStatusLabels: Record<WarningStatus, string> = {
    draft: 'Draft',
    active: 'Active',
    expired: 'Expired',
    cancelled: 'Cancelled',
};

export const warningTypeTone: Record<WarningType, string> = {
    flood: '#1d6fd8',
    earthquake: '#c98912',
    storm: '#5b6fbf',
    landslide: '#8a6a45',
    drought: '#c45c12',
    mine: '#7a3b3b',
    other: '#3850a0',
};

export const warningSeverityTone: Record<WarningSeverity, string> = {
    advisory: '#3850a0',
    watch: '#c98912',
    warning: '#d97706',
    emergency: '#e84848',
};

export function warningHref(slug: string) {
    return `/warnings/${slug}`;
}

export function isDemoWarning(warning: Pick<WarningRecord, 'title' | 'details'>) {
    return (
        /^\[Demo\]/i.test(warning.title) ||
        /^Demo preview only/i.test(warning.details.trim())
    );
}

export function warningDisplayTitle(title: string) {
    return title.replace(/^\[Demo\]\s*/i, '');
}

export function warningDisplayBlocks(details: string) {
    return details
        .split(/\n+/)
        .map((block) => block.trim())
        .filter((block) => block.length > 0 && !/^Demo preview only/i.test(block));
}

export function formatWarningPeriod(
    startsOn: string | null,
    endsOn: string | null,
    locale = 'en',
): string {
    const start = formatWarningDate(startsOn, locale);
    const end = formatWarningDate(endsOn, locale);
    if (start && end) return `${start} – ${end}`;
    if (start) return `From ${start}`;
    if (end) return `Until ${end}`;
    return 'Period not set';
}

export function formatWarningDate(value: string | null, locale = 'en'): string | null {
    if (!value) return null;
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    const tag = locale === 'dr' ? 'fa-AF' : locale === 'ps' ? 'ps-AF' : 'en-GB';
    return new Intl.DateTimeFormat(tag, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(date);
}
