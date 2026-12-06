use std::collections::HashMap;
use std::sync::LazyLock;

use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde_json::Value;

use crate::locale::{self, Locale};

static PAGES: LazyLock<HashMap<String, Value>> = LazyLock::new(|| {
    serde_json::from_str(include_str!("../../../resources/content/andma-pages.json"))
        .expect("the ANDMA content snapshot must be valid JSON")
});

pub async fn show(Params(slug): Params<String>, session: Session) -> laravel::Result<Page> {
    let page = PAGES.get(&slug).ok_or_else(|| laravel::abort(404))?;
    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render("PublicLibrary", props! { page, ui => copy.ui }))
}
