use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::civil::Date;

use crate::locale::{self, Locale};
use crate::models::{
    User, UserPolicy, Warning, WarningSeverity, WarningStatus, WarningType,
};

#[laravel::input(fills = Warning)]
#[validate(authorize(UserPolicy::administer))]
pub struct WarningInput {
    #[validate(required, max_length(160), unique(Warning::slug, ignore = route("warning")))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(required)]
    warning_type: WarningType,
    #[validate(required)]
    severity: WarningSeverity,
    #[validate(required)]
    status: WarningStatus,
    starts_on: Option<Date>,
    ends_on: Option<Date>,
    #[validate(required, max_length(50000))]
    details: String,
    #[validate(required, max_length(200))]
    location: String,
    #[validate(required, min_value(-90.0), max_value(90.0))]
    latitude: f64,
    #[validate(required, min_value(-180.0), max_value(180.0))]
    longitude: f64,
}

#[laravel::input(fills = Warning)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewWarning {
    #[validate(required, max_length(160), unique(Warning::slug))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(required)]
    warning_type: WarningType,
    #[validate(required)]
    severity: WarningSeverity,
    #[validate(required)]
    status: WarningStatus,
    starts_on: Option<Date>,
    ends_on: Option<Date>,
    #[validate(required, max_length(50000))]
    details: String,
    #[validate(required, max_length(200))]
    location: String,
    #[validate(required, min_value(-90.0), max_value(90.0))]
    latitude: f64,
    #[validate(required, min_value(-180.0), max_value(180.0))]
    longitude: f64,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let warnings = Warning::query()
        .filter(Warning::is_public())
        .order_by(Warning::starts_on.desc())
        .order_by(Warning::id.desc())
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Warnings",
        props! { warnings, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let warning = Warning::query()
        .filter(Warning::slug.eq(&slug) & Warning::is_public())
        .first_or_fail()
        .await?;

    let related = Warning::query()
        .filter(Warning::is_public() & Warning::id.ne(warning.id))
        .order_by(Warning::starts_on.desc())
        .order_by(Warning::id.desc())
        .limit(4)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "WarningShow",
        props! { warning, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewWarning>) -> laravel::Result<Redirect> {
    create!(Warning { ..input }).await?;
    Ok(Redirect::to("/dashboard/warnings"))
}

pub async fn update(
    mut warning: Warning,
    Valid(input): Valid<WarningInput>,
) -> laravel::Result<Redirect> {
    update!(warning { ..input }).await?;
    Ok(Redirect::to("/dashboard/warnings"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    warning: Warning,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    warning.delete().await?;

    Ok(Redirect::to("/dashboard/warnings"))
}
