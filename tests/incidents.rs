use app::models::{DisasterIncident, IncidentHazardType, IncidentStatus};
use laravel::model::create;
use laravel::time::civil::Date;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_public_incidents(app: Application) -> laravel::Result<()> {
    create!(DisasterIncident {
        slug: "kabul-flood-demo",
        title: "[Demo] Kabul flood",
        hazard_type: IncidentHazardType::Flood,
        status: IncidentStatus::Published,
        province_id: "kabul",
        province: "Kabul",
        district: Some("PD-1"),
        occurred_on: Date::new(2026, 5, 1)?,
        summary: "Demo preview only.",
        deaths: 4,
        injured: 12,
        missing: 1,
        affected_families: 80,
        destroyed_houses: 10,
        damaged_houses: 20,
        displaced_families: 30,
    })
    .await?;

    create!(DisasterIncident::factory().draft() {
        slug: "hidden-draft",
        title: "Hidden draft",
        province_id: "kabul",
        province: "Kabul",
        deaths: 100,
    })
    .await?;

    app.get("/incidents")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Incidents")
        .has("summary")
        .has("province_stats")
        .has("hazard_stats")
        .has("recent")
        .equals("summary.incident_count", 1)
        .equals("summary.deaths", 4)
        .equals("summary.missing", 1)
        .equals("summary.injured", 12)
        .equals("summary.affected_families", 80)
        .equals("ui.incidents", "Incidents")
        .equals("recent.0.slug", "kabul-flood-demo")
        .missing("recent.1");

    Ok(())
}

#[laravel::test]
async fn incident_summary_aggregates_published_incidents_only(
    app: Application,
) -> laravel::Result<()> {
    create!(DisasterIncident {
        slug: "herat-quake",
        title: "Herat quake",
        hazard_type: IncidentHazardType::Earthquake,
        status: IncidentStatus::Published,
        province_id: "hirat",
        province: "Herat",
        occurred_on: Date::new(2026, 6, 1)?,
        summary: "Published quake impact.",
        deaths: 10,
        injured: 20,
        missing: 2,
        affected_families: 100,
        destroyed_houses: 15,
        damaged_houses: 40,
        displaced_families: 50,
    })
    .await?;

    create!(DisasterIncident {
        slug: "herat-flood",
        title: "Herat flood",
        hazard_type: IncidentHazardType::Flood,
        status: IncidentStatus::Published,
        province_id: "hirat",
        province: "Herat",
        occurred_on: Date::new(2026, 7, 1)?,
        summary: "Published flood impact.",
        deaths: 3,
        injured: 8,
        missing: 0,
        affected_families: 40,
        destroyed_houses: 5,
        damaged_houses: 12,
        displaced_families: 18,
    })
    .await?;

    app.get("/incidents")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Incidents")
        .equals("summary.incident_count", 2)
        .equals("summary.deaths", 13)
        .equals("summary.injured", 28)
        .equals("summary.missing", 2)
        .equals("summary.affected_families", 140)
        .equals("summary.destroyed_houses", 20)
        .equals("summary.displaced_families", 68)
        .equals("summary.provinces_affected", 1)
        .has_count("hazard_stats", 2)
        .has_count("recent", 2);

    Ok(())
}
