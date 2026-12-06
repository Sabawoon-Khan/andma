use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_announcements(app: Application) -> laravel::Result<()> {
    app.get("/announcements")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Announcements")
        .has("articles")
        .has("meta")
        .equals("meta.category", "announcements")
        .equals("ui.announcements", "Announcements");

    app.get("/announcements?q=flood")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Announcements")
        .equals("meta.q", "flood");

    Ok(())
}

#[laravel::test]
async fn visitors_can_browse_publications_and_open_one(app: Application) -> laravel::Result<()> {
    app.get("/publications")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Publications")
        .has("articles")
        .has("meta")
        .equals("meta.category", "publications")
        .equals("ui.publications", "Publications");

    app.get("/publications/fixture-0001-publications")
        .await
        .assert_ok()
        .assert_inertia()
        .component("NewsShow")
        .equals("article.slug", "fixture-0001-publications")
        .equals("article.category", "publications")
        .equals("section", "publications")
        .equals("base_path", "/publications");

    app.get("/publications/missing-document").await.assert_not_found();
    app.get("/announcements/fixture-0001-publications")
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn locale_switch_keeps_publication_detail_page(app: Application) -> laravel::Result<()> {
    let switched = app
        .get("/locale/dr/publications/fixture-0001-publications")
        .await;
    switched.assert_redirect_to("/publications/fixture-0001-publications");

    app.get("/publications/fixture-0001-publications")
        .with_cookies_from(&switched)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("locale", "dr")
        .equals("article.slug", "fixture-0001-publications");

    Ok(())
}
