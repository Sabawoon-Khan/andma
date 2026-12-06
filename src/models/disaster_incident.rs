use laravel::db::Condition;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::{Timestamp, civil::Date};
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum IncidentHazardType {
    Flood,
    Earthquake,
    Storm,
    Landslide,
    Drought,
    Avalanche,
    Fire,
    Other,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum IncidentStatus {
    Draft,
    Published,
}

#[model]
pub struct DisasterIncident {
    pub id: u64,
    pub slug: String,
    pub title: String,
    pub hazard_type: IncidentHazardType,
    pub status: IncidentStatus,
    pub province_id: String,
    pub province: String,
    pub district: Option<String>,
    pub occurred_on: Date,
    pub summary: String,
    #[default]
    pub deaths: i64,
    #[default]
    pub injured: i64,
    #[default]
    pub missing: i64,
    #[default]
    pub affected_families: i64,
    #[default]
    pub destroyed_houses: i64,
    #[default]
    pub damaged_houses: i64,
    #[default]
    pub displaced_families: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl DisasterIncident {
    pub fn is_public() -> Condition {
        DisasterIncident::status.eq(IncidentStatus::Published)
    }
}

#[factory(DisasterIncident)]
pub struct DisasterIncidentFactory;

impl DisasterIncidentFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<DisasterIncident> {
        create!(DisasterIncident {
            slug: fake.unique().slug(),
            title: fake.words(5),
            hazard_type: IncidentHazardType::Flood,
            status: IncidentStatus::Published,
            province_id: "kabul",
            province: "Kabul",
            occurred_on: Date::new(2026, 11, 15).expect("valid demo date"),
            summary: fake.paragraph(),
            deaths: 2,
            injured: 8,
            missing: 1,
            affected_families: 40,
            destroyed_houses: 5,
            damaged_houses: 12,
            displaced_families: 18,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.status(IncidentStatus::Draft))
    }
}
