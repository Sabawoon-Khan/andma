import mazeTop from '../../images/digetra/hero-maze-pattern-top.png';
import mazeMask from '../../images/digetra/hero-maze-pattern.png';
import ctaLattice from '../../images/digetra/cta-side-lattice.png';
import ctaRibbon from '../../images/digetra/cta-mesh-ribbon.png';

import bandAmir from '../../images/andma-hero-band-e-amir.jpg';
import bannerAndma from '../../images/andma-web/banner-andma.jpg';
import bannerEoc from '../../images/andma-web/banner-eoc.jpg';
import bannerMine from '../../images/andma-web/banner-mine.jpg';
import bannerPortal from '../../images/andma-web/banner-portal.jpg';
import heroAndmaBuilding from '../../images/andma-web/hero-andma-building.jpg';
import heroEocOps from '../../images/andma-web/hero-eoc-ops.jpg';
import heroMineField from '../../images/andma-web/hero-mine-field.jpg';
import photoHq from '../../images/andma-web/photo-hq.jpg';
import photoMeeting from '../../images/andma-web/photo-news-2.jpg';
import photoField from '../../images/andma-web/photo-news-3.jpg';
import photoGallery1 from '../../images/andma-web/photo-gallery-1.jpg';
import photoGallery2 from '../../images/andma-web/photo-gallery-2.jpg';
import photoCallCenter from '../../images/andma-web/photo-call-center.webp';
import andmaMark from '../../images/andma-web/andma-mark.png';
import andmaField from '../../images/slides/real/andma-field.jpg';

const heroHome = photoField;
const heroLakes = photoGallery2;
const heroPreparedness = photoGallery1;
const heroWarnings = heroAndmaBuilding;
const heroContact = photoMeeting;
const heroField = andmaField;

export const digetraChrome = {
    mazeTop,
    mazeMask,
    ctaLattice,
    ctaRibbon,
} as const;

/** Modern Afghanistan photography for ANDMA blue / red branding. */
export const portalPhotos = {
    home: heroHome,
    contacts: heroContact,
    warnings: heroWarnings,
    preparedness: heroPreparedness,
    risk: heroWarnings,
    about: heroField,
    news: heroLakes,
    directorates: bandAmir,
    careers: photoMeeting,
    opportunities: photoHq,
    volunteers: photoField,
    mandate: photoHq,
} as const;

/** Official media from andma.gov.af, plus clean hero crops. */
export const andmaOfficial = {
    mark: andmaMark,
    bannerAndma,
    bannerEoc,
    bannerMine,
    bannerPortal,
    heroAndmaBuilding,
    heroEocOps,
    heroMineField,
    photoHq,
    photoMeeting,
    photoField,
    photoGallery1,
    photoGallery2,
    photoCallCenter,
    bandAmir,
    andmaField,
} as const;

export type PortalPhotoKey = keyof typeof portalPhotos;
