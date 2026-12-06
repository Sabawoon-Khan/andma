use laravel::model::create;
use laravel::time::civil::Date;

use crate::models::{DisasterIncident, IncidentHazardType, IncidentStatus};

pub async fn seed() -> laravel::Result<()> {
    if DisasterIncident::query().exists().await? {
        return Ok(());
    }

    create!(DisasterIncident {
        slug: "herat-flood-2026-03",
        title: "[Demo] Herat flash floods",
        hazard_type: IncidentHazardType::Flood,
        status: IncidentStatus::Published,
        province_id: "hirat",
        province: "Herat",
        district: Some("Injil"),
        occurred_on: Date::new(2026, 3, 18)?,
        summary: "Demo preview only — not an operational ANDMA record. Intense rainfall caused flash flooding in valley settlements west of Herat city.",
        deaths: 12,
        injured: 47,
        missing: 5,
        affected_families: 860,
        destroyed_houses: 94,
        damaged_houses: 210,
        displaced_families: 320,
    })
    .await?;

    create!(DisasterIncident {
        slug: "badakhshan-landslide-2026-04",
        title: "[Demo] Badakhshan mountain landslide",
        hazard_type: IncidentHazardType::Landslide,
        status: IncidentStatus::Published,
        province_id: "badakhshan",
        province: "Badakhshan",
        district: Some("Jurm"),
        occurred_on: Date::new(2026, 4, 2)?,
        summary: "Demo preview only — not an operational ANDMA record. Slope failure blocked a valley road and damaged hillside homes after spring thaw.",
        deaths: 8,
        injured: 19,
        missing: 3,
        affected_families: 140,
        destroyed_houses: 28,
        damaged_houses: 41,
        displaced_families: 65,
    })
    .await?;

    create!(DisasterIncident {
        slug: "nangarhar-flood-2026-05",
        title: "[Demo] Nangarhar river flooding",
        hazard_type: IncidentHazardType::Flood,
        status: IncidentStatus::Published,
        province_id: "nangarhar",
        province: "Nangarhar",
        district: Some("Behsud"),
        occurred_on: Date::new(2026, 5, 11)?,
        summary: "Demo preview only — not an operational ANDMA record. Rising river levels inundated agricultural land and low-lying villages near Jalalabad.",
        deaths: 6,
        injured: 31,
        missing: 2,
        affected_families: 520,
        destroyed_houses: 45,
        damaged_houses: 130,
        displaced_families: 180,
    })
    .await?;

    create!(DisasterIncident {
        slug: "balkh-storm-2026-06",
        title: "[Demo] Balkh severe windstorm",
        hazard_type: IncidentHazardType::Storm,
        status: IncidentStatus::Published,
        province_id: "balkh",
        province: "Balkh",
        district: Some("Mazar-e Sharif"),
        occurred_on: Date::new(2026, 6, 7)?,
        summary: "Demo preview only — not an operational ANDMA record. High winds damaged roofs, power lines, and market stalls across the provincial capital.",
        deaths: 2,
        injured: 24,
        missing: 0,
        affected_families: 310,
        destroyed_houses: 12,
        damaged_houses: 96,
        displaced_families: 40,
    })
    .await?;

    create!(DisasterIncident {
        slug: "baghlan-earthquake-2026-07",
        title: "[Demo] Baghlan earthquake",
        hazard_type: IncidentHazardType::Earthquake,
        status: IncidentStatus::Published,
        province_id: "baghlan",
        province: "Baghlan",
        district: Some("Puli Khumri"),
        occurred_on: Date::new(2026, 7, 22)?,
        summary: "Demo preview only — not an operational ANDMA record. A moderate earthquake damaged masonry homes and public buildings in and around Puli Khumri.",
        deaths: 21,
        injured: 86,
        missing: 4,
        affected_families: 1_240,
        destroyed_houses: 160,
        damaged_houses: 420,
        displaced_families: 510,
    })
    .await?;

    create!(DisasterIncident {
        slug: "ghor-drought-2026-08",
        title: "[Demo] Ghor prolonged drought impact",
        hazard_type: IncidentHazardType::Drought,
        status: IncidentStatus::Published,
        province_id: "ghor",
        province: "Ghor",
        district: Some("Chaghcharan"),
        occurred_on: Date::new(2026, 8, 1)?,
        summary: "Demo preview only — not an operational ANDMA record. Extended dry conditions reduced water access and forced temporary displacement of pastoral families.",
        deaths: 0,
        injured: 0,
        missing: 0,
        affected_families: 2_100,
        destroyed_houses: 0,
        damaged_houses: 0,
        displaced_families: 480,
    })
    .await?;

    create!(DisasterIncident {
        slug: "kabul-fire-2026-09",
        title: "[Demo] Kabul warehouse fire",
        hazard_type: IncidentHazardType::Fire,
        status: IncidentStatus::Published,
        province_id: "kabul",
        province: "Kabul",
        district: Some("PD-5"),
        occurred_on: Date::new(2026, 9, 14)?,
        summary: "Demo preview only — not an operational ANDMA record. A commercial warehouse fire spread to adjacent shops before fire services contained the blaze.",
        deaths: 1,
        injured: 11,
        missing: 0,
        affected_families: 35,
        destroyed_houses: 3,
        damaged_houses: 14,
        displaced_families: 8,
    })
    .await?;

    create!(DisasterIncident {
        slug: "panjshir-avalanche-2026-02",
        title: "[Demo] Panjshir winter avalanche",
        hazard_type: IncidentHazardType::Avalanche,
        status: IncidentStatus::Published,
        province_id: "panjshir",
        province: "Panjshir",
        district: Some("Bazarak"),
        occurred_on: Date::new(2026, 2, 9)?,
        summary: "Demo preview only — not an operational ANDMA record. Avalanche debris closed a mountain pass and damaged roadside shelters.",
        deaths: 4,
        injured: 9,
        missing: 2,
        affected_families: 55,
        destroyed_houses: 7,
        damaged_houses: 11,
        displaced_families: 22,
    })
    .await?;

    create!(DisasterIncident {
        slug: "hilmand-flood-2026-04",
        title: "[Demo] Helmand canal overflow",
        hazard_type: IncidentHazardType::Flood,
        status: IncidentStatus::Published,
        province_id: "hilmand",
        province: "Helmand",
        district: Some("Lashkar Gah"),
        occurred_on: Date::new(2026, 4, 28)?,
        summary: "Demo preview only — not an operational ANDMA record. Canal overflow after heavy rain flooded residential compounds south of Lashkar Gah.",
        deaths: 3,
        injured: 17,
        missing: 1,
        affected_families: 280,
        destroyed_houses: 22,
        damaged_houses: 74,
        displaced_families: 95,
    })
    .await?;

    create!(DisasterIncident {
        slug: "takhar-flood-2026-05",
        title: "[Demo] Takhar flash floods",
        hazard_type: IncidentHazardType::Flood,
        status: IncidentStatus::Published,
        province_id: "takhar",
        province: "Takhar",
        district: Some("Taloqan"),
        occurred_on: Date::new(2026, 5, 19)?,
        summary: "Demo preview only — not an operational ANDMA record. Flash floods damaged bridges and riverside homes after overnight storms.",
        deaths: 5,
        injured: 22,
        missing: 1,
        affected_families: 190,
        destroyed_houses: 18,
        damaged_houses: 53,
        displaced_families: 70,
    })
    .await?;

    create!(DisasterIncident {
        slug: "draft-hidden-incident",
        title: "Draft unpublished incident",
        hazard_type: IncidentHazardType::Other,
        status: IncidentStatus::Draft,
        province_id: "kabul",
        province: "Kabul",
        occurred_on: Date::new(2026, 10, 1)?,
        summary: "Should not appear on the public incidents page.",
        deaths: 99,
        injured: 99,
        missing: 99,
        affected_families: 99,
        destroyed_houses: 99,
        damaged_houses: 99,
        displaced_families: 99,
    })
    .await?;

    Ok(())
}
