use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::civil::Date;

use crate::locale::{self, Locale};
use crate::models::{GalleryAlbum, GalleryPhoto, User, UserPolicy};

#[laravel::input(fills = GalleryAlbum)]
#[validate(authorize(UserPolicy::administer))]
pub struct GalleryAlbumInput {
    #[validate(required, max_length(160), unique(GalleryAlbum::slug, ignore = route("gallery_album")))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(max_length(500))]
    cover_image: Option<String>,
    #[serde(default)]
    sort_order: i32,
    published_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = GalleryAlbum)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewGalleryAlbum {
    #[validate(required, max_length(160), unique(GalleryAlbum::slug))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(max_length(500))]
    cover_image: Option<String>,
    #[serde(default)]
    sort_order: i32,
    published_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = GalleryPhoto)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewGalleryPhoto {
    #[validate(required, max_length(500))]
    image_url: String,
    #[validate(max_length(240))]
    caption: Option<String>,
    #[validate(max_length(240))]
    alt_text: Option<String>,
    #[serde(default)]
    sort_order: i32,
    #[serde(default = "default_published")]
    published: bool,
}

fn default_published() -> bool {
    true
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let albums = GalleryAlbum::query()
        .filter(GalleryAlbum::is_published())
        .order_by(GalleryAlbum::sort_order.asc())
        .order_by(GalleryAlbum::published_on.desc())
        .order_by(GalleryAlbum::id.desc())
        .with_count(GalleryAlbum::photos.query(|photos| {
            photos.filter(GalleryPhoto::is_published())
        }))
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Gallery",
        props! { albums, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let album = GalleryAlbum::query()
        .filter(GalleryAlbum::slug.eq(&slug) & GalleryAlbum::is_published())
        .with(
            GalleryAlbum::photos.query(|photos| {
                photos
                    .filter(GalleryPhoto::is_published())
                    .order_by(GalleryPhoto::sort_order.asc())
                    .order_by(GalleryPhoto::id.asc())
            }),
        )
        .first_or_fail()
        .await?;

    let related = GalleryAlbum::query()
        .filter(GalleryAlbum::is_published() & GalleryAlbum::id.ne(album.id))
        .order_by(GalleryAlbum::sort_order.asc())
        .order_by(GalleryAlbum::id.desc())
        .limit(4)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "GalleryShow",
        props! { album, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewGalleryAlbum>) -> laravel::Result<Redirect> {
    create!(GalleryAlbum { ..input }).await?;
    Ok(Redirect::to("/dashboard/gallery"))
}

pub async fn update(
    mut gallery_album: GalleryAlbum,
    Valid(input): Valid<GalleryAlbumInput>,
) -> laravel::Result<Redirect> {
    update!(gallery_album { ..input }).await?;
    Ok(Redirect::to("/dashboard/gallery"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    gallery_album: GalleryAlbum,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    gallery_album.delete().await?;

    Ok(Redirect::to("/dashboard/gallery"))
}

pub async fn store_photo(
    gallery_album: GalleryAlbum,
    Valid(input): Valid<NewGalleryPhoto>,
) -> laravel::Result<Redirect> {
    create!(gallery_album.photos() { ..input }).await?;
    Ok(Redirect::to("/dashboard/gallery"))
}

pub async fn destroy_photo(
    user: laravel::auth::Authenticated<User>,
    gallery_photo: GalleryPhoto,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    gallery_photo.delete().await?;

    Ok(Redirect::to("/dashboard/gallery"))
}
