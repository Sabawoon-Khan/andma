use std::collections::HashMap;

use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::time::civil::Date;
use serde::Serialize;

use crate::locale::{self, Locale};
use crate::models::{DisasterIncident, IncidentHazardType};
use crate::volunteer_provinces::{self, ProvinceDef};

#[derive(Clone, Copy, Default, Serialize)]
struct ImpactTotals {
    deaths: u64,
    injured: u64,
    missing: u64,
    affected_families: u64,
    destroyed_houses: u64,
    damaged_houses: u64,
    displaced_families: u64,
}

impl ImpactTotals {
    fn add_incident(&mut self, incident: &DisasterIncident) {
        self.deaths += incident.deaths.max(0) as u64;
        self.injured += incident.injured.max(0) as u64;
        self.missing += incident.missing.max(0) as u64;
        self.affected_families += incident.affected_families.max(0) as u64;
        self.destroyed_houses += incident.destroyed_houses.max(0) as u64;
        self.damaged_houses += incident.damaged_houses.max(0) as u64;
        self.displaced_families += incident.displaced_families.max(0) as u64;
    }

}

#[derive(Serialize)]
struct IncidentSummary {
    incident_count: u64,
    provinces_affected: u64,
    #[serde(flatten)]
    impact: ImpactTotals,
}

#[derive(Serialize)]
struct ProvinceIncidentStat {
    id: String,
    name_en: String,
    name_dr: String,
    name_ps: String,
    incident_count: u64,
    deaths: u64,
    injured: u64,
    missing: u64,
    affected_families: u64,
    destroyed_houses: u64,
    damaged_houses: u64,
    displaced_families: u64,
}

#[derive(Serialize)]
struct HazardIncidentStat {
    hazard_type: IncidentHazardType,
    incident_count: u64,
    deaths: u64,
    injured: u64,
    missing: u64,
    affected_families: u64,
    destroyed_houses: u64,
    damaged_houses: u64,
    displaced_families: u64,
}

#[derive(Serialize)]
struct IncidentListItem {
    id: u64,
    slug: String,
    title: String,
    hazard_type: IncidentHazardType,
    province_id: String,
    province: String,
    district: Option<String>,
    occurred_on: Date,
    summary: String,
    deaths: i64,
    injured: i64,
    missing: i64,
    affected_families: i64,
    destroyed_houses: i64,
    damaged_houses: i64,
    displaced_families: i64,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let incidents = DisasterIncident::query()
        .filter(DisasterIncident::is_public())
        .order_by(DisasterIncident::occurred_on.desc())
        .order_by(DisasterIncident::id.desc())
        .get()
        .await?;

    let mut by_province: HashMap<String, (u64, ImpactTotals)> = HashMap::new();
    let mut by_hazard: HashMap<&'static str, (u64, ImpactTotals)> = HashMap::new();
    let mut totals = ImpactTotals::default();

    for incident in &incidents {
        totals.add_incident(incident);

        let province_entry = by_province
            .entry(incident.province_id.clone())
            .or_insert_with(|| (0, ImpactTotals::default()));
        province_entry.0 += 1;
        province_entry.1.add_incident(incident);

        let hazard_key = hazard_key(incident.hazard_type);
        let hazard_entry = by_hazard
            .entry(hazard_key)
            .or_insert_with(|| (0, ImpactTotals::default()));
        hazard_entry.0 += 1;
        hazard_entry.1.add_incident(incident);
    }

    let province_stats: Vec<ProvinceIncidentStat> = volunteer_provinces::PROVINCES
        .iter()
        .map(|province| province_stat(province, by_province.get(province.id)))
        .collect();

    let provinces_affected = province_stats
        .iter()
        .filter(|stat| stat.incident_count > 0)
        .count() as u64;

    let hazard_stats: Vec<HazardIncidentStat> = [
        IncidentHazardType::Flood,
        IncidentHazardType::Earthquake,
        IncidentHazardType::Storm,
        IncidentHazardType::Landslide,
        IncidentHazardType::Drought,
        IncidentHazardType::Avalanche,
        IncidentHazardType::Fire,
        IncidentHazardType::Other,
    ]
    .into_iter()
    .filter_map(|hazard_type| {
        let (count, impact) = by_hazard.get(hazard_key(hazard_type))?;
        if *count == 0 {
            return None;
        }
        Some(HazardIncidentStat {
            hazard_type,
            incident_count: *count,
            deaths: impact.deaths,
            injured: impact.injured,
            missing: impact.missing,
            affected_families: impact.affected_families,
            destroyed_houses: impact.destroyed_houses,
            damaged_houses: impact.damaged_houses,
            displaced_families: impact.displaced_families,
        })
    })
    .collect();

    let recent: Vec<IncidentListItem> = incidents
        .iter()
        .take(12)
        .map(|incident| IncidentListItem {
            id: incident.id,
            slug: incident.slug.clone(),
            title: incident.title.clone(),
            hazard_type: incident.hazard_type,
            province_id: incident.province_id.clone(),
            province: incident.province.clone(),
            district: incident.district.clone(),
            occurred_on: incident.occurred_on,
            summary: incident.summary.clone(),
            deaths: incident.deaths,
            injured: incident.injured,
            missing: incident.missing,
            affected_families: incident.affected_families,
            destroyed_houses: incident.destroyed_houses,
            damaged_houses: incident.damaged_houses,
            displaced_families: incident.displaced_families,
        })
        .collect();

    let summary = IncidentSummary {
        incident_count: incidents.len() as u64,
        provinces_affected,
        impact: totals,
    };

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Incidents",
        props! {
            province_stats,
            hazard_stats,
            recent,
            summary,
            ui => copy.ui,
        },
    ))
}

fn province_stat(
    province: &ProvinceDef,
    entry: Option<&(u64, ImpactTotals)>,
) -> ProvinceIncidentStat {
    let (count, impact) = entry
        .copied()
        .unwrap_or((0, ImpactTotals::default()));

    ProvinceIncidentStat {
        id: province.id.to_string(),
        name_en: province.en.to_string(),
        name_dr: province.dr.to_string(),
        name_ps: province.ps.to_string(),
        incident_count: count,
        deaths: impact.deaths,
        injured: impact.injured,
        missing: impact.missing,
        affected_families: impact.affected_families,
        destroyed_houses: impact.destroyed_houses,
        damaged_houses: impact.damaged_houses,
        displaced_families: impact.displaced_families,
    }
}

fn hazard_key(hazard_type: IncidentHazardType) -> &'static str {
    match hazard_type {
        IncidentHazardType::Flood => "flood",
        IncidentHazardType::Earthquake => "earthquake",
        IncidentHazardType::Storm => "storm",
        IncidentHazardType::Landslide => "landslide",
        IncidentHazardType::Drought => "drought",
        IncidentHazardType::Avalanche => "avalanche",
        IncidentHazardType::Fire => "fire",
        IncidentHazardType::Other => "other",
    }
}
