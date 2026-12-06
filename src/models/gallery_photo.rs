use laravel::db::Condition;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::GalleryAlbum;

#[model]
pub struct GalleryPhoto {
    pub id: u64,
    pub gallery_album_id: u64,
    pub image_url: String,
    pub caption: Option<String>,
    pub alt_text: Option<String>,
    #[default]
    pub sort_order: i32,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub gallery_album: BelongsTo<GalleryAlbum>,
}

impl GalleryPhoto {
    pub fn is_published() -> Condition {
        GalleryPhoto::published.eq(true)
    }
}

#[factory(GalleryPhoto)]
pub struct GalleryPhotoFactory;

impl GalleryPhotoFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<GalleryPhoto> {
        create!(GalleryPhoto {
            gallery_album: GalleryAlbum {
                slug: fake.unique().slug(),
                title: fake.words(4),
                published: true,
            },
            image_url: "/images/gallery/photo-gallery-1.jpg",
            caption: Some(fake.sentence()),
            alt_text: Some(fake.words(3)),
            published: true,
        })
    }

    pub fn draft(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
