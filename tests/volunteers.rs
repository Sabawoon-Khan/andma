use app::models::{User, VolunteerApplication, VolunteerStatus};
use app::notifications::{StaffRecipient, VolunteerApplicationReceived};
use laravel::model::create;
use laravel::notification;
use laravel::testing::prelude::*;
use serde_json::json;

#[laravel::test]
async fn visitors_can_browse_the_volunteers_page(app: Application) -> laravel::Result<()> {
    create!(VolunteerApplication::factory().accepted() {
        name: "Accepted Volunteer",
        province: "Kabul",
        province_id: "kabul",
    })
    .await?;

    app.get("/volunteers")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Volunteers")
        .has("province_stats")
        .has("summary")
        .equals("summary.total_volunteers", 1);

    Ok(())
}

#[laravel::test]
async fn volunteer_application_form_stores_the_application_and_notifies_staff(
    app: Application,
) -> laravel::Result<()> {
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
        .post("/volunteers/applications")
        .form([
            ("name", "Community helper"),
            ("phone", "+93 70 111 2233"),
            ("email", "helper@example.com"),
            ("gender", "female"),
            ("province", "Kabul"),
            ("province_id", "kabul"),
            ("district", "District 5"),
            ("interest", "first_aid"),
            ("availability", "weekends"),
            ("languages", "Dari, Pashto"),
            ("experience", "Neighborhood first-aid training."),
            ("motivation", "I want to help families prepare for floods."),
        ])
        .await;
    submission.assert_redirect_to("/volunteers#apply");

    app.assert_database_has(
        "volunteer_applications",
        json!({
            "name": "Community helper",
            "phone": "+93 70 111 2233",
            "email": "helper@example.com",
            "gender": "female",
            "province": "Kabul",
            "province_id": "kabul",
            "district": "District 5",
            "interest": "first_aid",
            "availability": "weekends",
            "languages": "Dari, Pashto",
            "status": "pending",
        }),
    )
    .await;

    app.get("/volunteers")
        .with_cookies_from(&submission)
        .await
        .assert_ok()
        .assert_inertia()
        .flash("volunteerStatus", "sent");

    notifications.assert_sent_to_where::<VolunteerApplicationReceived>(&inbox, |sent| !sent.queued());
    notifications.assert_sent_to_where::<VolunteerApplicationReceived>(&admin_recipient, |sent| {
        !sent.queued()
            && sent
                .mail()
                .is_some_and(|email| email.subject().contains("volunteer application"))
    });

    Ok(())
}

#[laravel::test]
async fn an_admin_sees_volunteer_applications_on_the_dashboard(
    app: Application,
) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "volunteer-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    let application = create!(VolunteerApplication {
        name: "Applicant",
        phone: "+93 70 222 3344",
        email: Some("applicant@example.com"),
        gender: app::models::VolunteerGender::Female,
        province: "Herat",
        province_id: "hirat",
        district: "City center",
        interest: app::models::VolunteerInterest::Logistics,
        availability: app::models::VolunteerAvailability::Flexible,
        languages: "Dari",
        experience: None,
        motivation: "Ready to support relief logistics.",
        status: VolunteerStatus::Pending,
        ip_address: Some("127.0.0.1"),
    })
    .await?;

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Dashboard")
        .has_count("volunteer_applications", 1)
        .equals("volunteer_applications.0.id", application.id)
        .equals("volunteer_applications.0.province", "Herat");

    Ok(())
}
