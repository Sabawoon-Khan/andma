use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::locale::{self, Locale};
use crate::models::JobOpening;

pub async fn index(session: Session) -> laravel::Result<Page> {
    let openings = JobOpening::query()
        .filter(JobOpening::is_published())
        .order_by(JobOpening::id.desc())
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Careers",
        props! { openings, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let opening = JobOpening::query()
        .filter(JobOpening::slug.eq(&slug) & JobOpening::is_published())
        .first_or_fail()
        .await?;

    let related = JobOpening::query()
        .filter(JobOpening::is_published() & JobOpening::id.ne(opening.id))
        .order_by(JobOpening::id.desc())
        .limit(4)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "CareerShow",
        props! { opening, related, ui => copy.ui },
    ))
}
