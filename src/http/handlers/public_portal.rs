use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::locale::{self, Locale};
use crate::models::{Directorate, DisasterType, LeadershipMember};

pub async fn show(Params(section): Params<String>, session: Session) -> laravel::Result<Page> {
    if !is_section(&section) {
        return Err(laravel::abort(404).into());
    }

    let copy = locale::home_copy(Locale::from_session(&session));
    let directorates = if section == "directorates" {
        Directorate::query()
            .filter(Directorate::published.eq(true))
            .order_by(Directorate::sort_order.asc())
            .order_by(Directorate::id.asc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let leadership = if section == "about" {
        LeadershipMember::query()
            .filter(LeadershipMember::published.eq(true))
            .order_by(LeadershipMember::sort_order.asc())
            .order_by(LeadershipMember::id.asc())
            .get()
            .await?
    } else {
        Vec::new()
    };
    let disaster_types = if section == "preparedness" || section == "risk" {
        DisasterType::query()
            .filter(DisasterType::is_published())
            .order_by(DisasterType::sort_order.asc())
            .order_by(DisasterType::id.asc())
            .get()
            .await?
    } else {
        Vec::new()
    };

    Ok(inertia::render(
        "PublicPortal",
        props! {
            section,
            ui => copy.ui,
            services => copy.services,
            directorates,
            leadership,
            disaster_types
        },
    ))
}

pub(super) fn is_section(section: &str) -> bool {
    matches!(
        section,
        "warnings"
            | "risk"
            | "preparedness"
            | "contacts"
            | "about"
            | "news"
            | "directorates"
            | "careers"
            | "opportunities"
            | "partners"
            | "volunteers"
            | "incidents"
    )
}
