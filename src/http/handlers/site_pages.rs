use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::locale::{self, Locale};
use crate::models::{SitePage, User, UserPolicy};

#[laravel::input(fills = SitePage)]
#[validate(authorize(UserPolicy::administer))]
pub struct SitePageInput {
    #[validate(required, max_length(160), unique(SitePage::slug, ignore = route("site_page")))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(required, max_length(50000))]
    body: String,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = SitePage)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewSitePage {
    #[validate(required, max_length(160), unique(SitePage::slug))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(required, max_length(50000))]
    body: String,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let pages = SitePage::query()
        .filter(SitePage::is_published())
        .order_by(SitePage::sort_order.asc())
        .order_by(SitePage::id.asc())
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "SitePages",
        props! { pages, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let page = SitePage::query()
        .filter(SitePage::slug.eq(&slug) & SitePage::is_published())
        .first_or_fail()
        .await?;

    let related = SitePage::query()
        .filter(SitePage::is_published() & SitePage::id.ne(page.id))
        .order_by(SitePage::sort_order.asc())
        .order_by(SitePage::id.asc())
        .limit(6)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "SitePageShow",
        props! { page, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewSitePage>) -> laravel::Result<Redirect> {
    create!(SitePage { ..input }).await?;
    Ok(Redirect::to("/dashboard/pages"))
}

pub async fn update(
    mut site_page: SitePage,
    Valid(input): Valid<SitePageInput>,
) -> laravel::Result<Redirect> {
    update!(site_page { ..input }).await?;
    Ok(Redirect::to("/dashboard/pages"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    site_page: SitePage,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    site_page.delete().await?;

    Ok(Redirect::to("/dashboard/pages"))
}
