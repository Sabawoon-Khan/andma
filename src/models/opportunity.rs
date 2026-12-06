use laravel::db::Condition;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::{Timestamp, civil::Date};
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum OpportunityKind {
    Procurement,
    Partnership,
    Other,
}

#[model]
pub struct Opportunity {
    pub id: u64,
    pub slug: String,
    pub kind: OpportunityKind,
    pub title: String,
    pub department: Option<String>,
    pub location: Option<String>,
    pub reference_code: Option<String>,
    pub summary: Option<String>,
    pub body: String,
    pub contact_email: Option<String>,
    pub document_url: Option<String>,
    pub closes_on: Option<Date>,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Opportunity {
    pub fn is_published() -> Condition {
        Opportunity::published.eq(true)
    }
}

#[factory(Opportunity)]
pub struct OpportunityFactory;

impl OpportunityFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Opportunity> {
        create!(Opportunity {
            slug: fake.unique().slug(),
            kind: OpportunityKind::Procurement,
            title: fake.words(5),
            department: Some("Department of Procurement"),
            location: Some("Kabul"),
            reference_code: Some(format!("ANDMA-PROC-{}", fake.number(1000..=9999))),
            summary: Some(fake.sentence()),
            body: fake.paragraph(),
            contact_email: Some(fake.email()),
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }

    pub fn partnership(self) -> Self {
        self.state(|row, _| row.kind(OpportunityKind::Partnership))
    }

    pub fn other(self) -> Self {
        self.state(|row, _| row.kind(OpportunityKind::Other))
    }
}
