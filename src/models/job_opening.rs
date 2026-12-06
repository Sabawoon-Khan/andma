use laravel::db::Condition;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::{Timestamp, civil::Date};
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum EmploymentType {
    FullTime,
    PartTime,
    Contract,
    Temporary,
    Internship,
}

#[model]
pub struct JobOpening {
    pub id: u64,
    pub slug: String,
    pub title: String,
    pub department: String,
    pub location: String,
    pub employment_type: EmploymentType,
    pub description: String,
    pub requirements: Option<String>,
    pub application_email: Option<String>,
    pub application_url: Option<String>,
    pub closes_on: Option<Date>,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl JobOpening {
    pub fn is_published() -> Condition {
        JobOpening::published.eq(true)
    }
}

#[factory(JobOpening)]
pub struct JobOpeningFactory;

impl JobOpeningFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<JobOpening> {
        create!(JobOpening {
            slug: fake.unique().slug(),
            title: fake.words(4),
            department: "Human Resources",
            location: "Kabul",
            employment_type: EmploymentType::FullTime,
            description: fake.paragraph(),
            requirements: Some(fake.sentence()),
            application_email: Some(fake.email()),
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }

    pub fn closed(self) -> Self {
        self.state(|row, fake| row.closes_on(Some(fake.past_date(30.days()))))
    }
}
