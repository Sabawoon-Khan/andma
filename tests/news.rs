use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_news_and_open_an_article(app: Application) -> laravel::Result<()> {
    app.get("/news")
        .await
        .assert_ok()
        .assert_inertia()
        .component("News")
        .has("articles")
        .has("meta")
        .equals("meta.total", 1000)
        .equals("meta.page", 1)
        .equals("meta.per_page", 22)
        .equals("ui.news", "News");

    app.get("/news/mou-joint-cooperation")
        .await
        .assert_ok()
        .assert_inertia()
        .component("NewsShow")
        .equals("article.slug", "mou-joint-cooperation")
        .has("article.title")
        .has("article.body")
        .has("related");

    app.get("/news/missing-story").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn visitors_can_filter_search_and_paginate_news(app: Application) -> laravel::Result<()> {
    app.get("/news?category=media")
        .await
        .assert_ok()
        .assert_inertia()
        .component("News")
        .equals("meta.category", "media")
        .has("articles");

    app.get("/news?q=flood")
        .await
        .assert_ok()
        .assert_inertia()
        .component("News")
        .equals("meta.q", "flood");

    app.get("/news?page=2")
        .await
        .assert_ok()
        .assert_inertia()
        .component("News")
        .equals("meta.page", 2);

    app.get("/news/fixture-0001-publications")
        .await
        .assert_ok()
        .assert_inertia()
        .component("NewsShow")
        .equals("article.slug", "fixture-0001-publications");

    Ok(())
}

#[laravel::test]
async fn visitors_can_switch_locale_on_a_news_article(app: Application) -> laravel::Result<()> {
    let switched = app.get("/locale/dr/news/mou-joint-cooperation").await;
    switched.assert_redirect_to("/news/mou-joint-cooperation");

    app.get("/news/mou-joint-cooperation")
        .with_cookies_from(&switched)
        .await
        .assert_ok()
        .assert_inertia()
        .component("NewsShow")
        .equals("article.slug", "mou-joint-cooperation")
        .equals(
            "article.title",
            "امضای تفاهم‌نامه همکاری مشترک میان اداره و یک شریک بشردوستانه",
        );

    Ok(())
}
