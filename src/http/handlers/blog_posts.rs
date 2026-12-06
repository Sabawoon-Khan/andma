use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::civil::Date;

use crate::locale::{self, Locale};
use crate::models::{BlogPost, User, UserPolicy};

#[laravel::input(fills = BlogPost)]
#[validate(authorize(UserPolicy::administer))]
pub struct BlogPostInput {
    #[validate(required, max_length(160), unique(BlogPost::slug, ignore = route("blog_post")))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(required, max_length(50000))]
    body: String,
    #[validate(url, max_length(500))]
    cover_image: Option<String>,
    #[validate(max_length(120))]
    author_name: Option<String>,
    #[validate(max_length(80))]
    category: Option<String>,
    published_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

#[laravel::input(fills = BlogPost)]
#[validate(authorize(UserPolicy::administer))]
pub struct NewBlogPost {
    #[validate(required, max_length(160), unique(BlogPost::slug))]
    slug: String,
    #[validate(required, max_length(200))]
    title: String,
    #[validate(max_length(500))]
    summary: Option<String>,
    #[validate(required, max_length(50000))]
    body: String,
    #[validate(url, max_length(500))]
    cover_image: Option<String>,
    #[validate(max_length(120))]
    author_name: Option<String>,
    #[validate(max_length(80))]
    category: Option<String>,
    published_on: Option<Date>,
    #[serde(default)]
    published: bool,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let posts = BlogPost::query()
        .filter(BlogPost::is_published())
        .order_by(BlogPost::published_on.desc())
        .order_by(BlogPost::id.desc())
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Blogs",
        props! { posts, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let post = BlogPost::query()
        .filter(BlogPost::slug.eq(&slug) & BlogPost::is_published())
        .first_or_fail()
        .await?;

    let related = BlogPost::query()
        .filter(BlogPost::is_published() & BlogPost::id.ne(post.id))
        .order_by(BlogPost::published_on.desc())
        .order_by(BlogPost::id.desc())
        .limit(4)
        .get()
        .await?;

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "BlogShow",
        props! { post, related, ui => copy.ui },
    ))
}

pub async fn store(Valid(input): Valid<NewBlogPost>) -> laravel::Result<Redirect> {
    create!(BlogPost { ..input }).await?;
    Ok(Redirect::to("/dashboard/blogs"))
}

pub async fn update(
    mut blog_post: BlogPost,
    Valid(input): Valid<BlogPostInput>,
) -> laravel::Result<Redirect> {
    update!(blog_post { ..input }).await?;
    Ok(Redirect::to("/dashboard/blogs"))
}

pub async fn destroy(
    user: laravel::auth::Authenticated<User>,
    blog_post: BlogPost,
) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::administer, ()).await?;
    blog_post.delete().await?;

    Ok(Redirect::to("/dashboard/blogs"))
}
