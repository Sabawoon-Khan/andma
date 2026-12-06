use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Announcement, User, UserPolicy};

#[laravel::input(fills = Announcement)]
#[validate(authorize(UserPolicy::administer))]
pub struct AnnouncementInput {
    #[validate(required, max_length(160))]
    title: String,
    #[validate(required, max_length(10000))]
    body: String,
    #[validate(required, one_of("all", "admin", "staff", "member"))]
    audience: String,
}

pub async fn store(Valid(input): Valid<AnnouncementInput>) -> laravel::Result<Redirect> {
    create!(Announcement { ..input }).await?;
    Ok(Redirect::to("/dashboard/news"))
}

pub async fn update(
    mut announcement: Announcement,
    Valid(input): Valid<AnnouncementInput>,
) -> laravel::Result<Redirect> {
    update!(announcement { ..input }).await?;
    Ok(Redirect::to("/dashboard/news"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    announcement: Announcement,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    announcement.delete().await?;

    Ok(Redirect::to("/dashboard/news"))
}
