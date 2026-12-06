use app::models::{BlogPost, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_published_blog_posts(app: Application) -> laravel::Result<()> {
    create!(BlogPost {
        slug: "preparedness-starts-at-home",
        title: "Preparedness starts at home",
        summary: Some("Simple household steps before flood season."),
        body: "Families should pack an emergency kit.",
        author_name: Some("ANDMA Media"),
        category: Some("preparedness"),
        published: true,
    })
    .await?;

    create!(BlogPost {
        slug: "draft-community-stories",
        title: "Draft community stories",
        body: "Not ready for the public.",
        published: false,
    })
    .await?;

    app.get("/blogs")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Blogs")
        .has("posts")
        .equals("posts.0.slug", "preparedness-starts-at-home")
        .equals("ui.blogs", "Blogs")
        .missing("posts.1");

    app.get("/blogs/preparedness-starts-at-home")
        .await
        .assert_ok()
        .assert_inertia()
        .component("BlogShow")
        .equals("post.slug", "preparedness-starts-at-home")
        .equals("post.author_name", "ANDMA Media");

    app.get("/blogs/draft-community-stories")
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_blog_posts(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "blogs-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/blog-posts")
        .acting_as(&admin)
        .form([
            ("slug", "early-warning-basics"),
            ("title", "Early warning basics"),
            ("summary", "How warnings reach communities."),
            ("body", "Share official alerts quickly."),
            ("author_name", "ANDMA Media"),
            ("category", "warnings"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/blogs");

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("blog_posts", 1)
        .equals("blog_posts.0.title", "Early warning basics");

    let post = BlogPost::first_where(BlogPost::slug.eq("early-warning-basics"))
        .await?
        .unwrap();

    app.put(&format!("/blog-posts/{}", post.id))
        .acting_as(&admin)
        .form([
            ("slug", "early-warning-basics"),
            ("title", "Updated early warning basics"),
            ("summary", "Updated summary."),
            ("body", "Updated body."),
            ("author_name", "ANDMA Media"),
            ("category", "warnings"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/blogs");

    app.assert_database_has(
        "blog_posts",
        json!({
            "id": post.id,
            "title": "Updated early warning basics",
            "published": true,
        }),
    )
    .await;

    app.get("/blogs/early-warning-basics")
        .await
        .assert_ok()
        .assert_inertia()
        .equals("post.title", "Updated early warning basics");

    app.delete(&format!("/blog-posts/{}", post.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/blogs");

    app.assert_database_missing("blog_posts", json!({ "id": post.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn members_cannot_manage_blog_posts(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;

    app.post("/blog-posts")
        .acting_as(&member)
        .form([
            ("slug", "blocked-post"),
            ("title", "Blocked post"),
            ("body", "Should not be created."),
            ("published", "true"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}
