use laravel::model::create;
use laravel::time::civil;

use crate::models::{EmploymentType, JobOpening};

pub async fn seed() -> laravel::Result<()> {
    create!(JobOpening {
        slug: "emergency-operations-coordinator",
        title: "Emergency Operations Coordinator",
        department: "Emergency Operations Center",
        location: "Kabul",
        employment_type: EmploymentType::FullTime,
        description: "Lead day-to-day coordination inside the Emergency Operations Center. You will track provincial reports, brief senior leadership, and keep partner channels clear during floods, earthquakes, and other emergencies.\n\nThis role sits at the center of ANDMA’s response cycle — from early warning through recovery — and works closely with all 34 provincial offices.",
        requirements: "• Three or more years in emergency coordination, operations, or humanitarian response\n• Clear written and spoken communication in Dari, Pashto, or English\n• Comfort working under pressure during multi-province events\n• Experience with situation reports and inter-agency liaison",
        application_email: Some("careers@andma.gov.af"),
        closes_on: Some(civil::date(2027, 3, 31)),
        published: true,
    })
    .await?;

    create!(JobOpening {
        slug: "gis-risk-mapping-specialist",
        title: "GIS & Risk Mapping Specialist",
        department: "Disaster Risk Reduction",
        location: "Kabul",
        employment_type: EmploymentType::FullTime,
        description: "Maintain and improve hazard and risk map layers used on the public portal and by provincial commissions. You will prepare flood, landslide, and drought products, keep source attribution clear, and support staff who publish official risk information.\n\nThe work blends technical mapping with public service — maps must stay accurate, dated, and easy for non-specialists to read.",
        requirements: "• Degree in GIS, geography, remote sensing, or related field\n• Hands-on experience with QGIS or ArcGIS and spatial data standards\n• Ability to document data sources and update schedules\n• Portfolio or sample maps preferred",
        application_email: Some("careers@andma.gov.af"),
        closes_on: Some(civil::date(2027, 4, 15)),
        published: true,
    })
    .await?;

    create!(JobOpening {
        slug: "provincial-preparedness-officer-herat",
        title: "Provincial Preparedness Officer",
        department: "Herat Provincial Directorate",
        location: "Herat",
        employment_type: EmploymentType::FullTime,
        description: "Support the Herat provincial office with community preparedness planning, training sessions, and local early-warning outreach. You will help families and district contacts understand what to do before floods and storms, and keep Kabul informed of local readiness gaps.\n\nThis is a field-facing role with regular travel inside Herat province.",
        requirements: "• Experience in community outreach, training, or provincial administration\n• Strong Dari and Pashto communication skills\n• Willingness to travel to districts as needed\n• Familiarity with local hazard seasons is an advantage",
        application_email: Some("careers@andma.gov.af"),
        closes_on: Some(civil::date(2027, 3, 20)),
        published: true,
    })
    .await?;

    create!(JobOpening {
        slug: "communications-content-officer",
        title: "Communications & Content Officer",
        department: "Public Information",
        location: "Kabul",
        employment_type: EmploymentType::Contract,
        description: "Write and edit clear public updates for the National Disaster Information Portal in English, Dari, and Pashto. You will turn official guidance into short, trustworthy copy for warnings, preparedness tips, and news notices — always marking demo or unavailable states correctly.\n\nAttention to tone and accuracy matters more than volume.",
        requirements: "• Proven writing and editing experience in at least two of: English, Dari, Pashto\n• Understanding of public-sector or humanitarian communication\n• Ability to work with subject-matter experts under short deadlines\n• Portfolio of published articles or campaign copy",
        application_email: Some("careers@andma.gov.af"),
        application_url: Some("https://andma.gov.af"),
        closes_on: Some(civil::date(2027, 2, 28)),
        published: true,
    })
    .await?;

    create!(JobOpening {
        slug: "mine-action-information-assistant",
        title: "Mine Action Information Assistant",
        department: "Directorate of Mine Action Coordination",
        location: "Kabul",
        employment_type: EmploymentType::Internship,
        description: "Support the mine-action information team with data entry, document filing, and public-facing summaries drawn from approved IMSMA projections. You will learn how mine-action records move from internal systems into clear public statements.\n\nThis internship is designed for early-career applicants who want practical experience in disaster and mine-action information management.",
        requirements: "• Recent graduate or final-year student in information management, statistics, or a related field\n• Careful attention to detail and data confidentiality\n• Basic spreadsheet skills\n• Interest in mine action or humanitarian information systems",
        application_email: Some("careers@andma.gov.af"),
        closes_on: Some(civil::date(2027, 5, 1)),
        published: true,
    })
    .await?;

    create!(JobOpening {
        slug: "logistics-and-warehouse-officer",
        title: "Logistics & Warehouse Officer",
        department: "Relief Logistics",
        location: "Kabul",
        employment_type: EmploymentType::Temporary,
        description: "Track emergency stock, coordinate dispatch to provincial offices, and keep warehouse records current during the flood season surge. You will work with procurement and operations so relief kits move on time and inventory stays accountable.\n\nThis temporary posting covers the peak response window.",
        requirements: "• Experience in warehouse, logistics, or supply-chain roles\n• Accurate record-keeping under time pressure\n• Ability to coordinate drivers and provincial handovers\n• Previous humanitarian logistics experience is an advantage",
        application_email: Some("careers@andma.gov.af"),
        closes_on: Some(civil::date(2027, 3, 10)),
        published: true,
    })
    .await?;

    Ok(())
}
