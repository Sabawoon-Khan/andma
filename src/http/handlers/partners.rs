use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::locale::{self, Locale};
use crate::models::{Partner, User, UserPolicy};

#[laravel::input(fills = Partner)]
#[validate(authorize(UserPolicy::administer))]
pub struct PartnerInput {
    #[validate(required, max_length(160), unique(Partner::slug, ignore = route("partner")))]
    slug: String,
    #[validate(required, max_length(160))]
    name_en: String,
    #[validate(required, max_length(160))]
    name_dr: String,
    #[validate(required, max_length(160))]
    name_ps: String,
    #[validate(required, max_length(500))]
    logo_url: String,
    #[validate(max_length(500))]
    website_url: Option<String>,
    #[validate(max_length(160))]
    focus_en: Option<String>,
    #[validate(max_length(160))]
    focus_dr: Option<String>,
    #[validate(max_length(160))]
    focus_ps: Option<String>,
    #[validate(max_length(500))]
    summary_en: Option<String>,
    #[validate(max_length(500))]
    summary_dr: Option<String>,
    #[validate(max_length(500))]
    summary_ps: Option<String>,
    #[validate(max_length(10000))]
    body_en: Option<String>,
    #[validate(max_length(10000))]
    body_dr: Option<String>,
    #[validate(max_length(10000))]
    body_ps: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = Partner)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewPartner {
    #[validate(required, max_length(160), unique(Partner::slug))]
    slug: String,
    #[validate(required, max_length(160))]
    name_en: String,
    #[validate(required, max_length(160))]
    name_dr: String,
    #[validate(required, max_length(160))]
    name_ps: String,
    #[validate(required, max_length(500))]
    logo_url: String,
    #[validate(max_length(500))]
    website_url: Option<String>,
    #[validate(max_length(160))]
    focus_en: Option<String>,
    #[validate(max_length(160))]
    focus_dr: Option<String>,
    #[validate(max_length(160))]
    focus_ps: Option<String>,
    #[validate(max_length(500))]
    summary_en: Option<String>,
    #[validate(max_length(500))]
    summary_dr: Option<String>,
    #[validate(max_length(500))]
    summary_ps: Option<String>,
    #[validate(max_length(10000))]
    body_en: Option<String>,
    #[validate(max_length(10000))]
    body_dr: Option<String>,
    #[validate(max_length(10000))]
    body_ps: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let partners = Partner::query()
        .filter(Partner::published.eq(true))
        .order_by(Partner::sort_order.asc())
        .order_by(Partner::id.asc())
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Partners",
        props! { partners, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let partner = Partner::query()
        .filter(Partner::slug.eq(&slug) & Partner::published.eq(true))
        .first_or_fail()
        .await?;

    let related = Partner::query()
        .filter(Partner::published.eq(true) & Partner::id.ne(partner.id))
        .order_by(Partner::sort_order.asc())
        .order_by(Partner::id.asc())
        .limit(4)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "PartnerShow",
        props! { partner, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewPartner>) -> laravel::Result<Redirect> {
    create!(Partner { ..input }).await?;
    Ok(Redirect::to("/dashboard/partners"))
}

pub async fn update(
    mut partner: Partner,
    Valid(input): Valid<PartnerInput>,
) -> laravel::Result<Redirect> {
    update!(partner { ..input }).await?;
    Ok(Redirect::to("/dashboard/partners"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    partner: Partner,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    partner.delete().await?;

    Ok(Redirect::to("/dashboard/partners"))
}
