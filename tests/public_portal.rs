use app::models::{Directorate, DirectorateKind, LeadershipMember};
use app::seeders;
use laravel::model::create;
use laravel::testing::prelude::*;

async fn seed_sample_directorates() -> laravel::Result<()> {
    create!(Directorate {
        kind: DirectorateKind::Central,
        slug: "emergency-operations",
        name_en: "Directorate of Emergency Operations Center",
        name_dr: "ریاست مرکز عملیات اضطرار",
        name_ps: "د بېړنیو عملیاتو د مرکز ریاست",
        summary_en: "National emergency coordination.",
        summary_dr: "هماهنگی اضطراری ملی.",
        summary_ps: "ملي بېړنۍ همغږي.",
        body_en: "Coordinates national incident response and provincial reporting.",
        body_dr: "پاسخ ملی به حوادث و گزارش‌دهی ولایتی را هماهنگ می‌کند.",
        body_ps: "ملي غبرګون او ولایتي راپور ورکونه همغږي کوي.",
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(Directorate {
        kind: DirectorateKind::Provincial,
        slug: "kabul",
        name_en: "Kabul",
        name_dr: "کابل",
        name_ps: "کابل",
        body_en: "Provincial office for Kabul.",
        body_dr: "دفتر ولایتی کابل.",
        body_ps: "د کابل ولایتي دفتر.",
        sort_order: 100,
        published: true,
    })
    .await?;

    create!(Directorate {
        kind: DirectorateKind::Central,
        slug: "hidden-unit",
        name_en: "Unpublished unit",
        name_dr: "واحد منتشرنشده",
        name_ps: "ناخپره شوې واحد",
        sort_order: 99,
        published: false,
    })
    .await?;

    Ok(())
}

#[laravel::test]
async fn the_directorates_section_renders_database_records(app: Application) -> laravel::Result<()> {
    seed_sample_directorates().await?;

    app.get("/directorates")
        .await
        .assert_ok()
        .assert_inertia()
        .component("PublicPortal")
        .equals("section", "directorates")
        .equals("ui.directorates", "Directorates")
        .has("directorates")
        .equals("directorates.0.slug", "emergency-operations")
        .equals("directorates.0.kind", "central")
        .equals("directorates.1.slug", "kabul")
        .missing("directorates.2");

    Ok(())
}

#[laravel::test]
async fn visitors_can_open_a_directorate_detail_page(app: Application) -> laravel::Result<()> {
    seed_sample_directorates().await?;

    app.get("/directorates/emergency-operations")
        .await
        .assert_ok()
        .assert_inertia()
        .component("DirectorateShow")
        .equals("directorate.slug", "emergency-operations")
        .equals("directorate.kind", "central")
        .has("directorate.body_en")
        .has("related")
        .has("ui");

    app.get("/directorates/hidden-unit").await.assert_not_found();
    app.get("/directorates/missing").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn locale_switch_keeps_directorate_detail_page(app: Application) -> laravel::Result<()> {
    seed_sample_directorates().await?;

    let switched = app.get("/locale/ps/directorates/emergency-operations").await;
    switched.assert_redirect_to("/directorates/emergency-operations");

    app.get("/directorates/emergency-operations")
        .with_cookies_from(&switched)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("locale", "ps")
        .equals("directorate.slug", "emergency-operations");

    Ok(())
}

#[laravel::test]
async fn the_about_section_renders_leadership_chart(app: Application) -> laravel::Result<()> {
    let director_general = create!(LeadershipMember {
        parent_id: None,
        slug: "director-general",
        name_en: "Alhaj Mullah Nooruddin Turabi",
        name_dr: "الحاج ملا نورالدین ترابی",
        name_ps: "الحاج ملا نورالدین ترابي",
        title_en: "Director General",
        title_dr: "رئیس عمومی",
        title_ps: "لوی رئیس",
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(director_general.id),
        slug: "head-of-staff",
        name_en: "Office of the Head of Staff",
        name_dr: "ریاست دفتر مقام",
        name_ps: "د مقام د دفتر رياست",
        title_en: "Head of Staff",
        title_dr: "رئیس دفتر مقام",
        title_ps: "د مقام د دفتر رئیس",
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(director_general.id),
        slug: "hidden-leader",
        name_en: "Unpublished leader",
        name_dr: "رهبر منتشرنشده",
        name_ps: "ناخپره شوی مشر",
        title_en: "Hidden",
        title_dr: "پنهان",
        title_ps: "پټ",
        sort_order: 99,
        published: false,
    })
    .await?;

    app.get("/about")
        .await
        .assert_ok()
        .assert_inertia()
        .component("PublicPortal")
        .equals("section", "about")
        .has("leadership")
        .equals("leadership.0.slug", "director-general")
        .equals("leadership.1.slug", "head-of-staff")
        .equals("leadership.1.parent_id", director_general.id)
        .missing("leadership.2");

    Ok(())
}

#[laravel::test]
async fn unknown_portal_sections_return_not_found(app: Application) {
    app.get("/not-a-section").await.assert_not_found();
}

#[laravel::test]
async fn locale_switch_keeps_directorates_section(app: Application) {
    let switched = app.get("/locale/dr/directorates").await;
    switched.assert_redirect_to("/directorates");

    app.get("/directorates")
        .with_cookies_from(&switched)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("locale", "dr")
        .equals("section", "directorates")
        .equals("ui.directorates", "ریاست‌ها");
}

#[laravel::test]
async fn directorates_seeder_fills_the_directory(app: Application) {
    app.seed(seeders::directorates).await;

    app.assert_database_count("directorates", 47).await;
}
