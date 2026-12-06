use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::civil::Date;

use crate::models::{EmploymentType, JobOpening, User, UserPolicy};

#[laravel::input(fills = JobOpening)]
#[validate(authorize(UserPolicy::administer))]
pub struct JobOpeningInput {
    #[validate(required, max_length(160), unique(JobOpening::slug, ignore = route("job_opening")))]
    slug: String,
    #[validate(required, max_length(160))]
    title: String,
    #[validate(required, max_length(120))]
    department: String,
    #[validate(required, max_length(120))]
    location: String,
    #[validate(required)]
    employment_type: EmploymentType,
    #[validate(required, max_length(20000))]
    description: String,
    #[validate(max_length(20000))]
    requirements: Option<String>,
    #[validate(email, max_length(255))]
    application_email: Option<String>,
    #[validate(url, max_length(500))]
    application_url: Option<String>,
    closes_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = JobOpening)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewJobOpening {
    #[validate(required, max_length(160), unique(JobOpening::slug))]
    slug: String,
    #[validate(required, max_length(160))]
    title: String,
    #[validate(required, max_length(120))]
    department: String,
    #[validate(required, max_length(120))]
    location: String,
    #[validate(required)]
    employment_type: EmploymentType,
    #[validate(required, max_length(20000))]
    description: String,
    #[validate(max_length(20000))]
    requirements: Option<String>,
    #[validate(email, max_length(255))]
    application_email: Option<String>,
    #[validate(url, max_length(500))]
    application_url: Option<String>,
    closes_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

pub async fn store(Valid(input): Valid<NewJobOpening>) -> laravel::Result<Redirect> {
    create!(JobOpening { ..input }).await?;
    Ok(Redirect::to("/dashboard/careers"))
}

pub async fn update(
    mut job_opening: JobOpening,
    Valid(input): Valid<JobOpeningInput>,
) -> laravel::Result<Redirect> {
    update!(job_opening { ..input }).await?;
    Ok(Redirect::to("/dashboard/careers"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    job_opening: JobOpening,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    job_opening.delete().await?;

    Ok(Redirect::to("/dashboard/careers"))
}
