use laravel::inertia;
use laravel::model::create;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::validation::{ValidRequest, invalid};

use crate::models::{
    VolunteerApplication, VolunteerAvailability, VolunteerGender, VolunteerInterest,
    VolunteerStatus,
};
use crate::notifications;
use crate::volunteer_provinces;

#[laravel::input(fills = VolunteerApplication)]
#[validate(anyone)]
pub struct StoreVolunteerApplication {
    #[validate(required, max_length(120))]
    name: String,
    #[validate(required, max_length(40))]
    phone: String,
    #[validate(email, max_length(254))]
    email: Option<String>,
    #[validate(required)]
    gender: VolunteerGender,
    #[validate(required, max_length(80))]
    province: String,
    #[validate(required, max_length(40))]
    province_id: String,
    #[validate(required, max_length(120))]
    district: String,
    #[validate(required)]
    interest: VolunteerInterest,
    #[validate(required)]
    availability: VolunteerAvailability,
    #[validate(required, max_length(160))]
    languages: String,
    #[validate(max_length(2000))]
    experience: Option<String>,
    #[validate(required, max_length(4000))]
    motivation: String,
}

pub async fn store(input: ValidRequest<StoreVolunteerApplication>) -> laravel::Result<Redirect> {
    let (form, request) = input.into_parts();
    let volunteers_url = "/volunteers";
    let key = format!("volunteer-application:{}", request.ip());

    if rate_limit::attempt(&key, Limit::per_minute(5)).await?.is_err() {
        inertia::flash("volunteerStatus", "limited")?;
        return Ok(Redirect::to(volunteers_url));
    }

    let Some(province) = volunteer_provinces::find(&form.province_id) else {
        invalid!(province_id => "Select a valid province.");
    };

    let application = create!(VolunteerApplication {
        province: province.en.to_string(),
        province_id: province.id.to_string(),
        ip_address: Some(request.ip().to_string()),
        status: VolunteerStatus::Pending,
        ..form
    })
    .await?;

    if let Err(error) = notifications::notify_staff_of_volunteer_application(application).await {
        laravel::report(error);
    }

    inertia::flash("volunteerStatus", "sent")?;
    Ok(Redirect::to(format!("{volunteers_url}#apply")))
}
