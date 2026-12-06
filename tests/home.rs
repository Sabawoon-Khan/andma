use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_renders(app: Application) {
    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Home")
        .has("alert")
        .has("director")
        .has("news")
        .has("services")
        .has("ui")
        .has("partners")
        .equals("locale", "en")
        .equals("dir", "ltr");
}

#[laravel::test]
async fn switching_locale_updates_session_and_copy(app: Application) {
    let switched = app.get("/locale/ps").await;
    switched.assert_redirect_to("/");

    app.get("/")
        .with_cookies_from(&switched)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("locale", "ps")
        .equals("dir", "rtl")
        .equals("ui.home", "کورپاڼه");

    let dari = app.get("/locale/dr").with_cookies_from(&switched).await;
    dari.assert_redirect_to("/");

    app.get("/")
        .with_cookies_from(&dari)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("locale", "dr")
        .equals("dir", "rtl")
        .equals("ui.home", "صفحه اصلی");
}
