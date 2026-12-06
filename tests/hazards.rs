use app::models::{DisasterPublication, DisasterType, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_published_disaster_types(app: Application) -> laravel::Result<()> {
    let hazard = create!(DisasterType {
        slug: "flood",
        code: "FL",
        title_en: "Flood",
        title_dr: "سیلاب",
        title_ps: "سیلاب",
        summary_en: Some("Move to higher ground early."),
        summary_dr: Some("زود به زمین بلند بروید."),
        summary_ps: Some("ژر لوړ ځای ته لاړ شئ."),
        published: true,
    })
    .await?;

    create!(hazard.publications() {
        slug: "flood-checklist",
        title_en: "Flood checklist",
        title_dr: "فهرست سیلاب",
        title_ps: "د سیلاب چک‌لیست",
        document_url: Some("https://andma.gov.af"),
        published: true,
    })
    .await?;

    create!(DisasterType {
        slug: "draft-hazard",
        code: "OT",
        title_en: "Draft hazard",
        title_dr: "پیش‌نویس",
        title_ps: "مسوده",
        published: false,
    })
    .await?;

    app.get("/hazards")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Hazards")
        .has("hazards")
        .equals("hazards.0.slug", "flood")
        .equals("ui.hazards", "Disaster types")
        .missing("hazards.1");

    app.get("/hazards/flood")
        .await
        .assert_ok()
        .assert_inertia()
        .component("HazardShow")
        .equals("hazard.slug", "flood")
        .equals("hazard.title_en", "Flood")
        .has("hazard.publications")
        .has("related");

    app.get("/hazards/draft-hazard").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn home_includes_published_disaster_types(app: Application) -> laravel::Result<()> {
    create!(DisasterType {
        slug: "earthquake",
        code: "EQ",
        title_en: "Earthquake",
        title_dr: "زلزله",
        title_ps: "زلزله",
        published: true,
    })
    .await?;

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Home")
        .has("disasterTypes")
        .equals("disasterTypes.0.slug", "earthquake")
        .equals("ui.hazards", "Disaster types");

    Ok(())
}

#[laravel::test]
async fn an_admin_can_manage_disaster_types_and_publications(
    app: Application,
) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "hazards-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/disaster-types")
        .acting_as(&admin)
        .form([
            ("slug", "storm"),
            ("code", "ST"),
            ("title_en", "Storm"),
            ("title_dr", "طوفان"),
            ("title_ps", "طوفان"),
            ("summary_en", "Secure loose items."),
            ("sort_order", "4"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/hazards");

    let hazard = DisasterType::first_where(DisasterType::slug.eq("storm"))
        .await?
        .unwrap();

    app.post(&format!("/disaster-types/{}/publications", hazard.id))
        .acting_as(&admin)
        .form([
            ("slug", "storm-note"),
            ("title_en", "Storm note"),
            ("title_dr", "یادداشت طوفان"),
            ("title_ps", "د طوفان یادښت"),
            ("document_url", "https://andma.gov.af/storm"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/hazards");

    app.get("/hazards/storm")
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("hazard.publications", 1)
        .equals("hazard.publications.0.title_en", "Storm note");

    let publication = DisasterPublication::first_where(DisasterPublication::slug.eq("storm-note"))
        .await?
        .unwrap();

    app.put(&format!("/disaster-types/{}", hazard.id))
        .acting_as(&admin)
        .form([
            ("slug", "storm"),
            ("code", "ST"),
            ("title_en", "Updated storm"),
            ("title_dr", "طوفان"),
            ("title_ps", "طوفان"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/hazards");

    app.assert_database_has(
        "disaster_types",
        json!({
            "id": hazard.id,
            "title_en": "Updated storm",
            "published": true,
        }),
    )
    .await;

    app.delete(&format!("/disaster-publications/{}", publication.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/hazards");

    app.delete(&format!("/disaster-types/{}", hazard.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/hazards");

    app.assert_database_missing("disaster_types", json!({ "id": hazard.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn members_cannot_manage_disaster_types(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;

    app.post("/disaster-types")
        .acting_as(&member)
        .form([
            ("slug", "blocked"),
            ("code", "XX"),
            ("title_en", "Blocked"),
            ("title_dr", "Blocked"),
            ("title_ps", "Blocked"),
            ("published", "true"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}
