use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

#[model]
pub struct LeadershipMember {
    pub id: u64,
    pub parent_id: Option<u64>,
    pub slug: String,
    pub name_en: String,
    pub name_dr: String,
    pub name_ps: String,
    pub title_en: String,
    pub title_dr: String,
    pub title_ps: String,
    pub photo_url: Option<String>,
    pub bio_en: Option<String>,
    pub bio_dr: Option<String>,
    pub bio_ps: Option<String>,
    #[default]
    pub sort_order: i32,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(LeadershipMember)]
pub struct LeadershipMemberFactory;

impl LeadershipMemberFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<LeadershipMember> {
        create!(LeadershipMember {
            parent_id: None,
            slug: fake.unique().slug(),
            name_en: fake.words(3),
            name_dr: fake.words(3),
            name_ps: fake.words(3),
            title_en: fake.words(4),
            title_dr: fake.words(4),
            title_ps: fake.words(4),
            photo_url: None,
            bio_en: Some(fake.sentence()),
            bio_dr: Some(fake.sentence()),
            bio_ps: Some(fake.sentence()),
            sort_order: 0,
            published: true,
        })
    }

    pub fn unpublished(self) -> Self {
        self.state(|row, _| row.published(false))
    }

    pub fn under(self, parent_id: u64) -> Self {
        self.state(move |row, _| row.parent_id(Some(parent_id)))
    }
}
