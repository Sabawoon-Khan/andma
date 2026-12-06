import type { ComponentProps } from 'react';
import type PortalIcon from '../PortalIcon';

export type SectionId =
    | 'overview'
    | 'inbox'
    | 'warnings'
    | 'news'
    | 'blogs'
    | 'pages'
    | 'gallery'
    | 'hazards'
    | 'directorates'
    | 'partners'
    | 'leadership'
    | 'careers'
    | 'opportunities'
    | 'accounts';

type IconName = ComponentProps<typeof PortalIcon>['name'];

export const sections: { id: SectionId; label: string; icon: IconName }[] = [
    { id: 'overview', label: 'Overview', icon: 'overview' },
    { id: 'inbox', label: 'Inbox', icon: 'mail' },
    { id: 'warnings', label: 'Warnings', icon: 'warning' },
    { id: 'hazards', label: 'Disaster types', icon: 'warning' },
    { id: 'news', label: 'Announcements', icon: 'news' },
    { id: 'blogs', label: 'Blogs', icon: 'news' },
    { id: 'pages', label: 'Pages', icon: 'overview' },
    { id: 'gallery', label: 'Gallery', icon: 'map' },
    { id: 'directorates', label: 'Directorates', icon: 'shield' },
    { id: 'partners', label: 'Partners', icon: 'users' },
    { id: 'leadership', label: 'Leadership', icon: 'users' },
    { id: 'careers', label: 'Careers', icon: 'users' },
    { id: 'opportunities', label: 'Opportunities', icon: 'overview' },
    { id: 'accounts', label: 'Users & roles', icon: 'users' },
];

export const navGroups: { label: string; ids: SectionId[] }[] = [
    { label: 'Workspace', ids: ['overview', 'inbox'] },
    { label: 'Alerts & risk', ids: ['warnings', 'hazards'] },
    { label: 'Publish', ids: ['news', 'blogs', 'pages', 'gallery'] },
    { label: 'Organization', ids: ['directorates', 'partners', 'leadership'] },
    { label: 'Openings', ids: ['careers', 'opportunities'] },
    { label: 'Admin', ids: ['accounts'] },
];

export const sectionMeta = Object.fromEntries(sections.map((item) => [item.id, item])) as Record<
    SectionId,
    (typeof sections)[number]
>;

export function sectionPath(id: SectionId): string {
    return `/dashboard/${id}`;
}

export function isSectionId(value: string): value is SectionId {
    return value in sectionMeta;
}
