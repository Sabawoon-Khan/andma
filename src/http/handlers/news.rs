use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::locale::{self, Locale};
use crate::news_catalog;

const PER_PAGE: usize = 22;

#[laravel::query]
pub struct NewsIndexQuery {
    #[default]
    q: String,
    #[default]
    category: String,
    #[default = 1]
    #[validate(min_value(1))]
    page: u32,
}

#[derive(Serialize)]
struct NewsMeta {
    total: usize,
    page: usize,
    per_page: usize,
    last_page: usize,
    category: String,
    q: String,
    counts: serde_json::Map<String, serde_json::Value>,
}

fn normalize_category(raw: &str) -> String {
    match raw.trim() {
        "news" | "announcements" | "media" | "publications" => raw.trim().to_string(),
        _ => "all".to_string(),
    }
}

pub async fn index(
    Query(query): Query<NewsIndexQuery>,
    session: Session,
) -> laravel::Result<Page> {
    let locale = Locale::from_session(&session);
    let all = news_catalog::catalog(locale);
    let counts = news_catalog::category_counts(&all);
    let category = normalize_category(&query.category);
    let q = query.q.trim().to_string();
    let filtered = news_catalog::filter_articles(&all, &category, &q);
    let (articles, total, page, last_page) =
        news_catalog::paginate(&filtered, query.page, PER_PAGE);

    let meta = NewsMeta {
        total,
        page,
        per_page: PER_PAGE,
        last_page,
        category,
        q,
        counts,
    };
    let copy = locale::home_copy(locale);

    Ok(inertia::render(
        "News",
        props! { articles, meta, ui => copy.ui },
    ))
}

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let locale = Locale::from_session(&session);
    let articles = news_catalog::catalog(locale);
    let article = news_catalog::find_article(&articles, &slug, None)
        .cloned()
        .ok_or_else(|| laravel::abort(404))?;
    let related = news_catalog::related_articles(&articles, &slug, &article.category, 3);
    let section = match article.category.as_str() {
        "announcements" | "publications" => article.category.as_str(),
        _ => "news",
    };
    let base_path = match section {
        "announcements" => "/announcements",
        "publications" => "/publications",
        _ => "/news",
    };
    let copy = locale::home_copy(locale);

    Ok(inertia::render(
        "NewsShow",
        props! {
            article,
            related,
            ui => copy.ui,
            section,
            base_path,
        },
    ))
}
