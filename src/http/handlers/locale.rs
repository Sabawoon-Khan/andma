use laravel::prelude::*;

use crate::locale::Locale;

pub async fn update(Params(locale): Params<Locale>, session: Session) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to("/")
}

pub async fn update_for_section(
    Params((locale, section)): Params<(Locale, String)>,
    session: Session,
) -> laravel::Result<Redirect> {
    if !super::public_portal::is_section(&section) {
        return Err(laravel::abort(404).into());
    }

    session.put(Locale::SESSION_KEY, locale);
    Ok(Redirect::to(format!("/{section}")))
}

pub async fn update_for_directorate(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/directorates/{slug}"))
}

pub async fn update_for_career(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/careers/{slug}"))
}

pub async fn update_for_opportunity(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/opportunities/{slug}"))
}

pub async fn update_for_blog(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/blogs/{slug}"))
}

pub async fn update_for_page(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/pages/{slug}"))
}

pub async fn update_for_news(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/news/{slug}"))
}

pub async fn update_for_announcement(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/announcements/{slug}"))
}

pub async fn update_for_publication(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/publications/{slug}"))
}

pub async fn update_for_partner(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/partners/{slug}"))
}

pub async fn update_for_gallery(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/gallery/{slug}"))
}

pub async fn update_for_hazard(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/hazards/{slug}"))
}

pub async fn update_for_warning(
    Params((locale, slug)): Params<(Locale, String)>,
    session: Session,
) -> Redirect {
    session.put(Locale::SESSION_KEY, locale);
    Redirect::to(format!("/warnings/{slug}"))
}
