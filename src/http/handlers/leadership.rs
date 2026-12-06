use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{LeadershipMember, User, UserPolicy};

#[laravel::input(fills = LeadershipMember)]
#[validate(authorize(UserPolicy::administer))]
pub struct LeadershipMemberInput {
    parent_id: Option<u64>,
    #[validate(required, max_length(160), unique(LeadershipMember::slug, ignore = route("leadership_member")))]
    slug: String,
    #[validate(required, max_length(160))]
    name_en: String,
    #[validate(required, max_length(160))]
    name_dr: String,
    #[validate(required, max_length(160))]
    name_ps: String,
    #[validate(required, max_length(200))]
    title_en: String,
    #[validate(required, max_length(200))]
    title_dr: String,
    #[validate(required, max_length(200))]
    title_ps: String,
    #[validate(max_length(500))]
    photo_url: Option<String>,
    #[validate(max_length(5000))]
    bio_en: Option<String>,
    #[validate(max_length(5000))]
    bio_dr: Option<String>,
    #[validate(max_length(5000))]
    bio_ps: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = LeadershipMember)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewLeadershipMember {
    parent_id: Option<u64>,
    #[validate(required, max_length(160), unique(LeadershipMember::slug))]
    slug: String,
    #[validate(required, max_length(160))]
    name_en: String,
    #[validate(required, max_length(160))]
    name_dr: String,
    #[validate(required, max_length(160))]
    name_ps: String,
    #[validate(required, max_length(200))]
    title_en: String,
    #[validate(required, max_length(200))]
    title_dr: String,
    #[validate(required, max_length(200))]
    title_ps: String,
    #[validate(max_length(500))]
    photo_url: Option<String>,
    #[validate(max_length(5000))]
    bio_en: Option<String>,
    #[validate(max_length(5000))]
    bio_dr: Option<String>,
    #[validate(max_length(5000))]
    bio_ps: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default)]
    published: bool,
}

pub async fn store(Valid(input): Valid<NewLeadershipMember>) -> laravel::Result<Redirect> {
    create!(LeadershipMember { ..input }).await?;
    Ok(Redirect::to("/dashboard/leadership"))
}

pub async fn update(
    mut leadership_member: LeadershipMember,
    Valid(input): Valid<LeadershipMemberInput>,
) -> laravel::Result<Redirect> {
    update!(leadership_member { ..input }).await?;
    Ok(Redirect::to("/dashboard/leadership"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    leadership_member: LeadershipMember,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    leadership_member.delete().await?;

    Ok(Redirect::to("/dashboard/leadership"))
}
