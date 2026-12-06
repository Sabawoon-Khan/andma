use laravel::prelude::*;
use laravel::testing::prelude::*;

#[laravel::test]
async fn search_page_renders_with_query(app: Application) {
    app.get("/search?q=warning")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Search")
        .equals("q", "warning")
        .has("ui")
        .has("newsHits");
}

#[laravel::test]
async fn search_page_renders_without_query(app: Application) {
    app.get("/search")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Search")
        .equals("q", "")
        .has("ui")
        .has("newsHits");
}

#[laravel::test]
async fn search_page_includes_news_hits(app: Application) {
    app.get("/search?q=flood")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Search")
        .equals("q", "flood")
        .has("newsHits");
}
