use laravel::model::create;

use crate::models::BlogPost;

pub async fn seed() -> laravel::Result<()> {
    create!(BlogPost {
        slug: "preparedness-starts-at-home",
        title: "Preparedness starts at home",
        summary: Some(
            "Simple steps families can take before the next flood season to protect people and property.",
        ),
        body: "Household preparedness reduces harm when hazards strike. Families should agree an evacuation route, pack a small emergency kit, and keep important documents in a waterproof bag.\n\nProvincial offices can help communities understand local risks and the nearest safe gathering points. Share official warnings from ANDMA and follow guidance from local authorities.",
        author_name: Some("ANDMA Media"),
        category: Some("preparedness"),
        published: true,
    })
    .await?;

    create!(BlogPost {
        slug: "how-early-warnings-reach-communities",
        title: "How early warnings reach communities",
        summary: Some(
            "From national coordination to provincial offices, clear warnings help people act in time.",
        ),
        body: "Early warnings only protect lives when they arrive in time and in language people understand. ANDMA works with provincial offices to share severity, location, and practical next steps.\n\nAlways check the official portal for the latest alerts, and treat unverified social posts with caution until they are confirmed by ANDMA.",
        author_name: Some("Directorate of Emergency Operations Center"),
        category: Some("warnings"),
        published: true,
    })
    .await?;

    create!(BlogPost {
        slug: "draft-community-stories",
        title: "Draft community stories",
        summary: Some("Internal draft for Media review."),
        body: "This draft is not ready for the public site.",
        author_name: Some("ANDMA Media"),
        category: Some("updates"),
        published: false,
    })
    .await?;

    Ok(())
}
