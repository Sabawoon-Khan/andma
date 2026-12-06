use laravel::inertia;
use laravel::model::create;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::validation::ValidRequest;

use crate::models::DisasterReport;
use crate::notifications;

#[laravel::input(fills = DisasterReport)]
#[validate(anyone)]
pub struct StoreDisasterReport {
    #[validate(required, max_length(120))]
    name: String,
    #[validate(required, max_length(40))]
    phone: String,
    #[validate(email, max_length(254))]
    email: Option<String>,
    #[validate(required, max_length(80))]
    province: String,
    #[validate(required, max_length(120))]
    location: String,
    #[validate(required, max_length(80))]
    hazard: String,
    #[validate(required, max_length(4000))]
    details: String,
}

pub async fn store(input: ValidRequest<StoreDisasterReport>) -> laravel::Result<Redirect> {
    let (form, request) = input.into_parts();
    let contact_url = "/contacts";
    let key = format!("disaster-report:{}", request.ip());

    if rate_limit::attempt(&key, Limit::per_minute(5)).await?.is_err() {
        inertia::flash("disasterStatus", "limited")?;
        return Ok(Redirect::to(contact_url));
    }

    let report = create!(DisasterReport {
        ip_address: Some(request.ip().to_string()),
        ..form
    })
    .await?;

    if let Err(error) = notifications::notify_staff_of_disaster_report(report).await {
        laravel::report(error);
    }

    inertia::flash("disasterStatus", "sent")?;
    Ok(Redirect::to(contact_url))
}
