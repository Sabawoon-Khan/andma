use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::civil::Date;

use crate::locale::{self, Locale};
use crate::models::{DisasterPublication, DisasterType, User, UserPolicy};

#[laravel::input(fills = DisasterType)]
#[validate(authorize(UserPolicy::administer))]
pub struct DisasterTypeInput {
    #[validate(required, max_length(160), unique(DisasterType::slug, ignore = route("disaster_type")))]
    slug: String,
    #[validate(required, max_length(16), unique(DisasterType::code, ignore = route("disaster_type")))]
    code: String,
    #[validate(required, max_length(200))]
    title_en: String,
    #[validate(required, max_length(200))]
    title_dr: String,
    #[validate(required, max_length(200))]
    title_ps: String,
    #[validate(max_length(1000))]
    summary_en: Option<String>,
    #[validate(max_length(1000))]
    summary_dr: Option<String>,
    #[validate(max_length(1000))]
    summary_ps: Option<String>,
    #[validate(max_length(50000))]
    body_en: Option<String>,
    #[validate(max_length(50000))]
    body_dr: Option<String>,
    #[validate(max_length(50000))]
    body_ps: Option<String>,
    #[validate(max_length(20000))]
    before_en: Option<String>,
    #[validate(max_length(20000))]
    before_dr: Option<String>,
    #[validate(max_length(20000))]
    before_ps: Option<String>,
    #[validate(max_length(20000))]
    during_en: Option<String>,
    #[validate(max_length(20000))]
    during_dr: Option<String>,
    #[validate(max_length(20000))]
    during_ps: Option<String>,
    #[validate(max_length(20000))]
    after_en: Option<String>,
    #[validate(max_length(20000))]
    after_dr: Option<String>,
    #[validate(max_length(20000))]
    after_ps: Option<String>,
    #[validate(max_length(500))]
    cover_image: Option<String>,
    #[validate(max_length(80))]
    icon: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = DisasterType)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewDisasterType {
    #[validate(required, max_length(160), unique(DisasterType::slug))]
    slug: String,
    #[validate(required, max_length(16), unique(DisasterType::code))]
    code: String,
    #[validate(required, max_length(200))]
    title_en: String,
    #[validate(required, max_length(200))]
    title_dr: String,
    #[validate(required, max_length(200))]
    title_ps: String,
    #[validate(max_length(1000))]
    summary_en: Option<String>,
    #[validate(max_length(1000))]
    summary_dr: Option<String>,
    #[validate(max_length(1000))]
    summary_ps: Option<String>,
    #[validate(max_length(50000))]
    body_en: Option<String>,
    #[validate(max_length(50000))]
    body_dr: Option<String>,
    #[validate(max_length(50000))]
    body_ps: Option<String>,
    #[validate(max_length(20000))]
    before_en: Option<String>,
    #[validate(max_length(20000))]
    before_dr: Option<String>,
    #[validate(max_length(20000))]
    before_ps: Option<String>,
    #[validate(max_length(20000))]
    during_en: Option<String>,
    #[validate(max_length(20000))]
    during_dr: Option<String>,
    #[validate(max_length(20000))]
    during_ps: Option<String>,
    #[validate(max_length(20000))]
    after_en: Option<String>,
    #[validate(max_length(20000))]
    after_dr: Option<String>,
    #[validate(max_length(20000))]
    after_ps: Option<String>,
    #[validate(max_length(500))]
    cover_image: Option<String>,
    #[validate(max_length(80))]
    icon: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = DisasterPublication)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewDisasterPublication {
    #[validate(required, max_length(160), unique(DisasterPublication::slug))]
    slug: String,
    #[validate(required, max_length(200))]
    title_en: String,
    #[validate(required, max_length(200))]
    title_dr: String,
    #[validate(required, max_length(200))]
    title_ps: String,
    #[validate(max_length(1000))]
    summary_en: Option<String>,
    #[validate(max_length(1000))]
    summary_dr: Option<String>,
    #[validate(max_length(1000))]
    summary_ps: Option<String>,
    #[validate(max_length(500))]
    document_url: Option<String>,
    published_on: Option<Date>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default = "default_published")]
    published: bool,
}

fn default_published() -> bool {
    true
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let hazards = DisasterType::query()
        .filter(DisasterType::is_published())
        .order_by(DisasterType::sort_order.asc())
        .order_by(DisasterType::id.asc())
        .with_count(DisasterType::publications.query(|publications| {
            publications.filter(DisasterPublication::is_published())
        }))
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Hazards",
        props! { hazards, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let hazard = DisasterType::query()
        .filter(DisasterType::slug.eq(&slug) & DisasterType::is_published())
        .with(
            DisasterType::publications.query(|publications| {
                publications
                    .filter(DisasterPublication::is_published())
                    .order_by(DisasterPublication::sort_order.asc())
                    .order_by(DisasterPublication::id.asc())
            }),
        )
        .first_or_fail()
        .await?;

    let related = DisasterType::query()
        .filter(DisasterType::is_published() & DisasterType::id.ne(hazard.id))
        .order_by(DisasterType::sort_order.asc())
        .order_by(DisasterType::id.asc())
        .limit(6)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "HazardShow",
        props! { hazard, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewDisasterType>) -> laravel::Result<Redirect> {
    create!(DisasterType { ..input }).await?;
    Ok(Redirect::to("/dashboard/hazards"))
}

pub async fn update(
    mut disaster_type: DisasterType,
    Valid(input): Valid<DisasterTypeInput>,
) -> laravel::Result<Redirect> {
    update!(disaster_type { ..input }).await?;
    Ok(Redirect::to("/dashboard/hazards"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    disaster_type: DisasterType,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    disaster_type.delete().await?;

    Ok(Redirect::to("/dashboard/hazards"))
}

pub async fn store_publication(
    disaster_type: DisasterType,
    Valid(input): Valid<NewDisasterPublication>,
) -> laravel::Result<Redirect> {
    create!(disaster_type.publications() { ..input }).await?;
    Ok(Redirect::to("/dashboard/hazards"))
}

pub async fn destroy_publication(
    user: laravel::auth::Authenticated<User>,
    disaster_publication: DisasterPublication,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    disaster_publication.delete().await?;

    Ok(Redirect::to("/dashboard/hazards"))
}
