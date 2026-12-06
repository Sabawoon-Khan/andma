use app::models::{EmploymentType, JobOpening, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_browse_published_job_openings(app: Application) -> laravel::Result<()> {
    create!(JobOpening {
        slug: "emergency-coordinator",
        title: "Emergency Coordinator",
        department: "Emergency Operations",
        location: "Kabul",
        employment_type: EmploymentType::FullTime,
        description: "Coordinate provincial emergency response.",
        application_email: Some("careers@example.com"),
        published: true,
    })
    .await?;

    create!(JobOpening {
        slug: "draft-analyst",
        title: "Draft Analyst",
        department: "Planning",
        location: "Kabul",
        employment_type: EmploymentType::Contract,
        description: "Not visible yet.",
        published: false,
    })
    .await?;

    app.get("/careers")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Careers")
        .has_count("openings", 1)
        .equals("openings.0.slug", "emergency-coordinator")
        .equals("ui.careers", "Careers");

    app.get("/careers/emergency-coordinator")
        .await
        .assert_ok()
        .assert_inertia()
        .component("CareerShow")
        .equals("opening.title", "Emergency Coordinator")
        .equals("opening.application_email", "careers@example.com");

    app.get("/careers/draft-analyst").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn an_admin_can_publish_edit_and_delete_job_openings(app: Application) -> laravel::Result<()> {
    let admin = create!(User {
        name: "Administrator",
        email: "careers-admin@example.com",
        password: "admin-example-password",
        role: "admin",
    })
    .await?;

    app.post("/job-openings")
        .acting_as(&admin)
        .form([
            ("slug", "gis-specialist"),
            ("title", "GIS Specialist"),
            ("department", "Risk Mapping"),
            ("location", "Kabul"),
            ("employment_type", "full_time"),
            ("description", "Maintain hazard layers."),
            ("requirements", "GIS experience"),
            ("application_email", "hr@example.com"),
            ("closes_on", "2027-03-01"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/careers");

    let opening = JobOpening::first_where(JobOpening::slug.eq("gis-specialist"))
        .await?
        .unwrap();

    app.get("/dashboard/overview")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("job_openings", 1)
        .equals("job_openings.0.title", "GIS Specialist");

    let url = format!("/job-openings/{}", opening.id);

    app.put(&url)
        .acting_as(&admin)
        .form([
            ("slug", "gis-specialist"),
            ("title", "Senior GIS Specialist"),
            ("department", "Risk Mapping"),
            ("location", "Herat"),
            ("employment_type", "contract"),
            ("description", "Lead hazard mapping."),
            ("application_email", "hr@example.com"),
            ("published", "true"),
        ])
        .await
        .assert_redirect_to("/dashboard/careers");

    app.assert_database_has(
        "job_openings",
        json!({
            "id": opening.id,
            "title": "Senior GIS Specialist",
            "location": "Herat",
            "employment_type": "contract",
        }),
    )
    .await;

    app.get("/careers/gis-specialist")
        .await
        .assert_ok()
        .assert_inertia()
        .equals("opening.title", "Senior GIS Specialist");

    app.delete(&url)
        .acting_as(&admin)
        .await
        .assert_redirect_to("/dashboard/careers");
    app.assert_database_missing("job_openings", json!({ "id": opening.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn members_cannot_manage_job_openings(app: Application) -> laravel::Result<()> {
    let member = User::factory().create().await?;

    app.post("/job-openings")
        .acting_as(&member)
        .form([
            ("slug", "denied-role"),
            ("title", "Denied"),
            ("department", "HR"),
            ("location", "Kabul"),
            ("employment_type", "full_time"),
            ("description", "Should not create"),
            ("published", "true"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}
