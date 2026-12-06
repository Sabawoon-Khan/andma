use laravel::inertia;
use laravel::model::create;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::validation::ValidRequest;

use crate::models::ContactMessage;
use crate::notifications;

#[laravel::input(fills = ContactMessage)]
#[validate(anyone)]
pub struct StoreContactMessage {
    #[validate(required, max_length(120))]
    name: String,
    #[validate(required, email, max_length(254))]
    email: String,
    #[validate(required, max_length(4000))]
    message: String,
}

pub async fn store(input: ValidRequest<StoreContactMessage>) -> laravel::Result<Redirect> {
    let (form, request) = input.into_parts();
    let contact_url = "/contacts";
    let key = format!("contact-message:{}", request.ip());

    if rate_limit::attempt(&key, Limit::per_minute(5)).await?.is_err() {
        inertia::flash("contactStatus", "limited")?;
        return Ok(Redirect::to(contact_url));
    }

    let message = create!(ContactMessage {
        ip_address: Some(request.ip().to_string()),
        ..form
    })
    .await?;

    // Keep the visitor success path even if mail delivery fails — the record is stored.
    if let Err(error) = notifications::notify_staff_of_contact_message(message).await {
        laravel::report(error);
    }

    inertia::flash("contactStatus", "sent")?;
    Ok(Redirect::to(contact_url))
}
