use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{
    accounts, announcements, blog_posts, careers, catalog_board, contact_messages, dashboard,
    directorates, disaster_reports, gallery, hazards, home, incidents, job_openings, leadership,
    locale, news, opportunities, partners, public_library, public_portal, search, session,
    site_pages, volunteer_applications, volunteers, warnings,
};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/search", search::show);
    route.get("/locale/{locale}", locale::update);
    route.get(
        "/locale/{locale}/directorates/{slug}",
        locale::update_for_directorate,
    );
    route.get("/locale/{locale}/careers/{slug}", locale::update_for_career);
    route.get(
        "/locale/{locale}/opportunities/{slug}",
        locale::update_for_opportunity,
    );
    route.get("/locale/{locale}/blogs/{slug}", locale::update_for_blog);
    route.get("/locale/{locale}/pages/{slug}", locale::update_for_page);
    route.get("/locale/{locale}/news/{slug}", locale::update_for_news);
    route.get(
        "/locale/{locale}/announcements/{slug}",
        locale::update_for_announcement,
    );
    route.get(
        "/locale/{locale}/publications/{slug}",
        locale::update_for_publication,
    );
    route.get("/locale/{locale}/gallery/{slug}", locale::update_for_gallery);
    route.get("/locale/{locale}/hazards/{slug}", locale::update_for_hazard);
    route.get("/locale/{locale}/partners/{slug}", locale::update_for_partner);
    route.get("/locale/{locale}/warnings/{slug}", locale::update_for_warning);
    route.get("/locale/{locale}/{section}", locale::update_for_section);
    route.get("/library/{slug}", public_library::show);
    route.get("/directorates/{slug}", directorates::show);
    route.get("/careers", careers::index);
    route.get("/careers/{job_opening:slug}", careers::show);
    route.get("/opportunities", opportunities::index);
    route.get("/opportunities/{opportunity:slug}", opportunities::show);
    route.get("/blogs", blog_posts::index);
    route.get("/blogs/{slug}", blog_posts::show);
    route.get("/pages", site_pages::index);
    route.get("/pages/{slug}", site_pages::show);
    route.get("/gallery", gallery::index);
    route.get("/gallery/{slug}", gallery::show);
    route.get("/hazards", hazards::index);
    route.get("/hazards/{slug}", hazards::show);
    route.get("/news", news::index);
    route.get("/news/{slug}", news::show);
    route.get("/announcements", catalog_board::announcements_index);
    route.get("/announcements/{slug}", catalog_board::announcements_show);
    route.get("/publications", catalog_board::publications_index);
    route.get("/publications/{slug}", catalog_board::publications_show);
    route.get("/partners", partners::index);
    route.get("/partners/{slug}", partners::show);
    route.get("/volunteers", volunteers::index);
    route.get("/incidents", incidents::index);
    route.get("/warnings", warnings::index);
    route.get("/warnings/{slug}", warnings::show);
    route.post("/contacts/messages", contact_messages::store);
    route.post("/contacts/disaster-reports", disaster_reports::store);
    route.post("/volunteers/applications", volunteer_applications::store);

    // Keep old /portal bookmarks working.
    route.get("/portal/library/{slug}", async |Params(slug): Params<String>| {
        Redirect::to(format!("/library/{slug}"))
    });
    route.get("/portal/{section}", async |Params(section): Params<String>| {
        Redirect::to(format!("/{section}"))
    });

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", session::create);
        route.post("/login", session::store);
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/dashboard", dashboard::home);
        route.get("/dashboard/{section}", dashboard::show);
        route.post("/logout", session::destroy);
        route.post("/announcement-listings", announcements::store);
        route.put("/announcement-listings/{announcement}", announcements::update);
        route.delete("/announcement-listings/{announcement}", announcements::destroy);
        route.post("/job-openings", job_openings::store);
        route.put("/job-openings/{job_opening}", job_openings::update);
        route.delete("/job-openings/{job_opening}", job_openings::destroy);
        route.post("/opportunity-listings", opportunities::store);
        route.put("/opportunity-listings/{opportunity}", opportunities::update);
        route.delete("/opportunity-listings/{opportunity}", opportunities::destroy);
        route.post("/blog-posts", blog_posts::store);
        route.put("/blog-posts/{blog_post}", blog_posts::update);
        route.delete("/blog-posts/{blog_post}", blog_posts::destroy);
        route.post("/site-pages", site_pages::store);
        route.put("/site-pages/{site_page}", site_pages::update);
        route.delete("/site-pages/{site_page}", site_pages::destroy);
        route.post("/gallery-albums", gallery::store);
        route.put("/gallery-albums/{gallery_album}", gallery::update);
        route.delete("/gallery-albums/{gallery_album}", gallery::destroy);
        route.post("/gallery-albums/{gallery_album}/photos", gallery::store_photo);
        route.delete("/gallery-photos/{gallery_photo}", gallery::destroy_photo);
        route.post("/disaster-types", hazards::store);
        route.put("/disaster-types/{disaster_type}", hazards::update);
        route.delete("/disaster-types/{disaster_type}", hazards::destroy);
        route.post(
            "/disaster-types/{disaster_type}/publications",
            hazards::store_publication,
        );
        route.delete(
            "/disaster-publications/{disaster_publication}",
            hazards::destroy_publication,
        );
        route.post("/partner-listings", partners::store);
        route.put("/partner-listings/{partner}", partners::update);
        route.delete("/partner-listings/{partner}", partners::destroy);
        route.post("/directorate-listings", directorates::store);
        route.put("/directorate-listings/{directorate}", directorates::update);
        route.delete("/directorate-listings/{directorate}", directorates::destroy);
        route.post("/leadership-members", leadership::store);
        route.put("/leadership-members/{leadership_member}", leadership::update);
        route.delete("/leadership-members/{leadership_member}", leadership::destroy);
        route.post("/warning-listings", warnings::store);
        route.put("/warning-listings/{warning}", warnings::update);
        route.delete("/warning-listings/{warning}", warnings::destroy);
        route.post("/accounts", accounts::store);
        route.put("/accounts/{user}/role", accounts::update);
    });

    route.get("/{section}", public_portal::show);

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
