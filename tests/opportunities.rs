use app::models::{Opportunity, OpportunityKind, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_published_opportunities(app: Application) -> laravel::Result<()> {
    create!(Opportunity {
        slug: "retaining-wall-tender",
        kind: OpportunityKind::Procurement,
        title: "Retaining wall construction tender",
        department: Some("Department of Procurement"),
        location: Some("Parwan"),
        reference_code: Some("ANDMA-PROC-2026-01"),
        summary: Some("Invite bids for a retaining wall in Parwan province."),
        body: "ANDMA invites qualified contractors to submit bids.",
        contact_email: Some("procurement@example.com"),
        published: true,
    })
    .await?;

    create!(Opportunity {
        slug: "draft-partnership",
        kind: OpportunityKind::Partnership,
        title: "Draft partnership notice",
        body: "Not ready for the public.",
        published: false,
    })
    .await?;

    app.get("/opportunities")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Opportunities")
        .has("opportunities")
        .equals("opportunities.0.slug", "retaining-wall-tender")
        .equals("opportunities.0.kind", "procurement")
        .equals("ui.opportunities", "Opportunities")
        .missing("opportunities.1");

    app.get("/opportunities/retaining-wall-tender")
        .await
        .assert_ok()
        .assert_inertia()
        .component("OpportunityShow")
        .equals("opportunity.slug", "retaining-wall-tender")
        .equals("opportunity.contact_email", "procurement@example.com");

    app.get("/opportunities/draft-partnership")
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_opportunities(
    app: Application,
) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "opportunities-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/opportunity-listings")
        .acting_as(&admin)
        .form([
            ("slug", "flood-relief-supplies"),
            ("kind", "procurement"),
            ("title", "Flood relief supplies tender"),
            ("department", "Department of Procurement"),
            ("location", "Kabul"),
            ("reference_code", "ANDMA-PROC-2026-02"),
            ("summary", "Supply kits for flood-affected households."),
            ("body", "Submit bids by the closing date."),
            ("contact_email", "procurement@andma.gov.af"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/opportunities");

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("opportunities", 1)
        .equals("opportunities.0.title", "Flood relief supplies tender");

    let listing = Opportunity::first_where(Opportunity::slug.eq("flood-relief-supplies"))
        .await?
        .unwrap();

    app.put(&format!("/opportunity-listings/{}", listing.id))
        .acting_as(&admin)
        .form([
            ("slug", "flood-relief-supplies"),
            ("kind", "procurement"),
            ("title", "Emergency flood relief supplies tender"),
            ("department", "Department of Procurement"),
            ("location", "Kabul"),
            ("reference_code", "ANDMA-PROC-2026-02"),
            ("summary", "Updated summary for suppliers."),
            ("body", "Updated tender details."),
            ("contact_email", "procurement@andma.gov.af"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/opportunities");

    app.assert_database_has(
        "opportunities",
        json!({
            "id": listing.id,
            "title": "Emergency flood relief supplies tender",
            "published": true,
        }),
    )
    .await;

    app.get("/opportunities/flood-relief-supplies")
        .await
        .assert_ok()
        .assert_inertia()
        .equals("opportunity.title", "Emergency flood relief supplies tender");

    app.delete(&format!("/opportunity-listings/{}", listing.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/opportunities");

    app.assert_database_missing("opportunities", json!({ "id": listing.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn members_cannot_manage_opportunities(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;

    app.post("/opportunity-listings")
        .acting_as(&member)
        .form([
            ("slug", "blocked-tender"),
            ("kind", "procurement"),
            ("title", "Blocked tender"),
            ("body", "Should not be created."),
            ("published", "true"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn locale_switch_keeps_opportunity_detail_page(app: Application) -> laravel::Result<()> {
    create!(Opportunity {
        slug: "culvert-construction",
        kind: OpportunityKind::Procurement,
        title: "Culvert construction project",
        body: "Construction of culverts in flood-prone districts.",
        published: true,
    })
    .await?;

    let switched = app.get("/locale/ps/opportunities/culvert-construction").await;
    switched.assert_redirect_to("/opportunities/culvert-construction");

    app.get("/opportunities/culvert-construction")
        .with_cookies_from(&switched)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("locale", "ps")
        .equals("opportunity.slug", "culvert-construction");

    Ok(())
}
