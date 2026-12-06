use laravel::hash::Password;
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{User, UserPolicy};

#[laravel::input(fills = User)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewAccount {
    #[validate(required, max_length(120))]
    name: String,
    #[validate(required, email, max_length(255), unique(User::email))]
    email: String,
    #[validate(required, min_length(12))]
    password: Password,
    #[validate(required, one_of("staff", "member"))]
    role: String,
}

#[laravel::input(fills = User)]
#[validate(authorize(UserPolicy::assign_role, route("user")))]
pub struct AccountRole {
    #[validate(required, one_of("staff", "member"))]
    role: String,
}

pub async fn store(Valid(input): Valid<NewAccount>) -> laravel::Result<Redirect> {
    create!(User { ..input }).await?;
    Ok(Redirect::to("/dashboard/accounts"))
}

pub async fn update(mut account: User, Valid(input): Valid<AccountRole>) -> laravel::Result<Redirect> {
    update!(account { ..input }).await?;
    Ok(Redirect::to("/dashboard/accounts"))
}
