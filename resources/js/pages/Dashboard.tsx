import AndmaLogo from '../components/AndmaLogo';
import {
    BlogsPanel,
    GalleryAlbumsPanel,
    HazardsPanel,
    PagesPanel,
} from '../components/dashboard/CmsContentPanels';
import DashboardNavigation from '../components/dashboard/Navigation';
import Overview from '../components/dashboard/Overview';
import {
    DirectoratesPanel,
    LeadershipPanel,
    PartnersPanel,
    WarningsPanel,
} from '../components/dashboard/OrgContentPanels';
import {
    CareersPanel,
    Inbox,
    NewsForm,
    OpportunitiesPanel,
} from '../components/dashboard/StaffPanels';
import { RoleSelect } from '../components/dashboard/shared';
import { sectionMeta, type SectionId } from '../components/dashboard/nav';
import { DataTable, Modal, StatusPill, TableActions, TextButton } from '../components/dashboard/ui';
import PortalIcon from '../components/PortalIcon';
import ThemeToggle from '../components/ThemeToggle';
import { Form, Head, Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

type Role = 'admin' | 'staff' | 'member';
type Audience = Role | 'all';
type Account = { id: number; name: string; email: string; role: Role };
type Announcement = { id: number; title: string; body: string; audience: Audience };
type EmploymentType = 'full_time' | 'part_time' | 'contract' | 'temporary' | 'internship';
type JobOpening = {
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
};
type ContactMessage = {
    id: number;
    name: string;
    email: string;
    message: string;
    created_at: string;
};
type DisasterReport = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    province: string;
    location: string;
    hazard: string;
    details: string;
    created_at: string;
};
type VolunteerApplication = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    province: string;
    district: string;
    interest: string;
    availability: string;
    languages: string;
    experience: string | null;
    motivation: string;
    status: string;
    created_at: string;
};
type OpportunityKind = 'procurement' | 'partnership' | 'other';
type Opportunity = {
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
};
type BlogPost = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    body: string;
    cover_image: string | null;
    author_name: string | null;
    category: string | null;
    published_on: string | null;
    published: boolean;
};
type SitePage = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    body: string;
    sort_order: number;
    published: boolean;
};
type GalleryPhoto = {
    id: number;
    image_url: string;
    caption: string | null;
    sort_order: number;
    published: boolean;
};
type GalleryAlbum = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    cover_image: string | null;
    sort_order: number;
    published_on: string | null;
    published: boolean;
    photos?: GalleryPhoto[];
};
type Partner = {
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
type DirectorateKind = 'central' | 'provincial';
type Directorate = {
    id: number;
    kind: DirectorateKind;
    slug: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    body_en: string | null;
    body_dr: string | null;
    body_ps: string | null;
    phone: string | null;
    email: string | null;
    sort_order: number;
    published: boolean;
};
type LeadershipMember = {
    id: number;
    parent_id: number | null;
    slug: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    title_en: string;
    title_dr: string;
    title_ps: string;
    photo_url: string | null;
    bio_en: string | null;
    bio_dr: string | null;
    bio_ps: string | null;
    sort_order: number;
    published: boolean;
};
type Warning = {
    id: number;
    slug: string;
    title: string;
    warning_type: 'flood' | 'earthquake' | 'storm' | 'landslide' | 'drought' | 'mine' | 'other';
    severity: 'advisory' | 'watch' | 'warning' | 'emergency';
    status: 'draft' | 'active' | 'expired' | 'cancelled';
    starts_on: string | null;
    ends_on: string | null;
    details: string;
    location: string;
    latitude: number;
    longitude: number;
};
type Props = {
    user: Account;
    can_manage: boolean;
    accounts: Account[];
    announcements: Announcement[];
    contact_messages: ContactMessage[];
    disaster_reports: DisasterReport[];
    volunteer_applications: VolunteerApplication[];
    job_openings: JobOpening[];
    opportunities: Opportunity[];
    blog_posts?: BlogPost[];
    site_pages?: SitePage[];
    gallery_albums?: GalleryAlbum[];
    disaster_types?: {
        id: number;
        slug: string;
        code: string;
        title_en: string;
        title_dr: string;
        title_ps: string;
        summary_en: string | null;
        summary_dr: string | null;
        summary_ps: string | null;
        body_en: string | null;
        body_dr: string | null;
        body_ps: string | null;
        before_en: string | null;
        before_dr: string | null;
        before_ps: string | null;
        during_en: string | null;
        during_dr: string | null;
        during_ps: string | null;
        after_en: string | null;
        after_dr: string | null;
        after_ps: string | null;
        cover_image: string | null;
        icon: string | null;
        sort_order: number;
        published: boolean;
        publications?: {
            id: number;
            slug: string;
            title_en: string;
            document_url: string | null;
            sort_order: number;
            published: boolean;
        }[];
    }[];
    partners?: Partner[];
    directorates?: Directorate[];
    leadership_members?: LeadershipMember[];
    warnings?: Warning[];
};

const labels: Record<Audience, string> = {
    all: 'Everyone',
    admin: 'Administrators',
    staff: 'Staff',
    member: 'Members',
};



type Section = SectionId;


export default function Dashboard({
    user,
    can_manage,
    accounts,
    announcements,
    contact_messages = [],
    disaster_reports = [],
    volunteer_applications = [],
    job_openings = [],
    opportunities = [],
    blog_posts = [],
    site_pages = [],
    gallery_albums = [],
    disaster_types = [],
    partners = [],
    directorates = [],
    leadership_members = [],
    warnings = [],
}: Props) {
    const [section, setSection] = useState<Section>(can_manage ? 'overview' : 'news');
    const [composing, setComposing] = useState(false);
    const [composingJob, setComposingJob] = useState(false);
    const [composingOpportunity, setComposingOpportunity] = useState(false);
    const [composingBlog, setComposingBlog] = useState(false);
    const [composingPage, setComposingPage] = useState(false);
    const [composingGallery, setComposingGallery] = useState(false);
    const [composingHazard, setComposingHazard] = useState(false);
    const [composingPartner, setComposingPartner] = useState(false);
    const [composingDirectorate, setComposingDirectorate] = useState(false);
    const [composingLeadership, setComposingLeadership] = useState(false);
    const [composingWarning, setComposingWarning] = useState(false);
    const [creatingAccount, setCreatingAccount] = useState(false);
    const composeButton = useRef<HTMLButtonElement>(null);
    const composeJobButton = useRef<HTMLButtonElement>(null);
    const composeOpportunityButton = useRef<HTMLButtonElement>(null);
    const composeBlogButton = useRef<HTMLButtonElement>(null);
    const composePageButton = useRef<HTMLButtonElement>(null);
    const composeGalleryButton = useRef<HTMLButtonElement>(null);
    const composeHazardButton = useRef<HTMLButtonElement>(null);
    const composePartnerButton = useRef<HTMLButtonElement>(null);
    const composeDirectorateButton = useRef<HTMLButtonElement>(null);
    const composeLeadershipButton = useRef<HTMLButtonElement>(null);
    const composeWarningButton = useRef<HTMLButtonElement>(null);
    const [editing, setEditing] = useState<number>();
    const [editingJob, setEditingJob] = useState<number>();
    const [editingOpportunity, setEditingOpportunity] = useState<number>();
    const [editingBlog, setEditingBlog] = useState<number>();
    const [editingPage, setEditingPage] = useState<number>();
    const [editingGallery, setEditingGallery] = useState<number>();
    const [editingHazard, setEditingHazard] = useState<number>();
    const [editingPartner, setEditingPartner] = useState<number>();
    const [editingDirectorate, setEditingDirectorate] = useState<number>();
    const [editingLeadership, setEditingLeadership] = useState<number>();
    const [editingWarning, setEditingWarning] = useState<number>();
    const showOverview = can_manage && section === 'overview';
    const showInbox = can_manage && section === 'inbox';
    const showBlogs = can_manage && section === 'blogs';
    const showPages = can_manage && section === 'pages';
    const showGallery = can_manage && section === 'gallery';
    const showHazards = can_manage && section === 'hazards';
    const showDirectorates = can_manage && section === 'directorates';
    const showPartners = can_manage && section === 'partners';
    const showLeadership = can_manage && section === 'leadership';
    const showWarnings = can_manage && section === 'warnings';
    const showCareers = can_manage && section === 'careers';
    const showOpportunities = can_manage && section === 'opportunities';
    const showAccounts = can_manage && section === 'accounts';

    const [menuOpen, setMenuOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [query, setQuery] = useState('');
    const menuButton = useRef<HTMLButtonElement>(null);
    const heading = useRef<HTMLHeadingElement>(null);
    const publishGalleryTitle = useRef<HTMLInputElement>(null);
    const publishHazardTitle = useRef<HTMLInputElement>(null);
    const publishPartnerTitle = useRef<HTMLInputElement>(null);
    const publishDirectorateTitle = useRef<HTMLInputElement>(null);
    const publishLeadershipTitle = useRef<HTMLInputElement>(null);
    const publishWarningTitle = useRef<HTMLInputElement>(null);
    const focusTarget = useRef<
        | 'heading'
        | 'publish'
        | 'publish-job'
        | 'publish-opportunity'
        | 'publish-blog'
        | 'publish-page'
        | 'publish-gallery'
        | 'publish-hazard'
        | 'publish-partner'
        | 'publish-directorate'
        | 'publish-leadership'
        | 'publish-warning'
        | null
    >(null);
    const publishTitle = useRef<HTMLInputElement>(null);
    const publishJobTitle = useRef<HTMLInputElement>(null);
    const publishOpportunityTitle = useRef<HTMLInputElement>(null);
    const publishBlogTitle = useRef<HTMLInputElement>(null);
    const publishPageTitle = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 64rem)');
        function closeMobileMenu(event: MediaQueryListEvent) {
            if (event.matches) setMenuOpen(false);
        }

        desktop.addEventListener('change', closeMobileMenu);
        return () => desktop.removeEventListener('change', closeMobileMenu);
    }, []);

    useEffect(() => {
        const target = focusTarget.current;
        focusTarget.current = null;

        if (target === 'publish') publishTitle.current?.focus();
        if (target === 'publish-job') publishJobTitle.current?.focus();
        if (target === 'publish-opportunity') publishOpportunityTitle.current?.focus();
        if (target === 'publish-blog') publishBlogTitle.current?.focus();
        if (target === 'publish-page') publishPageTitle.current?.focus();
        if (target === 'publish-gallery') publishGalleryTitle.current?.focus();
        if (target === 'publish-hazard') publishHazardTitle.current?.focus();
        if (target === 'publish-partner') publishPartnerTitle.current?.focus();
        if (target === 'publish-directorate') publishDirectorateTitle.current?.focus();
        if (target === 'publish-leadership') publishLeadershipTitle.current?.focus();
        if (target === 'publish-warning') publishWarningTitle.current?.focus();
        if (target === 'heading') heading.current?.focus();
    }, [section, composing, composingJob, composingOpportunity, composingBlog, composingPage, composingGallery, composingHazard, composingPartner, composingDirectorate, composingLeadership, composingWarning]);

    function navigate(next: Section) {
        setMenuOpen(false);
        if (section === next) {
            heading.current?.focus();
            return;
        }

        focusTarget.current = 'heading';
        setSection(next);
    }

    function openComposer() {
        if (composing && section === 'news') {
            publishTitle.current?.focus();
            return;
        }

        focusTarget.current = 'publish';
        setComposing(true);
        setSection('news');
    }

    function closeComposer() {
        setComposing(false);
        composeButton.current?.focus();
    }

    function openJobComposer() {
        if (composingJob && section === 'careers') {
            publishJobTitle.current?.focus();
            return;
        }

        focusTarget.current = 'publish-job';
        setComposingJob(true);
        setSection('careers');
    }

    function closeJobComposer() {
        setComposingJob(false);
        composeJobButton.current?.focus();
    }

    function openOpportunityComposer() {
        if (composingOpportunity && section === 'opportunities') {
            publishOpportunityTitle.current?.focus();
            return;
        }

        focusTarget.current = 'publish-opportunity';
        setComposingOpportunity(true);
        setSection('opportunities');
    }

    function closeOpportunityComposer() {
        setComposingOpportunity(false);
        composeOpportunityButton.current?.focus();
    }

    function openBlogComposer() {
        if (composingBlog && section === 'blogs') {
            publishBlogTitle.current?.focus();
            return;
        }

        focusTarget.current = 'publish-blog';
        setComposingBlog(true);
        setSection('blogs');
    }

    function closeBlogComposer() {
        setComposingBlog(false);
        composeBlogButton.current?.focus();
    }

    function openPageComposer() {
        if (composingPage && section === 'pages') {
            publishPageTitle.current?.focus();
            return;
        }

        focusTarget.current = 'publish-page';
        setComposingPage(true);
        setSection('pages');
    }

    function closePageComposer() {
        setComposingPage(false);
        composePageButton.current?.focus();
    }

    function openGalleryComposer() {
        if (composingGallery && section === 'gallery') {
            publishGalleryTitle.current?.focus();
            return;
        }

        focusTarget.current = 'publish-gallery';
        setComposingGallery(true);
        setSection('gallery');
    }

    function closeGalleryComposer() {
        setComposingGallery(false);
        composeGalleryButton.current?.focus();
    }

    function openHazardComposer() {
        if (composingHazard && section === 'hazards') {
            publishHazardTitle.current?.focus();
            return;
        }

        focusTarget.current = 'publish-hazard';
        setComposingHazard(true);
        setSection('hazards');
    }

    function closeHazardComposer() {
        setComposingHazard(false);
        composeHazardButton.current?.focus();
    }

    function openPartnerComposer() {
        if (composingPartner && section === 'partners') {
            publishPartnerTitle.current?.focus();
            return;
        }
        focusTarget.current = 'publish-partner';
        setComposingPartner(true);
        setSection('partners');
    }

    function closePartnerComposer() {
        setComposingPartner(false);
        composePartnerButton.current?.focus();
    }

    function openDirectorateComposer() {
        if (composingDirectorate && section === 'directorates') {
            publishDirectorateTitle.current?.focus();
            return;
        }
        focusTarget.current = 'publish-directorate';
        setComposingDirectorate(true);
        setSection('directorates');
    }

    function closeDirectorateComposer() {
        setComposingDirectorate(false);
        composeDirectorateButton.current?.focus();
    }

    function openLeadershipComposer() {
        if (composingLeadership && section === 'leadership') {
            publishLeadershipTitle.current?.focus();
            return;
        }
        focusTarget.current = 'publish-leadership';
        setComposingLeadership(true);
        setSection('leadership');
    }

    function closeLeadershipComposer() {
        setComposingLeadership(false);
        composeLeadershipButton.current?.focus();
    }

    function openWarningComposer() {
        if (composingWarning && section === 'warnings') {
            publishWarningTitle.current?.focus();
            return;
        }
        focusTarget.current = 'publish-warning';
        setComposingWarning(true);
        setSection('warnings');
    }

    function closeWarningComposer() {
        setComposingWarning(false);
        composeWarningButton.current?.focus();
    }

    const roleLabel = user.role === 'admin' ? 'Administrator' : user.role === 'staff' ? 'Staff' : 'Member';
    const pageTitle = sectionMeta[section]?.label ?? 'Dashboard';
    const pageIntroBySection: Partial<Record<Section, string>> = {
        overview: `Welcome back, ${user.name}. Review inbox items, publish public content, and manage organization data in one place.`,
        inbox: 'Contact messages, disaster reports, and volunteer applications from the public portal.',
        warnings: 'Publish official early warnings with severity, location, and map coordinates.',
        hazards: 'Manage public disaster-type pages, guidance, and related publications.',
        news: 'Share internal announcements with staff audiences.',
        blogs: 'Draft and publish official blog posts for the public site.',
        pages: 'Create institutional pages and publish them on the public portal.',
        gallery: 'Publish photo albums and manage gallery images for the public site.',
        directorates: 'Manage central and provincial directorate pages in English, Dari, and Pashto.',
        partners: 'Publish partner profiles shown on the public partners page and homepage.',
        leadership: 'Maintain the leadership tree shown on the About page.',
        careers: 'Publish and manage open positions on the public careers page.',
        opportunities: 'Publish procurement notices, partnerships, and other opportunities.',
        accounts: 'Create accounts and update staff roles.',
    };
    const pageIntro = pageIntroBySection[section] ?? 'Manage ANDMA workspace content.';
    const userInitials =
        user.name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase() ?? '')
            .join('') || 'A';
    const searchMatches =
        query.trim().length > 1
            ? Object.values(sectionMeta).filter((item) =>
                  item.label.toLowerCase().includes(query.trim().toLowerCase()),
              )
            : [];

    return (
        <div className="dashboard-workspace min-h-dvh font-sans text-andma-ink">
            <Head title="Dashboard" />

            <div className="dashboard-shell flex min-h-dvh w-full flex-col lg:flex-row">
                {can_manage ? (
                    <aside
                        className={`dashboard-rail sticky top-0 z-20 hidden h-dvh shrink-0 flex-col transition-[width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] lg:flex lg:h-auto lg:min-h-full ${
                            sidebarOpen ? 'w-60' : 'w-[4.5rem]'
                        }`}
                    >
                        <div className={`flex h-14 items-center gap-2 px-3 ${sidebarOpen ? '' : 'justify-center'}`}>
                            <Link
                                href="/"
                                className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand"
                                title="ANDMA"
                            >
                                <AndmaLogo className="size-8 shrink-0 rounded-lg" />
                                {sidebarOpen ? (
                                    <span className="truncate text-[0.95rem] font-semibold tracking-[-0.03em]">
                                        ANDMA
                                    </span>
                                ) : null}
                            </Link>
                            {sidebarOpen ? (
                                <button
                                    type="button"
                                    onClick={() => setSidebarOpen(false)}
                                    className="ms-auto grid size-8 place-items-center rounded-lg text-andma-ink-soft transition hover:bg-white hover:text-andma-ink"
                                    aria-label="Collapse sidebar"
                                >
                                    <PortalIcon name="arrow" className="size-3.5 rotate-180" />
                                </button>
                            ) : null}
                        </div>
                        <div className={`flex-1 overflow-y-auto pb-3 ${sidebarOpen ? 'px-2.5' : 'px-1.5'}`}>
                            {!sidebarOpen ? (
                                <button
                                    type="button"
                                    onClick={() => setSidebarOpen(true)}
                                    className="mb-2 grid size-10 w-full place-items-center rounded-xl text-andma-ink-soft transition hover:bg-white hover:text-andma-ink"
                                    aria-label="Expand sidebar"
                                >
                                    <PortalIcon name="menu" className="size-4" />
                                </button>
                            ) : null}
                            <DashboardNavigation
                                section={section}
                                navigate={navigate}
                                variant="rail"
                                collapsed={!sidebarOpen}
                            />
                        </div>
                        <div className={`border-t border-[#ebecef] p-2.5 ${sidebarOpen ? '' : 'flex justify-center'}`}>
                            <Link
                                href="/"
                                title="Public site"
                                className={`flex items-center gap-2 rounded-xl text-[13px] font-medium text-andma-ink-soft transition hover:bg-white hover:text-andma-ink ${
                                    sidebarOpen ? 'min-h-9 px-2.5' : 'grid size-10 place-items-center'
                                }`}
                            >
                                <PortalIcon name="globe" className="size-4" />
                                {sidebarOpen ? <span>Public site</span> : null}
                            </Link>
                        </div>
                    </aside>
                ) : null}

                <div className="flex min-w-0 flex-1 flex-col">
                    <header
                        className="dashboard-topbar sticky top-0 z-30"
                        onKeyDown={(event) => {
                            if (event.key === 'Escape') {
                                if (menuOpen) {
                                    setMenuOpen(false);
                                    menuButton.current?.focus();
                                }
                                if (query) setQuery('');
                            }
                        }}
                    >
                        <div className="flex h-14 items-center gap-3 px-4 sm:px-5 lg:px-6">
                            {can_manage ? (
                                <button
                                    ref={menuButton}
                                    type="button"
                                    aria-expanded={menuOpen}
                                    aria-controls="dashboard-mobile-navigation"
                                    onClick={() => setMenuOpen((open) => !open)}
                                    className="grid size-9 place-items-center rounded-lg text-andma-ink transition hover:bg-[#f1f2f6] lg:hidden"
                                    aria-label="Open menu"
                                >
                                    <PortalIcon name="menu" className="size-4" />
                                </button>
                            ) : (
                                <Link
                                    href="/"
                                    className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand"
                                >
                                    <AndmaLogo className="size-8 shrink-0 rounded-lg" />
                                    <span className="text-sm font-semibold tracking-[-0.03em]">ANDMA</span>
                                </Link>
                            )}

                            <div className="hidden min-w-0 sm:block">
                                <p className="truncate text-sm font-semibold tracking-[-0.02em]">{pageTitle}</p>
                            </div>

                            <label className="relative ms-auto min-w-0 max-w-md flex-1">
                                <span className="sr-only">Search sections</span>
                                <PortalIcon
                                    name="search"
                                    className="pointer-events-none absolute start-3 top-1/2 size-3.5 -translate-y-1/2 text-andma-ink-soft"
                                />
                                <input
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder="Search..."
                                    className="dashboard-search h-9 w-full rounded-lg border border-transparent bg-[#f4f5f7] py-0 ps-9 pe-3 text-sm text-andma-ink outline-none transition placeholder:text-andma-ink-soft focus:border-[#e2e5eb] focus:bg-white"
                                />
                                {searchMatches.length > 0 ? (
                                    <ul className="absolute inset-x-0 top-[calc(100%+0.35rem)] z-40 overflow-hidden rounded-xl border border-[#e8eaef] bg-white py-1 shadow-[0_16px_40px_-20px_rgba(15,40,80,0.35)]">
                                        {searchMatches.map((item) => (
                                            <li key={item.id}>
                                                <button
                                                    type="button"
                                                    className="flex w-full items-center gap-2.5 px-3 py-2 text-start text-sm hover:bg-[#f7f8fb]"
                                                    onClick={() => {
                                                        navigate(item.id);
                                                        setQuery('');
                                                    }}
                                                >
                                                    <PortalIcon name={item.icon} className="size-3.5 text-andma-ink-soft" />
                                                    {item.label}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}
                            </label>

                            <div className="flex shrink-0 items-center gap-1">
                                {can_manage ? (
                                    <button
                                        type="button"
                                        onClick={() => navigate('inbox')}
                                        className="relative grid size-9 place-items-center rounded-lg text-andma-ink-soft transition hover:bg-[#f1f2f6] hover:text-andma-ink"
                                        aria-label="Inbox"
                                    >
                                        <PortalIcon name="mail" className="size-4" />
                                        {contact_messages.length +
                                            disaster_reports.length +
                                            volunteer_applications.length >
                                        0 ? (
                                            <span className="absolute top-1.5 end-1.5 size-1.5 rounded-full bg-andma-red" />
                                        ) : null}
                                    </button>
                                ) : null}
                                <ThemeToggle className="inline-flex size-9 items-center justify-center rounded-lg text-andma-ink-soft transition hover:bg-[#f1f2f6] hover:text-andma-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand" />
                                <div className="ms-1 hidden items-center gap-2 border-s border-[#ebecef] ps-3 sm:flex">
                                    <span className="grid size-8 place-items-center rounded-full bg-andma-brand text-[11px] font-bold text-white">
                                        {userInitials}
                                    </span>
                                    <div className="min-w-0 leading-tight">
                                        <p className="max-w-28 truncate text-sm font-medium xl:max-w-40" title={user.name}>
                                            {user.name}
                                        </p>
                                        <p className="text-[11px] text-andma-ink-soft">{roleLabel}</p>
                                    </div>
                                </div>
                                <Form action="/logout" method="post">
                                    {({ processing }) => (
                                        <button
                                            disabled={processing}
                                            className="ms-1 h-9 rounded-lg px-2.5 text-xs font-semibold text-andma-ink-soft transition hover:bg-[#f1f2f6] hover:text-andma-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand"
                                        >
                                            Sign out
                                        </button>
                                    )}
                                </Form>
                            </div>
                        </div>
                        {can_manage && (
                            <div
                                id="dashboard-mobile-navigation"
                                hidden={!menuOpen}
                                className="border-t border-[#ebecef] bg-white px-3 py-3 lg:hidden"
                            >
                                <DashboardNavigation section={section} navigate={navigate} />
                            </div>
                        )}
                    </header>

                    <main className="dashboard-main min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-7">
                        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                            <div className="min-w-0">
                                <p className="text-sm text-andma-ink-soft">
                                    {showOverview ? 'Manage and track your portal' : pageIntro}
                                </p>
                                <h1
                                    ref={heading}
                                    tabIndex={-1}
                                    className="mt-1 font-display text-[clamp(1.7rem,3vw,2.35rem)] font-semibold tracking-[-0.045em] text-andma-ink"
                                >
                                    {showOverview ? 'Operations dashboard' : pageTitle}
                                </h1>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {can_manage &&
                                !showOverview &&
                                !showAccounts &&
                                !showInbox &&
                                !showCareers &&
                                !showOpportunities &&
                                !showBlogs &&
                                !showPages &&
                                !showGallery &&
                                !showDirectorates &&
                                !showPartners &&
                                !showLeadership &&
                                !showWarnings &&
                                !showHazards ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeButton}
                                        onClick={openComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New announcement
                                    </button>
                                ) : null}
                                {showWarnings ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeWarningButton}
                                        onClick={openWarningComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New warning
                                    </button>
                                ) : null}
                                {showBlogs ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeBlogButton}
                                        onClick={openBlogComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New blog post
                                    </button>
                                ) : null}
                                {showPages ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composePageButton}
                                        onClick={openPageComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New page
                                    </button>
                                ) : null}
                                {showGallery ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeGalleryButton}
                                        onClick={openGalleryComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New album
                                    </button>
                                ) : null}
                                {showHazards ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeHazardButton}
                                        onClick={openHazardComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New disaster type
                                    </button>
                                ) : null}
                                {showDirectorates ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeDirectorateButton}
                                        onClick={openDirectorateComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New directorate
                                    </button>
                                ) : null}
                                {showPartners ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composePartnerButton}
                                        onClick={openPartnerComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New partner
                                    </button>
                                ) : null}
                                {showLeadership ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeLeadershipButton}
                                        onClick={openLeadershipComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New member
                                    </button>
                                ) : null}
                                {showCareers ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeJobButton}
                                        onClick={openJobComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New job opening
                                    </button>
                                ) : null}
                                {showOpportunities ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        ref={composeOpportunityButton}
                                        onClick={openOpportunityComposer}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New opportunity
                                    </button>
                                ) : null}
                                {showAccounts ? (
                                    <button
                                        type="button"
                                        className="portal-button inline-flex min-h-11 items-center gap-2"
                                        onClick={() => setCreatingAccount(true)}
                                    >
                                        <span aria-hidden="true" className="text-base leading-none">
                                            +
                                        </span>
                                        New user
                                    </button>
                                ) : null}
                            </div>
                        </div>
                    {showOverview ? (
                        <Overview
                            announcements={announcements}
                            accounts={accounts}
                            contactMessages={contact_messages}
                            disasterReports={disaster_reports}
                            volunteerApplications={volunteer_applications}
                            jobOpenings={job_openings}
                            opportunities={opportunities}
                            blogPosts={blog_posts}
                            sitePages={site_pages}
                            galleryAlbums={gallery_albums}
                            partners={partners}
                            directorates={directorates}
                            leadershipMembers={leadership_members}
                            warnings={warnings}
                            openNews={() => navigate('news')}
                            openAccounts={() => navigate('accounts')}
                            openInbox={() => navigate('inbox')}
                            openCareers={() => navigate('careers')}
                            openOpportunities={() => navigate('opportunities')}
                            openBlogs={() => navigate('blogs')}
                            openPages={() => navigate('pages')}
                            openGallery={() => navigate('gallery')}
                            openPartners={() => navigate('partners')}
                            openDirectorates={() => navigate('directorates')}
                            openLeadership={() => navigate('leadership')}
                            openWarnings={() => navigate('warnings')}
                            openHazards={() => navigate('hazards')}
                            disasterTypes={disaster_types}
                        />
                    ) : showInbox ? (
                        <Inbox
                            contactMessages={contact_messages}
                            disasterReports={disaster_reports}
                            volunteerApplications={volunteer_applications}
                        />
                    ) : showWarnings ? (
                        <WarningsPanel
                            warnings={warnings}
                            composing={composingWarning}
                            editing={editingWarning}
                            setEditing={setEditingWarning}
                            titleRef={publishWarningTitle}
                            closeComposer={closeWarningComposer}
                        />
                    ) : showBlogs ? (
                        <BlogsPanel
                            posts={blog_posts}
                            composing={composingBlog}
                            editing={editingBlog}
                            setEditing={setEditingBlog}
                            titleRef={publishBlogTitle}
                            closeComposer={closeBlogComposer}
                        />
                    ) : showPages ? (
                        <PagesPanel
                            pages={site_pages}
                            composing={composingPage}
                            editing={editingPage}
                            setEditing={setEditingPage}
                            titleRef={publishPageTitle}
                            closeComposer={closePageComposer}
                        />
                    ) : showGallery ? (
                        <GalleryAlbumsPanel
                            albums={gallery_albums}
                            composing={composingGallery}
                            editing={editingGallery}
                            setEditing={setEditingGallery}
                            titleRef={publishGalleryTitle}
                            closeComposer={closeGalleryComposer}
                        />
                    ) : showHazards ? (
                        <HazardsPanel
                            hazards={disaster_types}
                            composing={composingHazard}
                            editing={editingHazard}
                            setEditing={setEditingHazard}
                            titleRef={publishHazardTitle}
                            closeComposer={closeHazardComposer}
                        />
                    ) : showDirectorates ? (
                        <DirectoratesPanel
                            directorates={directorates}
                            composing={composingDirectorate}
                            editing={editingDirectorate}
                            setEditing={setEditingDirectorate}
                            titleRef={publishDirectorateTitle}
                            closeComposer={closeDirectorateComposer}
                        />
                    ) : showPartners ? (
                        <PartnersPanel
                            partners={partners}
                            composing={composingPartner}
                            editing={editingPartner}
                            setEditing={setEditingPartner}
                            titleRef={publishPartnerTitle}
                            closeComposer={closePartnerComposer}
                        />
                    ) : showLeadership ? (
                        <LeadershipPanel
                            members={leadership_members}
                            composing={composingLeadership}
                            editing={editingLeadership}
                            setEditing={setEditingLeadership}
                            titleRef={publishLeadershipTitle}
                            closeComposer={closeLeadershipComposer}
                        />
                    ) : showCareers ? (
                        <CareersPanel
                            openings={job_openings}
                            composing={composingJob}
                            editing={editingJob}
                            setEditing={setEditingJob}
                            titleRef={publishJobTitle}
                            closeComposer={closeJobComposer}
                        />
                    ) : showOpportunities ? (
                        <OpportunitiesPanel
                            opportunities={opportunities}
                            composing={composingOpportunity}
                            editing={editingOpportunity}
                            setEditing={setEditingOpportunity}
                            titleRef={publishOpportunityTitle}
                            closeComposer={closeOpportunityComposer}
                        />
                    ) : showAccounts ? (
                        <>
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <h2 className="text-base font-semibold tracking-[-0.02em]">User accounts</h2>
                                <StatusPill>
                                    {accounts.length} {accounts.length === 1 ? 'account' : 'accounts'}
                                </StatusPill>
                            </div>
                            <DataTable columns={['Name', 'Email', 'Role', '']} empty="No accounts yet.">
                                {accounts.map((account) => (
                                    <tr key={account.id}>
                                        <td className="font-medium whitespace-nowrap">{account.name}</td>
                                        <td className="break-all text-andma-ink-soft">{account.email}</td>
                                        <td>
                                            {account.role === 'admin' ? (
                                                <StatusPill tone="brand">Administrator</StatusPill>
                                            ) : (
                                                <StatusPill>
                                                    {account.role === 'staff' ? 'Staff' : 'Member'}
                                                </StatusPill>
                                            )}
                                        </td>
                                        <td>
                                            {account.role === 'admin' ? (
                                                <span className="text-xs text-andma-ink-soft">Protected</span>
                                            ) : (
                                                <Form
                                                    key={account.role}
                                                    action={`/accounts/${account.id}/role`}
                                                    method="put"
                                                    className="flex flex-wrap items-center justify-end gap-2"
                                                >
                                                    {({ errors, processing, isDirty, recentlySuccessful }) => (
                                                        <>
                                                            <select
                                                                name="role"
                                                                defaultValue={
                                                                    account.role === 'staff' ? 'staff' : 'member'
                                                                }
                                                                aria-label={`Role for ${account.name}`}
                                                                className="rounded-lg border border-[#e8eaef] bg-[#f7f8fb] px-2.5 py-1.5 text-xs"
                                                            >
                                                                <option value="member">Member</option>
                                                                <option value="staff">Staff</option>
                                                            </select>
                                                            <button
                                                                className="rounded-full bg-andma-ink px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                                                                disabled={processing || !isDirty}
                                                            >
                                                                Save
                                                            </button>
                                                            {errors.role && (
                                                                <span role="alert" className="text-xs text-andma-red">
                                                                    {errors.role}
                                                                </span>
                                                            )}
                                                            {recentlySuccessful && (
                                                                <small
                                                                    role="status"
                                                                    className="text-xs text-emerald-700"
                                                                >
                                                                    Saved
                                                                </small>
                                                            )}
                                                        </>
                                                    )}
                                                </Form>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </DataTable>
                            <Modal
                                open={creatingAccount}
                                title="Create a user"
                                onClose={() => setCreatingAccount(false)}
                            >
                                <Form
                                    action="/accounts"
                                    method="post"
                                    className="portal-form"
                                    resetOnSuccess
                                    resetOnError={['password']}
                                    onSuccess={() => setCreatingAccount(false)}
                                >
                                    {({ errors, processing, recentlySuccessful }) => (
                                        <>
                                            <label>
                                                Name
                                                <input name="name" autoComplete="off" maxLength={120} required />
                                                {errors.name && <span role="alert">{errors.name}</span>}
                                            </label>
                                            <label>
                                                Email address
                                                <input
                                                    name="email"
                                                    type="email"
                                                    autoComplete="off"
                                                    maxLength={255}
                                                    required
                                                />
                                                {errors.email && <span role="alert">{errors.email}</span>}
                                            </label>
                                            <label>
                                                Initial password
                                                <input
                                                    name="password"
                                                    type="password"
                                                    autoComplete="new-password"
                                                    minLength={12}
                                                    required
                                                />
                                                {errors.password && <span role="alert">{errors.password}</span>}
                                            </label>
                                            <RoleSelect role="member" label="Role" />
                                            {errors.role && <p role="alert">{errors.role}</p>}
                                            <div className="flex items-center gap-4">
                                                <button className="portal-button" disabled={processing}>
                                                    Create user
                                                </button>
                                                <button
                                                    type="button"
                                                    className="text-sm font-semibold hover:underline"
                                                    onClick={() => setCreatingAccount(false)}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                            {recentlySuccessful && <small role="status">User created.</small>}
                                        </>
                                    )}
                                </Form>
                            </Modal>
                        </>
                    ) : (
                        <>
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <h2 className="text-base font-semibold tracking-[-0.02em]">Published updates</h2>
                                <StatusPill>
                                    {announcements.length} {announcements.length === 1 ? 'update' : 'updates'}
                                </StatusPill>
                            </div>
                            <DataTable
                                columns={can_manage ? ['Title', 'Audience', 'Message', ''] : ['Title', 'Audience', 'Message']}
                                empty="No announcements yet."
                            >
                                {announcements.map((item) => (
                                    <tr key={item.id}>
                                        <td className="max-w-[14rem] font-medium wrap-anywhere">{item.title}</td>
                                        <td>
                                            <StatusPill>{labels[item.audience]}</StatusPill>
                                        </td>
                                        <td className="max-w-md">
                                            <p className="line-clamp-2 text-andma-ink-soft wrap-anywhere">{item.body}</p>
                                        </td>
                                        {can_manage ? (
                                            <td>
                                                <TableActions>
                                                    <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                                    <Form
                                                        action={`/announcement-listings/${item.id}`}
                                                        method="delete"
                                                        onBefore={() => window.confirm(`Delete “${item.title}”?`)}
                                                    >
                                                        {({ processing }) => (
                                                            <button
                                                                disabled={processing}
                                                                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-red-dark hover:bg-andma-red-soft"
                                                            >
                                                                Delete
                                                            </button>
                                                        )}
                                                    </Form>
                                                </TableActions>
                                            </td>
                                        ) : null}
                                    </tr>
                                ))}
                            </DataTable>
                            {can_manage ? (
                                <>
                                    <Modal open={composing} title="New announcement" onClose={closeComposer}>
                                        <NewsForm titleRef={publishTitle} cancel={closeComposer} />
                                    </Modal>
                                    <Modal
                                        open={editing !== undefined}
                                        title="Edit announcement"
                                        onClose={() => setEditing(undefined)}
                                    >
                                        {(() => {
                                            const item = announcements.find((entry) => entry.id === editing);
                                            return item ? (
                                                <NewsForm item={item} close={() => setEditing(undefined)} />
                                            ) : null;
                                        })()}
                                    </Modal>
                                </>
                            ) : null}
                        </>
                    )}
                </main>
                </div>
            </div>
        </div>
    );
}
