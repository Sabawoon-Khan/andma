use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum VolunteerInterest {
    FirstAid,
    Logistics,
    CommunityOutreach,
    Translation,
    SearchRescue,
    Communications,
    AdminSupport,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum VolunteerAvailability {
    Weekdays,
    Weekends,
    Evenings,
    OnCall,
    Flexible,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum VolunteerStatus {
    Pending,
    Accepted,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum VolunteerGender {
    Male,
    Female,
    PreferNotToSay,
}

#[model]
pub struct VolunteerApplication {
    pub id: u64,
    pub name: String,
    pub phone: String,
    pub email: Option<String>,
    pub gender: VolunteerGender,
    pub province: String,
    pub province_id: String,
    pub district: String,
    pub interest: VolunteerInterest,
    pub availability: VolunteerAvailability,
    pub languages: String,
    pub experience: Option<String>,
    pub motivation: String,
    pub status: VolunteerStatus,
    pub ip_address: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(VolunteerApplication)]
pub struct VolunteerApplicationFactory;

impl VolunteerApplicationFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<VolunteerApplication> {
        create!(VolunteerApplication {
            name: fake.name(),
            phone: "+93 70 000 0000",
            email: Some(fake.email()),
            gender: VolunteerGender::Male,
            province: "Kabul",
            province_id: "kabul",
            district: "District 1",
            interest: VolunteerInterest::CommunityOutreach,
            availability: VolunteerAvailability::Flexible,
            languages: "Dari, Pashto",
            experience: Some(fake.sentence()),
            motivation: fake.paragraph(),
            status: VolunteerStatus::Pending,
        })
    }

    pub fn accepted(self) -> Self {
        self.state(|row, _| row.status(VolunteerStatus::Accepted))
    }
}
