use app::models::{Announcement, ContactMessage, DisasterReport, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn a_member_sees_only_news_for_their_role_and_everyone(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;
    let everyone = create!(Announcement {
        title: "General update",
        body: "Visible to everyone",
        audience: "all",
    })
    .await?;
    let members = create!(Announcement {
        title: "Member update",
        body: "Visible to members",
        audience: "member",
    })
    .await?;
    create!(Announcement {
        title: "Staff update",
        body: "Staff information",
        audience: "staff",
    })
    .await?;

    app.get("/dashboard").await.assert_redirect_to("/login");
    app.get("/dashboard")
        .acting_as(&member)
        .await
        .assert_redirect_to("/dashboard/news");
    app.get("/dashboard/news")
        .acting_as(&member)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Dashboard")
        .equals("can_manage", false)
        .equals("section", "news")
        .equals("accounts", json!([]))
        .equals("announcements", json!([members, everyone]));

    app.post("/announcement-listings")
        .acting_as(&member)
        .form([("title", "An announcement"), ("body", "A message"), ("audience", "all")])
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn an_admin_can_create_an_account_and_change_its_role(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;
    let email = "staff@example.com";

    app.post("/accounts")
        .acting_as(&admin)
        .form([
            ("name", "New user"),
            ("email", email),
            ("password", "example-password"),
            ("role", "member"),
        ])
        .await
        .assert_redirect_to("/dashboard/accounts");

    let account = User::first_where(User::email.eq(email)).await?.unwrap();
    let role_url = format!("/accounts/{}/role", account.id);

    app.put(&role_url)
        .acting_as(&account)
        .form([("role", "staff")])
        .await
        .assert_forbidden();

    app.put(&role_url)
        .acting_as(&admin)
        .form([("role", "staff")])
        .await
        .assert_redirect_to("/dashboard/accounts");

    let login = app
        .post("/login")
        .form([("email", email), ("password", "example-password")])
        .await;
    login.assert_redirect_to("/dashboard");
    app.get("/dashboard/overview")
        .with_cookies_from(&login)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("user.role", "staff");

    Ok(())
}

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_news(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "publisher@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/announcement-listings")
        .acting_as(&admin)
        .form([
            ("title", "Road update"),
            ("body", "A new update"),
            ("audience", "staff"),
        ])
        .await
        .assert_redirect_to("/dashboard/news");

    let announcement = Announcement::first_where(Announcement::title.eq("Road update"))
        .await?
        .unwrap();
    let url = format!("/announcement-listings/{}", announcement.id);

    app.put(&url)
        .acting_as(&admin)
        .form([
            ("title", "Revised update"),
            ("body", "A new message"),
            ("audience", "all"),
        ])
        .await
        .assert_redirect_to("/dashboard/news");

    app.assert_database_has(
        "announcements",
        json!({
            "id": announcement.id,
            "title": "Revised update",
            "audience": "all",
        }),
    )
    .await;

    app.delete(&url)
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/news");
    app.assert_database_missing("announcements", json!({"id": announcement.id}))
        .await;

    Ok(())
}

#[laravel::test]
async fn an_admin_sees_public_inbox_submissions_on_the_dashboard(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "inbox-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    let message = create!(ContactMessage {
        name: "Visitor",
        email: "visitor@example.com",
        message: "Need preparedness guidance",
        ip_address: Some("127.0.0.1"),
    })
    .await?;

    let report = create!(DisasterReport {
        name: "Observer",
        phone: "+93 70 000 0000",
        email: Some("observer@example.com"),
        province: "Kabul",
        location: "District 10",
        hazard: "Flood",
        details: "Water reached nearby homes",
        ip_address: Some("127.0.0.1"),
    })
    .await?;

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Dashboard")
        .equals("can_manage", true)
        .has_count("contact_messages", 1)
        .has_count("disaster_reports", 1)
        .equals("contact_messages.0.id", message.id)
        .equals("contact_messages.0.email", "visitor@example.com")
        .equals("disaster_reports.0.id", report.id)
        .equals("disaster_reports.0.hazard", "Flood");

    Ok(())
}
