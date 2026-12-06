use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_open_an_imported_page_directly(app: Application) {
    app.get("/library/about-andma-0438954988b4")
        .await
        .assert_ok()
        .assert_inertia()
        .component("PublicLibrary")
        .equals("page.source", "https://andma.gov.af/en/about-andma")
        .equals("page.locale", "en")
        .has("page.html")
        .has("ui");
}

#[laravel::test]
async fn missing_library_pages_return_not_found(app: Application) {
    app.get("/library/missing").await.assert_not_found();
}
