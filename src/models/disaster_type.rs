use laravel::db::Condition;
use laravel::model::{Faker, HasMany, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::DisasterPublication;

#[model]
pub struct DisasterType {
    pub id: u64,
    pub slug: String,
    pub code: String,
    pub title_en: String,
    pub title_dr: String,
    pub title_ps: String,
    pub summary_en: Option<String>,
    pub summary_dr: Option<String>,
    pub summary_ps: Option<String>,
    pub body_en: Option<String>,
    pub body_dr: Option<String>,
    pub body_ps: Option<String>,
    pub before_en: Option<String>,
    pub before_dr: Option<String>,
    pub before_ps: Option<String>,
    pub during_en: Option<String>,
    pub during_dr: Option<String>,
    pub during_ps: Option<String>,
    pub after_en: Option<String>,
    pub after_dr: Option<String>,
    pub after_ps: Option<String>,
    pub cover_image: Option<String>,
    pub icon: Option<String>,
    #[default]
    pub sort_order: i32,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub publications: HasMany<DisasterPublication>,
}

impl DisasterType {
    pub fn is_published() -> Condition {
        DisasterType::published.eq(true)
    }
}

#[factory(DisasterType)]
pub struct DisasterTypeFactory;

impl DisasterTypeFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<DisasterType> {
        create!(DisasterType {
            slug: fake.unique().slug(),
            code: format!("OT{}", fake.number(10..=99)),
            title_en: fake.words(2),
            title_dr: fake.words(2),
            title_ps: fake.words(2),
            summary_en: Some(fake.sentence()),
            summary_dr: Some(fake.sentence()),
            summary_ps: Some(fake.sentence()),
            body_en: Some(fake.paragraph()),
            body_dr: Some(fake.paragraph()),
            body_ps: Some(fake.paragraph()),
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
