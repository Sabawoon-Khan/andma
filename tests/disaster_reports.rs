use app::models::User;
use app::notifications::{DisasterReportReceived, StaffRecipient};
use laravel::model::create;
use laravel::notification;
use laravel::testing::prelude::*;
use serde_json::json;

#[laravel::test]
async fn disaster_report_form_stores_the_report_and_notifies_staff(app: Application) -> laravel::Result<()> {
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
        .post("/contacts/disaster-reports")
        .form([
            ("name", "Field observer"),
            ("phone", "+93 70 000 0000"),
            ("email", "observer@example.com"),
            ("province", "Kabul"),
            ("location", "District 10"),
            ("hazard", "Flood"),
            ("details", "River water has reached nearby homes."),
        ])
        .await;
    submission.assert_redirect_to("/contacts");

    app.assert_database_has(
        "disaster_reports",
        json!({
            "name": "Field observer",
            "phone": "+93 70 000 0000",
            "email": "observer@example.com",
            "province": "Kabul",
            "location": "District 10",
            "hazard": "Flood",
            "details": "River water has reached nearby homes.",
        }),
    )
    .await;

    app.get("/contacts")
        .with_cookies_from(&submission)
        .await
        .assert_ok()
        .assert_inertia()
        .flash("disasterStatus", "sent");

    notifications.assert_sent_to_where::<DisasterReportReceived>(&inbox, |sent| !sent.queued());
    notifications.assert_sent_to_where::<DisasterReportReceived>(&admin_recipient, |sent| {
        !sent.queued()
            && sent
                .mail()
                .is_some_and(|email| email.subject().contains("disaster report"))
    });

    Ok(())
}
