use app::models::{Directorate, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_directorates(
    app: Application,
) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "directorates-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/directorate-listings")
        .acting_as(&admin)
        .form([
            ("kind", "central"),
            ("slug", "planning"),
            ("name_en", "Planning Directorate"),
            ("name_dr", "ریاست پلان"),
            ("name_ps", "د پلانونو ریاست"),
            ("summary_en", "Coordinates planning."),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/directorates");

    let directorate = Directorate::first_where(Directorate::slug.eq("planning"))
        .await?
        .unwrap();

    app.put(&format!("/directorate-listings/{}", directorate.id))
        .acting_as(&admin)
        .form([
            ("kind", "central"),
            ("slug", "planning"),
            ("name_en", "Updated Planning Directorate"),
            ("name_dr", "ریاست پلان"),
            ("name_ps", "د پلانونو ریاست"),
            ("summary_en", "Updated summary."),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/directorates");

    app.assert_database_has(
        "directorates",
        json!({
            "id": directorate.id,
            "name_en": "Updated Planning Directorate",
            "published": true,
        }),
    )
    .await;

    app.delete(&format!("/directorate-listings/{}", directorate.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/directorates");

    app.assert_database_missing("directorates", json!({ "id": directorate.id }))
        .await;

    Ok(())
}
