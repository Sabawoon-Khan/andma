use app::models::{Partner, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_partners(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "partners-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/partner-listings")
        .acting_as(&admin)
        .form([
            ("slug", "relief-network"),
            ("name_en", "Relief Network"),
            ("name_dr", "شبکه امداد"),
            ("name_ps", "د مرستې شبکه"),
            ("logo_url", "/images/partners/relief-network.svg"),
            ("focus_en", "Emergency coordination"),
            ("summary_en", "Coordinates emergency relief."),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/partners");

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .has("partners")
        .equals("partners.0.slug", "relief-network");

    let partner = Partner::first_where(Partner::slug.eq("relief-network"))
        .await?
        .unwrap();

    app.put(&format!("/partner-listings/{}", partner.id))
        .acting_as(&admin)
        .form([
            ("slug", "relief-network"),
            ("name_en", "Updated Relief Network"),
            ("name_dr", "شبکه امداد"),
            ("name_ps", "د مرستې شبکه"),
            ("logo_url", "/images/partners/relief-network.svg"),
            ("focus_en", "Emergency coordination"),
            ("summary_en", "Updated summary."),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/partners");

    app.assert_database_has(
        "partners",
        json!({
            "id": partner.id,
            "name_en": "Updated Relief Network",
            "published": true,
        }),
    )
    .await;

    app.delete(&format!("/partner-listings/{}", partner.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/partners");

    app.assert_database_missing("partners", json!({ "id": partner.id }))
        .await;

    Ok(())
}
