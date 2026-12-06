use laravel::db::seeder;
use laravel::model::create;

use crate::models::User;

mod blog_posts;
mod directorates;
mod disaster_types;
mod gallery;
mod incidents;
mod job_openings;
mod leadership;
mod opportunities;
mod partners;
mod site_pages;
mod volunteers;
mod warnings;

#[seeder]
pub async fn directorates() -> laravel::Result<()> {
    directorates::seed().await
}

#[seeder]
pub async fn job_openings() -> laravel::Result<()> {
    job_openings::seed().await
}

#[seeder]
pub async fn opportunities() -> laravel::Result<()> {
    opportunities::seed().await
}

#[seeder]
pub async fn blog_posts() -> laravel::Result<()> {
    blog_posts::seed().await
}

#[seeder]
pub async fn site_pages() -> laravel::Result<()> {
    site_pages::seed().await
}

#[seeder]
pub async fn partners() -> laravel::Result<()> {
    partners::seed().await
}

#[seeder]
pub async fn gallery() -> laravel::Result<()> {
    gallery::seed().await
}

#[seeder]
pub async fn disaster_types() -> laravel::Result<()> {
    disaster_types::seed().await
}

#[seeder]
pub async fn leadership() -> laravel::Result<()> {
    leadership::seed().await
}

#[seeder]
pub async fn volunteers() -> laravel::Result<()> {
    volunteers::seed().await
}

#[seeder]
pub async fn warnings() -> laravel::Result<()> {
    warnings::seed().await
}

#[seeder]
pub async fn incidents() -> laravel::Result<()> {
    incidents::seed().await
}

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    create!(User {
        name: "ANDMA Admin",
        email: "admin@andma.gov.af",
        password: "password",
        role: "admin",
    })
    .await?;

    create!(User::factory() {
        name: "Test User",
        email: "test@example.com",
        role: "member",
    })
    .await?;

    directorates::seed().await?;
    job_openings::seed().await?;
    opportunities::seed().await?;
    blog_posts::seed().await?;
    site_pages::seed().await?;
    gallery::seed().await?;
    disaster_types::seed().await?;
    partners::seed().await?;
    leadership::seed().await?;
    volunteers::seed().await?;
    warnings::seed().await?;
    incidents::seed().await?;

    Ok(())
}
