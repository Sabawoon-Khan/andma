use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum DirectorateKind {
    Central,
    Provincial,
}

#[model]
pub struct Directorate {
    pub id: u64,
    pub kind: DirectorateKind,
    pub slug: String,
    pub name_en: String,
    pub name_dr: String,
    pub name_ps: String,
    pub summary_en: Option<String>,
    pub summary_dr: Option<String>,
    pub summary_ps: Option<String>,
    pub body_en: Option<String>,
    pub body_dr: Option<String>,
    pub body_ps: Option<String>,
    pub phone: Option<String>,
    pub email: Option<String>,
    #[default]
    pub sort_order: i32,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(Directorate)]
pub struct DirectorateFactory;

impl DirectorateFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Directorate> {
        create!(Directorate {
            kind: DirectorateKind::Central,
            slug: fake.unique().slug(),
            name_en: fake.words(3),
            name_dr: fake.words(3),
            name_ps: fake.words(3),
            summary_en: Some(fake.sentence()),
            summary_dr: Some(fake.sentence()),
            summary_ps: Some(fake.sentence()),
            body_en: Some(fake.sentence()),
            body_dr: Some(fake.sentence()),
            body_ps: Some(fake.sentence()),
            sort_order: 0,
            published: true,
        })
    }

    pub fn provincial(self) -> Self {
        self.state(|row, _| row.kind(DirectorateKind::Provincial))
    }

    pub fn unpublished(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
