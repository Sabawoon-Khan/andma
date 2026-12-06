use app::models::{SitePage, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_published_site_pages(app: Application) -> laravel::Result<()> {
    create!(SitePage {
        slug: "mandate",
        title: "Mandate",
        summary: Some("National coordination for disaster management."),
        body: "ANDMA leads preparedness, response, and recovery.",
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(SitePage {
        slug: "draft-internal-guidance",
        title: "Draft internal guidance",
        body: "Not ready for the public.",
        sort_order: 99,
        published: false,
    })
    .await?;

    app.get("/pages")
        .await
        .assert_ok()
        .assert_inertia()
        .component("SitePages")
        .has("pages")
        .equals("pages.0.slug", "mandate")
        .equals("ui.pages", "Pages")
        .missing("pages.1");

    app.get("/pages/mandate")
        .await
        .assert_ok()
        .assert_inertia()
        .component("SitePageShow")
        .equals("page.slug", "mandate")
        .equals("page.title", "Mandate");

    app.get("/pages/draft-internal-guidance")
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_site_pages(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "pages-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/site-pages")
        .acting_as(&admin)
        .form([
            ("slug", "how-to-report"),
            ("title", "How to report a disaster"),
            ("summary", "Use official channels."),
            ("body", "Include province, location, and hazard type."),
            ("sort_order", "2"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/pages");

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("site_pages", 1)
        .equals("site_pages.0.title", "How to report a disaster");

    let page = SitePage::first_where(SitePage::slug.eq("how-to-report"))
        .await?
        .unwrap();

    app.put(&format!("/site-pages/{}", page.id))
        .acting_as(&admin)
        .form([
            ("slug", "how-to-report"),
            ("title", "Updated how to report"),
            ("summary", "Updated summary."),
            ("body", "Updated body."),
            ("sort_order", "2"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/pages");

    app.assert_database_has(
        "site_pages",
        json!({
            "id": page.id,
            "title": "Updated how to report",
            "published": true,
        }),
    )
    .await;

    app.get("/pages/how-to-report")
        .await
        .assert_ok()
        .assert_inertia()
        .equals("page.title", "Updated how to report");

    app.delete(&format!("/site-pages/{}", page.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/pages");

    app.assert_database_missing("site_pages", json!({ "id": page.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn members_cannot_manage_site_pages(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;

    app.post("/site-pages")
        .acting_as(&member)
        .form([
            ("slug", "blocked-page"),
            ("title", "Blocked page"),
            ("body", "Should not be created."),
            ("published", "true"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}
