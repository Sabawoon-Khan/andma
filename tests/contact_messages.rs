use app::models::User;
use app::notifications::{ContactMessageReceived, StaffRecipient};
use laravel::model::create;
use laravel::notification;
use laravel::testing::prelude::*;
use serde_json::json;

#[laravel::test]
async fn contact_form_stores_the_message_and_notifies_staff(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "ANDMA Admin",
        email: "admin@andma.gov.af",
        role: "admin",
        password: "password",
    })
    .await?;

    let notifications = notification::fake();
    let inbox = StaffRecipient::inbox();
    let admin_recipient = StaffRecipient::from_user(&admin);

    let submission = app
        .post("/contacts/messages")
        .form([
            ("name", "Portal visitor"),
            ("email", "visitor@example.com"),
            ("message", "Could you share more about the preparedness resources?"),
        ])
        .await;
    submission.assert_redirect_to("/contacts");

    app.assert_database_has(
        "contact_messages",
        json!({
            "name": "Portal visitor",
            "email": "visitor@example.com",
            "message": "Could you share more about the preparedness resources?",
        }),
    )
    .await;

    app.get("/contacts")
        .with_cookies_from(&submission)
        .await
        .assert_ok()
        .assert_inertia()
        .flash("contactStatus", "sent");

    notifications.assert_sent_to_where::<ContactMessageReceived>(&inbox, |sent| !sent.queued());
    notifications.assert_sent_to_where::<ContactMessageReceived>(&admin_recipient, |sent| {
        !sent.queued()
            && sent
                .mail()
                .is_some_and(|email| email.subject().contains("contact message"))
    });

    Ok(())
}
