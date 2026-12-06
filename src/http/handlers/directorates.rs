use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::locale::{self, Locale};
use crate::models::{Directorate, DirectorateKind, User, UserPolicy};

#[laravel::input(fills = Directorate)]
#[validate(authorize(UserPolicy::administer))]
pub struct DirectorateInput {
    #[validate(required)]
    kind: DirectorateKind,
    #[validate(required, max_length(160), unique(Directorate::slug, ignore = route("directorate")))]
    slug: String,
    #[validate(required, max_length(160))]
    name_en: String,
    #[validate(required, max_length(160))]
    name_dr: String,
    #[validate(required, max_length(160))]
    name_ps: String,
    #[validate(max_length(500))]
    summary_en: Option<String>,
    #[validate(max_length(500))]
    summary_dr: Option<String>,
    #[validate(max_length(500))]
    summary_ps: Option<String>,
    #[validate(max_length(20000))]
    body_en: Option<String>,
    #[validate(max_length(20000))]
    body_dr: Option<String>,
    #[validate(max_length(20000))]
    body_ps: Option<String>,
    #[validate(max_length(80))]
    phone: Option<String>,
    #[validate(email, max_length(255))]
    email: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = Directorate)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewDirectorate {
    #[validate(required)]
    kind: DirectorateKind,
    #[validate(required, max_length(160), unique(Directorate::slug))]
    slug: String,
    #[validate(required, max_length(160))]
    name_en: String,
    #[validate(required, max_length(160))]
    name_dr: String,
    #[validate(required, max_length(160))]
    name_ps: String,
    #[validate(max_length(500))]
    summary_en: Option<String>,
    #[validate(max_length(500))]
    summary_dr: Option<String>,
    #[validate(max_length(500))]
    summary_ps: Option<String>,
    #[validate(max_length(20000))]
    body_en: Option<String>,
    #[validate(max_length(20000))]
    body_dr: Option<String>,
    #[validate(max_length(20000))]
    body_ps: Option<String>,
    #[validate(max_length(80))]
    phone: Option<String>,
    #[validate(email, max_length(255))]
    email: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let directorate = Directorate::query()
        .filter(Directorate::slug.eq(&slug) & Directorate::published.eq(true))
        .first_or_fail()
        .await?;

    let related = Directorate::query()
        .filter(
            Directorate::published.eq(true)
                & Directorate::kind.eq(directorate.kind)
                & Directorate::id.ne(directorate.id),
        )
        .order_by(Directorate::sort_order.asc())
        .order_by(Directorate::id.asc())
        .limit(6)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "DirectorateShow",
        props! { directorate, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewDirectorate>) -> laravel::Result<Redirect> {
    create!(Directorate { ..input }).await?;
    Ok(Redirect::to("/dashboard/directorates"))
}

pub async fn update(
    mut directorate: Directorate,
    Valid(input): Valid<DirectorateInput>,
) -> laravel::Result<Redirect> {
    update!(directorate { ..input }).await?;
    Ok(Redirect::to("/dashboard/directorates"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    directorate: Directorate,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    directorate.delete().await?;

    Ok(Redirect::to("/dashboard/directorates"))
}
