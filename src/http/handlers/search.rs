use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::locale::{self, Locale};
use crate::news_catalog;

#[laravel::query]
pub struct SearchQuery {
    #[default]
    q: String,
}

pub async fn show(Query(query): Query<SearchQuery>, session: Session) -> Page {
    let locale = Locale::from_session(&session);
    let copy = locale::home_copy(locale);
    let q = query.q.trim().to_string();
    let news_hits = news_catalog::search_hits(locale, &q, 18);

    inertia::render(
        "Search",
        props! {
            q,
            newsHits => news_hits,
            ui => copy.ui,
        },
    )
}
