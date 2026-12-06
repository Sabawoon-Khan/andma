use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::locale::{self, Locale};
use crate::news_catalog;

const PER_PAGE: usize = 22;

#[laravel::query]
pub struct CatalogBoardQuery {
    #[default]
    q: String,
    #[default = 1]
    #[validate(min_value(1))]
    page: u32,
}

#[derive(Serialize)]
struct CatalogMeta {
    total: usize,
    page: usize,
    per_page: usize,
    last_page: usize,
    category: String,
    q: String,
}

async fn index_for(
    category: &'static str,
    component: &'static str,
    query: CatalogBoardQuery,
    session: Session,
) -> laravel::Result<Page> {
    let locale = Locale::from_session(&session);
    let all = news_catalog::catalog(locale);
    let q = query.q.trim().to_string();
    let filtered = news_catalog::filter_articles(&all, category, &q);
    let (articles, total, page, last_page) =
        news_catalog::paginate(&filtered, query.page, PER_PAGE);

    let meta = CatalogMeta {
        total,
        page,
        per_page: PER_PAGE,
        last_page,
        category: category.into(),
        q,
    };
    let copy = locale::home_copy(locale);

    Ok(inertia::render(
        component,
        props! { articles, meta, ui => copy.ui },
    ))
}

async fn show_for(
    category: &'static str,
    base_path: &'static str,
    slug: String,
    session: Session,
) -> laravel::Result<Page> {
    let locale = Locale::from_session(&session);
    let articles = news_catalog::catalog(locale);
    let article = news_catalog::find_article(&articles, &slug, Some(category))
        .cloned()
        .ok_or_else(|| laravel::abort(404))?;
    let related = news_catalog::related_articles(&articles, &slug, category, 3);
    let copy = locale::home_copy(locale);

    Ok(inertia::render(
        "NewsShow",
        props! {
            article,
            related,
            ui => copy.ui,
            section => category,
            base_path,
        },
    ))
}

pub async fn announcements_index(
    Query(query): Query<CatalogBoardQuery>,
    session: Session,
) -> laravel::Result<Page> {
    index_for("announcements", "Announcements", query, session).await
}

pub async fn announcements_show(
    Params(slug): Params<String>,
    session: Session,
) -> laravel::Result<Page> {
    show_for("announcements", "/announcements", slug, session).await
}

pub async fn publications_index(
    Query(query): Query<CatalogBoardQuery>,
    session: Session,
) -> laravel::Result<Page> {
    index_for("publications", "Publications", query, session).await
}

pub async fn publications_show(
    Params(slug): Params<String>,
    session: Session,
) -> laravel::Result<Page> {
    show_for("publications", "/publications", slug, session).await
}
