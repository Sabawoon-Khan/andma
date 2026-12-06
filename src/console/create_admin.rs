use laravel::console::{Console, command};
use laravel::model::create;

use crate::models::User;

/// Create an administrator account.
#[command("admin:create")]
async fn create_admin(console: &mut Console) -> laravel::Result<()> {
    let name = console.ask("Name").required(true).await?;
    let email = console.ask("Email address").required(true).await?;
    let password = console
        .password("Password (at least 12 characters)")
        .required(true)
        .validate(|value| {
            if value.chars().count() < 12 || value.len() > 72 {
                return Err("Use at least 12 characters and at most 72 bytes.");
            }
            Ok(())
        })
        .await?;

    create!(User {
        name: name.trim(),
        email: email.trim(),
        password: &password,
        role: "admin",
    })
    .await?;

    console.success("Administrator created.");
    Ok(())
}
