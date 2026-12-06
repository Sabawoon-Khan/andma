import source from './andma-source-content.json';
import { portalHref, portalText, type PortalSection } from './portal-copy';
import type { LocaleCode } from '../types/page';

export type SearchHit = {
    id: string;
    title: string;
    body: string;
    href: string;
    external?: boolean;
};

const portalEntries: Array<{
    section: PortalSection;
    title: Parameters<ReturnType<typeof portalText>>[0];
    body: Parameters<ReturnType<typeof portalText>>[0];
}> = [
    { section: 'warnings', title: 'warnings', body: 'warningHelp' },
    { section: 'risk', title: 'risk', body: 'riskHelp' },
    { section: 'preparedness', title: 'preparedness', body: 'preparednessHelp' },
    { section: 'contacts', title: 'contacts', body: 'contactHelp' },
    { section: 'about', title: 'learnAbout', body: 'mandateIntro' },
    { section: 'news', title: 'newsHubTitle', body: 'newsHubIntro' },
    { section: 'announcements', title: 'announcementsTitle', body: 'announcementsIntro' },
    { section: 'publications', title: 'publicationsTitle', body: 'publicationsIntro' },
    { section: 'directorates', title: 'navWhatsNewAuthorityTitle', body: 'navWhatsNewAuthorityBody' },
    { section: 'careers', title: 'careersOpenRoles', body: 'careersHelp' },
];

function matches(haystack: string, needle: string): boolean {
    return haystack.toLowerCase().includes(needle);
}

export function searchPortal(locale: LocaleCode, rawQuery: string): SearchHit[] {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return [];

    const t = portalText(locale);
    const hits: SearchHit[] = [];

    for (const entry of portalEntries) {
        const title = t(entry.title);
        const body = t(entry.body);
        if (matches(title, q) || matches(body, q) || matches(entry.section, q)) {
            hits.push({
                id: `portal-${entry.section}`,
                title,
                body,
                href: portalHref(entry.section),
            });
        }
    }

    const localeSource = source[locale];
    for (const [key, section] of Object.entries(localeSource.sections)) {
        if (matches(section.title, q)) {
            hits.push({
                id: `source-section-${key}`,
                title: section.title,
                body: t('resources'),
                href: section.url,
                external: true,
            });
        }

        for (const item of section.items) {
            if (matches(item.title, q)) {
                hits.push({
                    id: `source-item-${item.url}`,
                    title: item.title,
                    body: section.title,
                    href: item.url,
                    external: true,
                });
            }
        }
    }

    return hits.slice(0, 24);
}
