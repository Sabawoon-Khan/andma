use app::models::{
    User, Warning, WarningSeverity, WarningStatus, WarningType,
};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_public_warnings(app: Application) -> laravel::Result<()> {
    create!(Warning {
        slug: "kabul-flood-watch",
        title: "Kabul river flood watch",
        warning_type: WarningType::Flood,
        severity: WarningSeverity::Watch,
        status: WarningStatus::Active,
        details: "Move belongings above expected water levels.",
        location: "Kabul",
        latitude: 34.5553,
        longitude: 69.2075,
    })
    .await?;

    create!(Warning {
        slug: "draft-storm",
        title: "Draft storm notice",
        warning_type: WarningType::Storm,
        severity: WarningSeverity::Advisory,
        status: WarningStatus::Draft,
        details: "Not ready for the public.",
        location: "Herat",
        latitude: 34.3482,
        longitude: 62.1997,
    })
    .await?;

    app.get("/warnings")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Warnings")
        .has("warnings")
        .equals("warnings.0.slug", "kabul-flood-watch")
        .equals("warnings.0.warning_type", "flood")
        .equals("warnings.0.severity", "watch")
        .equals("ui.home", "Home")
        .missing("warnings.1");

    app.get("/warnings/kabul-flood-watch")
        .await
        .assert_ok()
        .assert_inertia()
        .component("WarningShow")
        .equals("warning.slug", "kabul-flood-watch")
        .equals("warning.location", "Kabul");

    app.get("/warnings/draft-storm").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_warnings(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "warnings-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/warning-listings")
        .acting_as(&admin)
        .form([
            ("slug", "nangarhar-heat"),
            ("title", "Nangarhar extreme heat advisory"),
            ("warning_type", "drought"),
            ("severity", "advisory"),
            ("status", "active"),
            ("details", "Limit outdoor work during peak afternoon heat."),
            ("location", "Jalalabad"),
            ("latitude", "34.426"),
            ("longitude", "70.451"),
            ("starts_on", "2026-07-01"),
            ("ends_on", "2026-07-05"),
        ])
        .await
        .assert_redirect_to("/dashboard/warnings");

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("warnings", 1)
        .equals("warnings.0.title", "Nangarhar extreme heat advisory");

    let warning = Warning::first_where(Warning::slug.eq("nangarhar-heat"))
        .await?
        .unwrap();

    app.put(&format!("/warning-listings/{}", warning.id))
        .acting_as(&admin)
        .form([
            ("slug", "nangarhar-heat"),
            ("title", "Updated Nangarhar heat advisory"),
            ("warning_type", "drought"),
            ("severity", "warning"),
            ("status", "active"),
            ("details", "Updated guidance for outdoor workers."),
            ("location", "Jalalabad"),
            ("latitude", "34.426"),
            ("longitude", "70.451"),
            ("starts_on", "2026-07-01"),
            ("ends_on", "2026-07-06"),
        ])
        .await
        .assert_redirect_to("/dashboard/warnings");

    app.assert_database_has(
        "warnings",
        json!({
            "id": warning.id,
            "title": "Updated Nangarhar heat advisory",
            "severity": "warning",
            "status": "active",
        }),
    )
    .await;

    app.get("/warnings/nangarhar-heat")
        .await
        .assert_ok()
        .assert_inertia()
        .equals("warning.title", "Updated Nangarhar heat advisory")
        .equals("warning.severity", "warning");

    app.delete(&format!("/warning-listings/{}", warning.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/warnings");

    app.assert_database_missing("warnings", json!({ "id": warning.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn members_cannot_manage_warnings(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;

    app.post("/warning-listings")
        .acting_as(&member)
        .form([
            ("slug", "blocked-warning"),
            ("title", "Blocked warning"),
            ("warning_type", "flood"),
            ("severity", "warning"),
            ("status", "active"),
            ("details", "Should not be created."),
            ("location", "Kabul"),
            ("latitude", "34.5"),
            ("longitude", "69.2"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}
