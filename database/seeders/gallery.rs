use laravel::model::create;

use crate::models::GalleryAlbum;

pub async fn seed() -> laravel::Result<()> {
    let field = create!(GalleryAlbum {
        slug: "field-operations",
        title: "Field operations",
        summary: Some(
            "ANDMA teams coordinating response, assessments, and community support across provinces.",
        ),
        cover_image: Some("/images/gallery/photo-field-1.jpg"),
        sort_order: 1,
        published: true,
    })
    .await?;

    for (index, (image, caption)) in [
        (
            "/images/gallery/photo-field-1.jpg",
            "Provincial field coordination",
        ),
        (
            "/images/gallery/photo-field-2.jpg",
            "Community outreach during response",
        ),
        (
            "/images/gallery/photo-field-3.jpg",
            "Assessment teams on site",
        ),
        (
            "/images/gallery/photo-field-4.jpg",
            "Support for affected households",
        ),
        (
            "/images/gallery/andma-field.jpg",
            "ANDMA field presence",
        ),
        (
            "/images/gallery/photo-aid-1.jpg",
            "Relief distribution",
        ),
    ]
    .into_iter()
    .enumerate()
    {
        create!(field.photos() {
            image_url: image,
            caption: Some(caption),
            alt_text: Some(caption),
            sort_order: index as i32 + 1,
            published: true,
        })
        .await?;
    }

    let eoc = create!(GalleryAlbum {
        slug: "emergency-operations",
        title: "Emergency operations",
        summary: Some(
            "Inside the Emergency Operations Center and national coordination for active incidents.",
        ),
        cover_image: Some("/images/gallery/hero-eoc-ops.jpg"),
        sort_order: 2,
        published: true,
    })
    .await?;

    for (index, (image, caption)) in [
        (
            "/images/gallery/hero-eoc-ops.jpg",
            "Emergency Operations Center",
        ),
        (
            "/images/gallery/banner-eoc.jpg",
            "National incident coordination",
        ),
        (
            "/images/gallery/photo-hq.jpg",
            "Headquarters briefings",
        ),
        (
            "/images/gallery/photo-aid-2.jpg",
            "Partner coordination",
        ),
        (
            "/images/gallery/photo-aid-3.jpg",
            "Rapid response planning",
        ),
    ]
    .into_iter()
    .enumerate()
    {
        create!(eoc.photos() {
            image_url: image,
            caption: Some(caption),
            alt_text: Some(caption),
            sort_order: index as i32 + 1,
            published: true,
        })
        .await?;
    }

    let mine = create!(GalleryAlbum {
        slug: "mine-action",
        title: "Mine action",
        summary: Some(
            "Coordination and awareness work supporting safer communities around explosive hazards.",
        ),
        cover_image: Some("/images/gallery/hero-mine-field.jpg"),
        sort_order: 3,
        published: true,
    })
    .await?;

    for (index, (image, caption)) in [
        (
            "/images/gallery/hero-mine-field.jpg",
            "Mine action field work",
        ),
        (
            "/images/gallery/photo-aid-4.jpg",
            "Community safety awareness",
        ),
        (
            "/images/gallery/photo-aid-5.jpg",
            "Clearance coordination",
        ),
        (
            "/images/gallery/photo-2026-1.jpg",
            "Provincial mine-action engagement",
        ),
    ]
    .into_iter()
    .enumerate()
    {
        create!(mine.photos() {
            image_url: image,
            caption: Some(caption),
            alt_text: Some(caption),
            sort_order: index as i32 + 1,
            published: true,
        })
        .await?;
    }

    let recovery = create!(GalleryAlbum {
        slug: "recovery-and-reconstruction",
        title: "Recovery and reconstruction",
        summary: Some(
            "Projects and visits supporting communities as they rebuild after disaster.",
        ),
        cover_image: Some("/images/gallery/photo-gallery-1.jpg"),
        sort_order: 4,
        published: true,
    })
    .await?;

    for (index, (image, caption)) in [
        (
            "/images/gallery/photo-gallery-1.jpg",
            "Recovery project visit",
        ),
        (
            "/images/gallery/photo-gallery-2.jpg",
            "Community reconstruction",
        ),
        (
            "/images/gallery/banner-portal.jpg",
            "Official engagement",
        ),
        (
            "/images/gallery/hero-andma-building.jpg",
            "ANDMA facilities",
        ),
        (
            "/images/gallery/photo-2026-2.jpg",
            "Local recovery progress",
        ),
        (
            "/images/gallery/photo-aid-6.jpg",
            "Support for returning families",
        ),
    ]
    .into_iter()
    .enumerate()
    {
        create!(recovery.photos() {
            image_url: image,
            caption: Some(caption),
            alt_text: Some(caption),
            sort_order: index as i32 + 1,
            published: true,
        })
        .await?;
    }

    create!(GalleryAlbum {
        slug: "draft-internal-review",
        title: "Draft internal review",
        summary: Some("Not ready for the public gallery."),
        cover_image: Some("/images/gallery/photo-2026-3.jpg"),
        sort_order: 99,
        published: false,
    })
    .await?;

    Ok(())
}
