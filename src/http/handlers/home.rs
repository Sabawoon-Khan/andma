use laravel::inertia::{self, Page};
use laravel::model::Relation;
use laravel::prelude::*;
use serde::Serialize;

use crate::locale::{self, Locale};
use crate::models::{DisasterType, GalleryAlbum, GalleryPhoto, Partner};

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct HomeProps {
    #[serde(flatten)]
    copy: locale::HomeCopy,
    gallery_albums: Vec<GalleryAlbum>,
    partners: Vec<Partner>,
    disaster_types: Vec<DisasterType>,
}

pub async fn show(session: Session) -> laravel::Result<Page> {
    let locale = Locale::from_session(&session);
    let gallery_albums = GalleryAlbum::query()
        .filter(GalleryAlbum::is_published())
        .order_by(GalleryAlbum::sort_order.asc())
        .order_by(GalleryAlbum::id.desc())
        .limit(4)
        .with(
            GalleryAlbum::photos.query(|photos| {
                photos
                    .filter(GalleryPhoto::is_published())
                    .order_by(GalleryPhoto::sort_order.asc())
                    .order_by(GalleryPhoto::id.asc())
                    .limit(3)
            }),
        )
        .get()
        .await?;

    let partners = Partner::query()
        .filter(Partner::published.eq(true))
        .order_by(Partner::sort_order.asc())
        .order_by(Partner::id.asc())
        .get()
        .await?;

    let disaster_types = DisasterType::query()
        .filter(DisasterType::is_published())
        .order_by(DisasterType::sort_order.asc())
        .order_by(DisasterType::id.asc())
        .limit(6)
        .get()
        .await?;

    Ok(inertia::render(
        "Home",
        HomeProps {
            copy: locale::home_copy(locale),
            gallery_albums,
            partners,
            disaster_types,
        },
    ))
}
