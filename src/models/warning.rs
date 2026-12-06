use laravel::db::Condition;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::{Timestamp, civil::Date};
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum WarningType {
    Flood,
    Earthquake,
    Storm,
    Landslide,
    Drought,
    Mine,
    Other,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum WarningSeverity {
    Advisory,
    Watch,
    Warning,
    Emergency,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum WarningStatus {
    Draft,
    Active,
    Expired,
    Cancelled,
}

#[model]
pub struct Warning {
    pub id: u64,
    pub slug: String,
    pub title: String,
    pub warning_type: WarningType,
    pub severity: WarningSeverity,
    pub status: WarningStatus,
    pub starts_on: Option<Date>,
    pub ends_on: Option<Date>,
    pub details: String,
    pub location: String,
    pub latitude: f64,
    pub longitude: f64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Warning {
    pub fn is_public() -> Condition {
        Warning::status.eq(WarningStatus::Active) | Warning::status.eq(WarningStatus::Expired)
    }
}

#[factory(Warning)]
pub struct WarningFactory;

impl WarningFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Warning> {
        create!(Warning {
            slug: fake.unique().slug(),
            title: fake.words(5),
            warning_type: WarningType::Flood,
            severity: WarningSeverity::Warning,
            status: WarningStatus::Active,
            details: fake.paragraph(),
            location: "Kabul",
            latitude: 34.5553,
            longitude: 69.2075,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.status(WarningStatus::Draft))
    }

    pub fn expired(self) -> Self {
        self.state(|row, _| row.status(WarningStatus::Expired))
    }

    pub fn cancelled(self) -> Self {
        self.state(|row, _| row.status(WarningStatus::Cancelled))
    }
}
