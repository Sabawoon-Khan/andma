use app::models::Partner;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_published_partners(app: Application) -> laravel::Result<()> {
    create!(Partner {
        slug: "afghanistan-red-crescent",
        name_en: "Afghanistan Red Crescent Society",
        name_dr: "جمعیت هلال احمر افغانستان",
        name_ps: "د افغانستان د سره هلال ټولنه",
        logo_url: "/images/partners/red-crescent.svg",
        summary_en: Some("Community first response partnership."),
        body_en: Some("Details about the partnership."),
        sort_order: 10,
        published: true,
    })
    .await?;

    create!(Partner {
        slug: "draft-partner",
        name_en: "Draft Partner",
        name_dr: "شریک پیش‌نویس",
        name_ps: "مسوده شریک",
        logo_url: "/images/partners/meteo.svg",
        body_en: Some("Not ready."),
        published: false,
    })
    .await?;

    app.get("/partners")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Partners")
        .has("partners")
        .equals("partners.0.slug", "afghanistan-red-crescent")
        .equals("ui.partners", "Partners")
        .missing("partners.1");

    app.get("/partners/afghanistan-red-crescent")
        .await
        .assert_ok()
        .assert_inertia()
        .component("PartnerShow")
        .equals("partner.slug", "afghanistan-red-crescent")
        .equals("partner.logo_url", "/images/partners/red-crescent.svg");

    app.get("/partners/draft-partner").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn home_includes_published_partner_logos(app: Application) -> laravel::Result<()> {
    create!(Partner {
        slug: "seismic-monitoring-centre",
        name_en: "Seismic Monitoring Centre",
        name_dr: "مرکز پایش لرزه‌ای",
        name_ps: "د زلزلې څار مرکز",
        logo_url: "/images/partners/seismic.svg",
        sort_order: 5,
        published: true,
    })
    .await?;

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Home")
        .has("partners")
        .equals("partners.0.slug", "seismic-monitoring-centre")
        .equals("partners.0.logo_url", "/images/partners/seismic.svg");

    Ok(())
}
