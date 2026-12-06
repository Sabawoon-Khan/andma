use laravel::db::Condition;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

#[model]
pub struct SitePage {
    pub id: u64,
    pub slug: String,
    pub title: String,
    pub summary: Option<String>,
    pub body: String,
    #[default]
    pub sort_order: i32,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl SitePage {
    pub fn is_published() -> Condition {
        SitePage::published.eq(true)
    }
}

#[factory(SitePage)]
pub struct SitePageFactory;

impl SitePageFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<SitePage> {
        create!(SitePage {
            slug: fake.unique().slug(),
            title: fake.words(4),
            summary: Some(fake.sentence()),
            body: fake.paragraph(),
            sort_order: 0,
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
