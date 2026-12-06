use laravel::model::create;
use laravel::time::civil::Date;

use crate::models::{Warning, WarningSeverity, WarningStatus, WarningType};

pub async fn seed() -> laravel::Result<()> {
    if Warning::query().exists().await? {
        return Ok(());
    }

    let starts = Date::new(2026, 12, 5)?;
    let ends = Date::new(2026, 12, 12)?;
    let quake_day = Date::new(2026, 12, 4)?;
    let drought_start = Date::new(2026, 11, 1)?;
    let drought_end = Date::new(2026, 12, 31)?;

    create!(Warning {
        slug: "kabul-river-flood-watch",
        title: "[Demo] Kabul river flood watch",
        warning_type: WarningType::Flood,
        severity: WarningSeverity::Watch,
        status: WarningStatus::Active,
        starts_on: Some(starts),
        ends_on: Some(ends),
        details: "Demo preview only — not an operational ANDMA notice.\n\nHeavy rain and snowmelt may raise the Kabul river. Move valuables above expected water levels, avoid low crossings, and follow provincial office instructions.",
        location: "Kabul",
        latitude: 34.5553,
        longitude: 69.2075,
    })
    .await?;

    create!(Warning {
        slug: "nangarhar-flash-flood-warning",
        title: "[Demo] Nangarhar flash flood warning",
        warning_type: WarningType::Flood,
        severity: WarningSeverity::Warning,
        status: WarningStatus::Active,
        starts_on: Some(starts),
        ends_on: Some(ends),
        details: "Demo preview only — not an operational ANDMA notice.\n\nIntense rainfall may trigger flash floods in valley settlements. Leave early if told to evacuate. Do not walk or drive through moving water.",
        location: "Jalalabad, Nangarhar",
        latitude: 34.4265,
        longitude: 70.4515,
    })
    .await?;

    create!(Warning {
        slug: "herat-aftershock-advisory",
        title: "[Demo] Herat aftershock advisory",
        warning_type: WarningType::Earthquake,
        severity: WarningSeverity::Advisory,
        status: WarningStatus::Active,
        starts_on: Some(quake_day),
        ends_on: Some(ends),
        details: "Demo preview only — not an operational ANDMA notice.\n\nAftershocks remain possible. Stay clear of damaged buildings, keep an emergency bag ready, and use open ground if shaking resumes.",
        location: "Herat",
        latitude: 34.3482,
        longitude: 62.1997,
    })
    .await?;

    create!(Warning {
        slug: "badakhshan-landslide-watch",
        title: "[Demo] Badakhshan landslide watch",
        warning_type: WarningType::Landslide,
        severity: WarningSeverity::Watch,
        status: WarningStatus::Active,
        starts_on: Some(starts),
        ends_on: Some(ends),
        details: "Demo preview only — not an operational ANDMA notice.\n\nSteep slopes remain unstable after recent rain. Watch for cracks, tilted trees, and unusual rumbling. Use alternate routes if a road cut is blocked.",
        location: "Fayzabad, Badakhshan",
        latitude: 37.2083,
        longitude: 70.5803,
    })
    .await?;

    create!(Warning {
        slug: "balkh-winter-storm-warning",
        title: "[Demo] Balkh winter storm warning",
        warning_type: WarningType::Storm,
        severity: WarningSeverity::Warning,
        status: WarningStatus::Active,
        starts_on: Some(starts),
        ends_on: Some(ends),
        details: "Demo preview only — not an operational ANDMA notice.\n\nStrong winds and heavy snow may disrupt travel and power. Secure loose outdoor items, prepare warm clothing and backup lighting, and delay non-essential journeys.",
        location: "Mazar-i-Sharif, Balkh",
        latitude: 36.7069,
        longitude: 67.1109,
    })
    .await?;

    create!(Warning {
        slug: "helmand-drought-advisory",
        title: "[Demo] Helmand drought advisory",
        warning_type: WarningType::Drought,
        severity: WarningSeverity::Advisory,
        status: WarningStatus::Active,
        starts_on: Some(drought_start),
        ends_on: Some(drought_end),
        details: "Demo preview only — not an operational ANDMA notice.\n\nLow water availability continues across agricultural districts. Conserve household water, protect livestock watering points, and follow provincial guidance on canal rotations.",
        location: "Lashkar Gah, Helmand",
        latitude: 31.5938,
        longitude: 64.3716,
    })
    .await?;

    create!(Warning {
        slug: "kandahar-mine-hazard-notice",
        title: "[Demo] Kandahar mine hazard notice",
        warning_type: WarningType::Mine,
        severity: WarningSeverity::Emergency,
        status: WarningStatus::Active,
        starts_on: Some(starts),
        ends_on: None,
        details: "Demo preview only — not an operational ANDMA notice.\n\nSuspected explosive remnants reported near agricultural tracks. Stay on known safe paths, do not touch unfamiliar metal objects, and report finds to local authorities.",
        location: "Kandahar",
        latitude: 31.6289,
        longitude: 65.7372,
    })
    .await?;

    create!(Warning {
        slug: "baghlan-flood-expired",
        title: "[Demo] Baghlan flood notice (expired)",
        warning_type: WarningType::Flood,
        severity: WarningSeverity::Watch,
        status: WarningStatus::Expired,
        starts_on: Some(Date::new(2026, 11, 20)?),
        ends_on: Some(Date::new(2026, 11, 28)?),
        details: "Demo preview only — not an operational ANDMA notice.\n\nThis expired sample shows how past notices remain readable after the active period ends.",
        location: "Puli Khumri, Baghlan",
        latitude: 35.9446,
        longitude: 68.7151,
    })
    .await?;

    Ok(())
}
