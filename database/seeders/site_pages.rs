use laravel::model::create;

use crate::models::SitePage;

pub async fn seed() -> laravel::Result<()> {
    create!(SitePage {
        slug: "mandate",
        title: "Mandate",
        summary: Some(
            "ANDMA coordinates national disaster preparedness, response, and recovery across Afghanistan.",
        ),
        body: "The Afghanistan National Disaster Management Authority leads coordination for disaster risk reduction, early warning, emergency response, and recovery support.\n\nPublic information on this portal helps families find official warnings, preparedness guidance, and the right contacts when help is needed.",
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(SitePage {
        slug: "how-to-report",
        title: "How to report a disaster",
        summary: Some(
            "Use official channels so provincial teams receive clear, actionable information.",
        ),
        body: "If you are reporting a disaster, include the province, location, hazard type, and what people need most.\n\nUse the disaster reporting form on the contacts page when possible. For life-threatening emergencies, contact local emergency responders first.",
        sort_order: 2,
        published: true,
    })
    .await?;

    create!(SitePage {
        slug: "draft-internal-guidance",
        title: "Draft internal guidance",
        summary: Some("Not published."),
        body: "Staff-only draft page.",
        sort_order: 99,
        published: false,
    })
    .await?;

    Ok(())
}
