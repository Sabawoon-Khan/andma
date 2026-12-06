use app::models::{LeadershipMember, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_leadership_members(
    app: Application,
) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "leadership-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/leadership-members")
        .acting_as(&admin)
        .form([
            ("slug", "director-general"),
            ("name_en", "Director General"),
            ("name_dr", "رئیس عمومی"),
            ("name_ps", "لوی رییس"),
            ("title_en", "Director General"),
            ("title_dr", "رئیس عمومی"),
            ("title_ps", "لوی رییس"),
            ("bio_en", "Leads ANDMA."),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/leadership");

    let member = LeadershipMember::first_where(LeadershipMember::slug.eq("director-general"))
        .await?
        .unwrap();

    app.put(&format!("/leadership-members/{}", member.id))
        .acting_as(&admin)
        .form([
            ("slug", "director-general"),
            ("name_en", "Updated Director General"),
            ("name_dr", "رئیس عمومی"),
            ("name_ps", "لوی رییس"),
            ("title_en", "Director General"),
            ("title_dr", "رئیس عمومی"),
            ("title_ps", "لوی رییس"),
            ("bio_en", "Updated biography."),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/leadership");

    app.assert_database_has(
        "leadership_members",
        json!({
            "id": member.id,
            "name_en": "Updated Director General",
            "published": true,
        }),
    )
    .await;

    app.delete(&format!("/leadership-members/{}", member.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/leadership");

    app.assert_database_missing("leadership_members", json!({ "id": member.id }))
        .await;

    Ok(())
}
