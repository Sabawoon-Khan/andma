use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::civil::Date;

use crate::locale::{self, Locale};
use crate::models::{Opportunity, OpportunityKind, User, UserPolicy};

#[laravel::input(fills = Opportunity)]
#[validate(authorize(UserPolicy::administer))]
pub struct OpportunityInput {
    #[validate(required, max_length(160), unique(Opportunity::slug, ignore = route("opportunity")))]
    slug: String,
    #[validate(required)]
    kind: OpportunityKind,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(160))]
    department: Option<String>,
    #[validate(max_length(160))]
    location: Option<String>,
    #[validate(max_length(80))]
    reference_code: Option<String>,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(required, max_length(20000))]
    body: String,
    #[validate(email, max_length(255))]
    contact_email: Option<String>,
    #[validate(url, max_length(500))]
    document_url: Option<String>,
    closes_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = Opportunity)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewOpportunity {
    #[validate(required, max_length(160), unique(Opportunity::slug))]
    slug: String,
    #[validate(required)]
    kind: OpportunityKind,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(160))]
    department: Option<String>,
    #[validate(max_length(160))]
    location: Option<String>,
    #[validate(max_length(80))]
    reference_code: Option<String>,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(required, max_length(20000))]
    body: String,
    #[validate(email, max_length(255))]
    contact_email: Option<String>,
    #[validate(url, max_length(500))]
    document_url: Option<String>,
    closes_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let opportunities = Opportunity::query()
        .filter(Opportunity::is_published())
        .order_by(Opportunity::id.desc())
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Opportunities",
        props! { opportunities, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let opportunity = Opportunity::query()
        .filter(Opportunity::slug.eq(&slug) & Opportunity::is_published())
        .first_or_fail()
        .await?;

    let related = Opportunity::query()
        .filter(
            Opportunity::is_published()
                & Opportunity::kind.eq(opportunity.kind)
                & Opportunity::id.ne(opportunity.id),
        )
        .order_by(Opportunity::id.desc())
        .limit(4)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "OpportunityShow",
        props! { opportunity, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewOpportunity>) -> laravel::Result<Redirect> {
    create!(Opportunity { ..input }).await?;
    Ok(Redirect::to("/dashboard/opportunities"))
}

pub async fn update(
    mut opportunity: Opportunity,
    Valid(input): Valid<OpportunityInput>,
) -> laravel::Result<Redirect> {
    update!(opportunity { ..input }).await?;
    Ok(Redirect::to("/dashboard/opportunities"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    opportunity: Opportunity,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    opportunity.delete().await?;

    Ok(Redirect::to("/dashboard/opportunities"))
}
