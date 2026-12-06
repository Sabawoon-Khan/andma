use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use laravel::model::Relation;

use crate::models::{
    Announcement, BlogPost, ContactMessage, Directorate, DisasterPublication, DisasterReport,
    DisasterType, GalleryAlbum, GalleryPhoto, JobOpening, LeadershipMember, Opportunity, Partner,
    SitePage, User, UserPolicy, VolunteerApplication, Warning,
};

#[laravel::auth::page(home)]
pub async fn show(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let can_manage = UserPolicy::administer(&user);
    let announcements = Announcement::query().order_by(Announcement::id.desc());
    let announcements = if can_manage {
        announcements.get().await?
    } else {
        announcements
            .filter(Announcement::audience.eq("all") | Announcement::audience.eq(&user.role))
            .get()
            .await?
    };
    let accounts = if can_manage {
        User::query().order_by(User::id.desc()).get().await?
    } else {
        Vec::new()
    };
    let contact_messages = if can_manage {
        ContactMessage::query()
            .order_by(ContactMessage::id.desc())
            .limit(50)
            .get()
            .await?
    } else {
        Vec::new()
    };
    let disaster_reports = if can_manage {
        DisasterReport::query()
            .order_by(DisasterReport::id.desc())
            .limit(50)
            .get()
            .await?
    } else {
        Vec::new()
    };
    let volunteer_applications = if can_manage {
        VolunteerApplication::query()
            .order_by(VolunteerApplication::id.desc())
            .limit(50)
            .get()
            .await?
    } else {
        Vec::new()
    };
    let job_openings = if can_manage {
        JobOpening::query().order_by(JobOpening::id.desc()).get().await?
    } else {
        Vec::new()
    };
    let opportunities = if can_manage {
        Opportunity::query()
            .order_by(Opportunity::id.desc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let blog_posts = if can_manage {
        BlogPost::query().order_by(BlogPost::id.desc()).get().await?
    } else {
        Vec::new()
    };
    let site_pages = if can_manage {
        SitePage::query()
            .order_by(SitePage::sort_order.asc())
            .order_by(SitePage::id.asc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let gallery_albums = if can_manage {
        GalleryAlbum::query()
            .order_by(GalleryAlbum::sort_order.asc())
            .order_by(GalleryAlbum::id.desc())
            .with(
                GalleryAlbum::photos.query(|photos| {
                    photos
                        .order_by(GalleryPhoto::sort_order.asc())
                        .order_by(GalleryPhoto::id.asc())
                }),
            )
            .get()
            .await?
    } else {
        Vec::new()
    };
    let partners = if can_manage {
        Partner::query()
            .order_by(Partner::sort_order.asc())
            .order_by(Partner::id.asc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let directorates = if can_manage {
        Directorate::query()
            .order_by(Directorate::sort_order.asc())
            .order_by(Directorate::id.asc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let leadership_members = if can_manage {
        LeadershipMember::query()
            .order_by(LeadershipMember::sort_order.asc())
            .order_by(LeadershipMember::id.asc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let warnings = if can_manage {
        Warning::query()
            .order_by(Warning::id.desc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let disaster_types = if can_manage {
        DisasterType::query()
            .order_by(DisasterType::sort_order.asc())
            .order_by(DisasterType::id.asc())
            .with(
                DisasterType::publications.query(|publications| {
                    publications
                        .order_by(DisasterPublication::sort_order.asc())
                        .order_by(DisasterPublication::id.asc())
                }),
            )
            .get()
            .await?
    } else {
        Vec::new()
    };

    Ok(inertia::render(
        "Dashboard",
        props! {
            user,
            can_manage,
            announcements,
            accounts,
            contact_messages,
            disaster_reports,
            volunteer_applications,
            job_openings,
            opportunities,
            blog_posts,
            site_pages,
            gallery_albums,
            partners,
            directorates,
            leadership_members,
            warnings,
            disaster_types
        },
    ))
}
