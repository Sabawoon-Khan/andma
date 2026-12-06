use laravel::model::create;

use crate::models::{Opportunity, OpportunityKind};

pub async fn seed() -> laravel::Result<()> {
    create!(Opportunity {
        slug: "retaining-wall-construction-tender",
        kind: OpportunityKind::Procurement,
        title: "Retaining wall construction tender",
        department: Some("Department of Procurement"),
        location: Some("Parwan"),
        reference_code: Some("ANDMA-PROC-2026-01"),
        summary: Some(
            "Invite qualified contractors to bid on a retaining wall protecting flood-prone communities.",
        ),
        body: "ANDMA invites sealed bids for the construction of a retaining wall in Parwan province. Interested companies should review the tender package and submit complete proposals before the closing date.",
        contact_email: Some("procurement@andma.gov.af"),
        published: true,
    })
    .await?;

    create!(Opportunity {
        slug: "emergency-relief-supplies-tender",
        kind: OpportunityKind::Procurement,
        title: "Emergency relief supplies tender",
        department: Some("Department of Procurement"),
        location: Some("Kabul"),
        reference_code: Some("ANDMA-PROC-2026-02"),
        summary: Some(
            "Procurement of emergency kits for households affected by seasonal floods.",
        ),
        body: "This tender covers the supply of emergency relief kits for distribution through provincial offices. Bidders must demonstrate warehouse capacity and delivery readiness.",
        contact_email: Some("procurement@andma.gov.af"),
        published: true,
    })
    .await?;

    create!(Opportunity {
        slug: "humanitarian-partner-coordination",
        kind: OpportunityKind::Partnership,
        title: "Call for humanitarian coordination partners",
        department: Some("Directorate of Emergency Operations Center"),
        location: Some("Nationwide"),
        summary: Some(
            "ANDMA seeks organizations ready to coordinate preparedness and response support.",
        ),
        body: "Partner organizations with experience in emergency coordination, logistics, or community preparedness are invited to express interest. Selected partners will work with provincial offices under approved coordination arrangements.",
        contact_email: Some("partnerships@andma.gov.af"),
        published: true,
    })
    .await?;

    create!(Opportunity {
        slug: "community-preparedness-training-support",
        kind: OpportunityKind::Other,
        title: "Community preparedness training support",
        department: Some("Directorate of Planning and International Relations"),
        location: Some("Kabul"),
        summary: Some(
            "Support for training materials and facilitators for provincial preparedness sessions.",
        ),
        body: "ANDMA is collecting expressions of interest from organizations that can support community preparedness training. Responses should describe facilitation capacity, language coverage, and proposed timelines.",
        contact_email: Some("preparedness@andma.gov.af"),
        published: true,
    })
    .await?;

    Ok(())
}
