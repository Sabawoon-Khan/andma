use laravel::db::Condition;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::{Timestamp, civil::Date};

#[model]
pub struct BlogPost {
    pub id: u64,
    pub slug: String,
    pub title: String,
    pub summary: Option<String>,
    pub body: String,
    pub cover_image: Option<String>,
    pub author_name: Option<String>,
    pub category: Option<String>,
    pub published_on: Option<Date>,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl BlogPost {
    pub fn is_published() -> Condition {
        BlogPost::published.eq(true)
    }
}

#[factory(BlogPost)]
pub struct BlogPostFactory;

impl BlogPostFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<BlogPost> {
        create!(BlogPost {
            slug: fake.unique().slug(),
            title: fake.words(6),
            summary: Some(fake.sentence()),
            body: fake.paragraph(),
            author_name: Some("ANDMA Media"),
            category: Some("updates"),
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
