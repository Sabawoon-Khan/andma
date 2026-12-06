import bandAmir from '../../images/andma-hero-band-e-amir.jpg';
import heratCitadel from '../../images/andma-hero-herat-citadel.jpg';
import hinduKush from '../../images/andma-hero-hindu-kush.jpg';
import valleyPreparedness from '../../images/andma-hero-valley-preparedness.jpg';
import photoHq from '../../images/andma-web/photo-hq.jpg';
import photoEoc from '../../images/andma-web/photo-eoc.jpg';
import heroEocOps from '../../images/andma-web/hero-eoc-ops.jpg';
import heroMineField from '../../images/andma-web/hero-mine-field.jpg';
import photoMine1 from '../../images/andma-web/photo-mine-1.jpg';
import photoMeeting from '../../images/andma-web/photo-news-2.jpg';
import photo2026_1 from '../../images/andma-web/photo-2026-1.jpg';
import photo2026_2 from '../../images/andma-web/photo-2026-2.jpg';
import photo2026_3 from '../../images/andma-web/photo-2026-3.jpg';
import photo2026_4 from '../../images/andma-web/photo-2026-4.jpg';
import photo2026_5 from '../../images/andma-web/photo-2026-5.jpg';
import photoAid1 from '../../images/andma-web/photo-aid-1.jpg';
import photoAid3 from '../../images/andma-web/photo-aid-3.jpg';
import photoAid4 from '../../images/andma-web/photo-aid-4.jpg';
import photoField1 from '../../images/andma-web/photo-field-1.jpg';
import photoField2 from '../../images/andma-web/photo-field-2.jpg';
import photoField3 from '../../images/andma-web/photo-field-3.jpg';
import photoField4 from '../../images/andma-web/photo-field-4.jpg';
import andmaField from '../../images/slides/real/andma-field.jpg';
import mountainsAfg from '../../images/slides/real/mountains-afg.jpg';
import heratLandscape from '../../images/slides/real/herat-landscape.jpg';
import panjshir from '../../images/slides/real/panjshir.jpg';

import type { DirectorateRecord } from './directorate';

export const directorateHeroImage = bandAmir;

export const directorateIntroImage = photoHq;

const bySlug: Record<string, string> = {
    'head-of-staff': photoHq,
    'admin-finance': photo2026_2,
    personnel: photoMeeting,
    'international-relations': photo2026_1,
    'mine-action': heroMineField,
    'emergency-operations': heroEocOps,
    'prevention-risk': photoAid3,
    'media-publication': photo2026_3,
    'policy-planning': photo2026_4,
    'monitoring-evaluation': photo2026_5,
    'religious-guidance': photoField2,
    'internal-audit': photo2026_2,
    procurement: photoAid4,
};

const centralFallback = [
    photoHq,
    heroEocOps,
    heroMineField,
    photoMeeting,
    photoAid3,
    photo2026_1,
    photo2026_3,
    photoField1,
];

const provincialPool = [
    andmaField,
    mountainsAfg,
    heratLandscape,
    panjshir,
    hinduKush,
    heratCitadel,
    valleyPreparedness,
    photoField1,
    photoField2,
    photoField3,
    photoField4,
    photoAid1,
    photoEoc,
    photoMine1,
];

export function directorateCover(row: Pick<DirectorateRecord, 'slug' | 'kind' | 'sort_order'>): string {
    if (bySlug[row.slug]) {
        return bySlug[row.slug];
    }

    if (row.kind === 'central') {
        return centralFallback[Math.abs(row.sort_order) % centralFallback.length];
    }

    return provincialPool[Math.abs(row.sort_order) % provincialPool.length];
}
