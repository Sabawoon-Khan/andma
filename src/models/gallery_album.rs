use laravel::db::Condition;
use laravel::model::{Faker, HasMany, IntoCreate, create, factory, model};
use laravel::time::{Timestamp, civil::Date};

use crate::models::GalleryPhoto;

#[model]
pub struct GalleryAlbum {
    pub id: u64,
    pub slug: String,
    pub title: String,
    pub summary: Option<String>,
    pub cover_image: Option<String>,
    #[default]
    pub sort_order: i32,
    pub published_on: Option<Date>,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub photos: HasMany<GalleryPhoto>,
}

impl GalleryAlbum {
    pub fn is_published() -> Condition {
        GalleryAlbum::published.eq(true)
    }
}

#[factory(GalleryAlbum)]
pub struct GalleryAlbumFactory;

impl GalleryAlbumFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<GalleryAlbum> {
        create!(GalleryAlbum {
            slug: fake.unique().slug(),
            title: fake.words(4),
            summary: Some(fake.sentence()),
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
