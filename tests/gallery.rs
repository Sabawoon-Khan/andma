use app::models::{GalleryAlbum, GalleryPhoto, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_published_gallery_albums(app: Application) -> laravel::Result<()> {
    let album = create!(GalleryAlbum {
        slug: "field-operations",
        title: "Field operations",
        summary: Some("Teams in the provinces."),
        cover_image: Some("/images/gallery/photo-field-1.jpg"),
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(album.photos() {
        image_url: "/images/gallery/photo-field-1.jpg",
        caption: Some("Field team"),
        published: true,
    })
    .await?;

    create!(GalleryAlbum {
        slug: "draft-album",
        title: "Draft album",
        published: false,
    })
    .await?;

    app.get("/gallery")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Gallery")
        .has("albums")
        .equals("albums.0.slug", "field-operations")
        .equals("ui.gallery", "Gallery")
        .missing("albums.1");

    app.get("/gallery/field-operations")
        .await
        .assert_ok()
        .assert_inertia()
        .component("GalleryShow")
        .equals("album.slug", "field-operations")
        .equals("album.title", "Field operations")
        .has("album.photos")
        .has("related");

    app.get("/gallery/draft-album").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn home_includes_published_gallery_albums(app: Application) -> laravel::Result<()> {
    create!(GalleryAlbum {
        slug: "home-gallery",
        title: "Home gallery",
        cover_image: Some("/images/gallery/photo-gallery-1.jpg"),
        sort_order: 1,
        published: true,
    })
    .await?;

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Home")
        .has("galleryAlbums")
        .equals("galleryAlbums.0.slug", "home-gallery")
        .equals("ui.gallery", "Gallery");

    Ok(())
}

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_gallery_albums(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "gallery-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/gallery-albums")
        .acting_as(&admin)
        .form([
            ("slug", "emergency-ops"),
            ("title", "Emergency ops"),
            ("summary", "EOC photos"),
            ("cover_image", "/images/gallery/hero-eoc-ops.jpg"),
            ("sort_order", "2"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/gallery");

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("gallery_albums", 1)
        .equals("gallery_albums.0.title", "Emergency ops");

    let album = GalleryAlbum::first_where(GalleryAlbum::slug.eq("emergency-ops"))
        .await?
        .unwrap();

    app.post(&format!("/gallery-albums/{}/photos", album.id))
        .acting_as(&admin)
        .form([
            ("image_url", "/images/gallery/banner-eoc.jpg"),
            ("caption", "EOC floor"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/gallery");

    app.get("/gallery/emergency-ops")
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("album.photos", 1)
        .equals("album.photos.0.caption", "EOC floor");

    let photo = GalleryPhoto::first_where(GalleryPhoto::gallery_album_id.eq(album.id))
        .await?
        .unwrap();

    app.put(&format!("/gallery-albums/{}", album.id))
        .acting_as(&admin)
        .form([
            ("slug", "emergency-ops"),
            ("title", "Updated emergency ops"),
            ("summary", "Updated summary"),
            ("cover_image", "/images/gallery/hero-eoc-ops.jpg"),
            ("sort_order", "2"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/gallery");

    app.assert_database_has(
        "gallery_albums",
        json!({
            "id": album.id,
            "title": "Updated emergency ops",
            "published": true,
        }),
    )
    .await;

    app.delete(&format!("/gallery-photos/{}", photo.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/gallery");

    app.delete(&format!("/gallery-albums/{}", album.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/gallery");

    app.assert_database_missing("gallery_albums", json!({ "id": album.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn members_cannot_manage_gallery_albums(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;

    app.post("/gallery-albums")
        .acting_as(&member)
        .form([
            ("slug", "blocked-album"),
            ("title", "Blocked album"),
            ("published", "true"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}
