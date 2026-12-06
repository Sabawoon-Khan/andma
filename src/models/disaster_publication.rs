use laravel::db::Condition;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::{Timestamp, civil::Date};

use crate::models::DisasterType;

#[model]
pub struct DisasterPublication {
    pub id: u64,
    pub disaster_type_id: u64,
    pub slug: String,
    pub title_en: String,
    pub title_dr: String,
    pub title_ps: String,
    pub summary_en: Option<String>,
    pub summary_dr: Option<String>,
    pub summary_ps: Option<String>,
    pub document_url: Option<String>,
    pub published_on: Option<Date>,
    #[default]
    pub sort_order: i32,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub disaster_type: BelongsTo<DisasterType>,
}

impl DisasterPublication {
    pub fn is_published() -> Condition {
        DisasterPublication::published.eq(true)
    }
}

#[factory(DisasterPublication)]
pub struct DisasterPublicationFactory;

impl DisasterPublicationFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<DisasterPublication> {
        create!(DisasterPublication {
            disaster_type: DisasterType {
                slug: fake.unique().slug(),
                code: format!("OT{}", fake.number(10..=99)),
                title_en: fake.words(2),
                title_dr: fake.words(2),
                title_ps: fake.words(2),
                published: true,
            },
            slug: fake.unique().slug(),
            title_en: fake.words(4),
            title_dr: fake.words(4),
            title_ps: fake.words(4),
            summary_en: Some(fake.sentence()),
            summary_dr: Some(fake.sentence()),
            summary_ps: Some(fake.sentence()),
            document_url: Some("https://andma.gov.af"),
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
