use laravel::model::create;

use crate::models::{
    VolunteerApplication, VolunteerAvailability, VolunteerGender, VolunteerInterest,
    VolunteerStatus,
};
use crate::volunteer_provinces::{self, ProvinceDef};

struct SeedRow {
    province_id: &'static str,
    volunteers: u8,
    pending: u8,
    interest: VolunteerInterest,
}

const ROWS: &[SeedRow] = &[
    SeedRow { province_id: "kabul", volunteers: 28, pending: 4, interest: VolunteerInterest::Communications },
    SeedRow { province_id: "hirat", volunteers: 18, pending: 3, interest: VolunteerInterest::Logistics },
    SeedRow { province_id: "balkh", volunteers: 16, pending: 2, interest: VolunteerInterest::FirstAid },
    SeedRow { province_id: "nangarhar", volunteers: 14, pending: 3, interest: VolunteerInterest::CommunityOutreach },
    SeedRow { province_id: "kandahar", volunteers: 12, pending: 2, interest: VolunteerInterest::SearchRescue },
    SeedRow { province_id: "kunduz", volunteers: 9, pending: 1, interest: VolunteerInterest::FirstAid },
    SeedRow { province_id: "bamyan", volunteers: 8, pending: 1, interest: VolunteerInterest::Translation },
    SeedRow { province_id: "parwan", volunteers: 7, pending: 1, interest: VolunteerInterest::CommunityOutreach },
    SeedRow { province_id: "takhar", volunteers: 7, pending: 0, interest: VolunteerInterest::Logistics },
    SeedRow { province_id: "badakhshan", volunteers: 6, pending: 1, interest: VolunteerInterest::SearchRescue },
    SeedRow { province_id: "ghazni", volunteers: 6, pending: 1, interest: VolunteerInterest::AdminSupport },
    SeedRow { province_id: "paktya", volunteers: 5, pending: 1, interest: VolunteerInterest::FirstAid },
    SeedRow { province_id: "hilmand", volunteers: 5, pending: 0, interest: VolunteerInterest::Logistics },
    SeedRow { province_id: "faryab", volunteers: 5, pending: 1, interest: VolunteerInterest::CommunityOutreach },
    SeedRow { province_id: "baghlan", volunteers: 5, pending: 0, interest: VolunteerInterest::Translation },
    SeedRow { province_id: "laghman", volunteers: 4, pending: 1, interest: VolunteerInterest::Communications },
    SeedRow { province_id: "logar", volunteers: 4, pending: 0, interest: VolunteerInterest::AdminSupport },
    SeedRow { province_id: "kapisa", volunteers: 4, pending: 0, interest: VolunteerInterest::FirstAid },
    SeedRow { province_id: "khost", volunteers: 4, pending: 1, interest: VolunteerInterest::SearchRescue },
    SeedRow { province_id: "jawzjan", volunteers: 3, pending: 0, interest: VolunteerInterest::Logistics },
    SeedRow { province_id: "samangan", volunteers: 3, pending: 0, interest: VolunteerInterest::CommunityOutreach },
    SeedRow { province_id: "saripul", volunteers: 3, pending: 1, interest: VolunteerInterest::Translation },
    SeedRow { province_id: "farah", volunteers: 3, pending: 0, interest: VolunteerInterest::FirstAid },
    SeedRow { province_id: "ghor", volunteers: 3, pending: 0, interest: VolunteerInterest::CommunityOutreach },
    SeedRow { province_id: "badghis", volunteers: 2, pending: 0, interest: VolunteerInterest::Logistics },
    SeedRow { province_id: "daykundi", volunteers: 2, pending: 1, interest: VolunteerInterest::AdminSupport },
    SeedRow { province_id: "uruzgan", volunteers: 2, pending: 0, interest: VolunteerInterest::SearchRescue },
    SeedRow { province_id: "zabul", volunteers: 2, pending: 0, interest: VolunteerInterest::FirstAid },
    SeedRow { province_id: "paktika", volunteers: 2, pending: 0, interest: VolunteerInterest::CommunityOutreach },
    SeedRow { province_id: "kunar", volunteers: 2, pending: 0, interest: VolunteerInterest::Translation },
    SeedRow { province_id: "nuristan", volunteers: 1, pending: 0, interest: VolunteerInterest::SearchRescue },
    SeedRow { province_id: "nimroz", volunteers: 1, pending: 0, interest: VolunteerInterest::Logistics },
    SeedRow { province_id: "panjshir", volunteers: 2, pending: 0, interest: VolunteerInterest::Communications },
    SeedRow { province_id: "wardak", volunteers: 3, pending: 1, interest: VolunteerInterest::AdminSupport },
];

const INTERESTS: &[VolunteerInterest] = &[
    VolunteerInterest::FirstAid,
    VolunteerInterest::Logistics,
    VolunteerInterest::CommunityOutreach,
    VolunteerInterest::Translation,
    VolunteerInterest::SearchRescue,
    VolunteerInterest::Communications,
    VolunteerInterest::AdminSupport,
];

const AVAILABILITY: &[VolunteerAvailability] = &[
    VolunteerAvailability::Weekdays,
    VolunteerAvailability::Weekends,
    VolunteerAvailability::Evenings,
    VolunteerAvailability::OnCall,
    VolunteerAvailability::Flexible,
];

pub async fn seed() -> laravel::Result<()> {
    let mut serial = 1_u32;

    for row in ROWS {
        let province = volunteer_provinces::find(row.province_id)
            .unwrap_or_else(|| panic!("missing province {}", row.province_id));

        for index in 0..row.volunteers {
            create_volunteer(
                province,
                VolunteerStatus::Accepted,
                INTERESTS[(serial as usize + index as usize) % INTERESTS.len()],
                AVAILABILITY[(serial as usize + index as usize) % AVAILABILITY.len()],
                serial,
            )
            .await?;
            serial += 1;
        }

        for index in 0..row.pending {
            create_volunteer(
                province,
                VolunteerStatus::Pending,
                row.interest,
                AVAILABILITY[(serial as usize + index as usize) % AVAILABILITY.len()],
                serial,
            )
            .await?;
            serial += 1;
        }
    }

    Ok(())
}

async fn create_volunteer(
    province: &ProvinceDef,
    status: VolunteerStatus,
    interest: VolunteerInterest,
    availability: VolunteerAvailability,
    serial: u32,
) -> laravel::Result<()> {
    let name = format!("Volunteer {serial:03}");
    let phone = format!("+93 70 {:03} {:04}", serial % 1000, 1000 + (serial % 8000));
    let email = if serial % 3 == 0 {
        Some(format!("volunteer{serial:03}@example.com"))
    } else {
        None
    };

    let gender = match serial % 5 {
        0 | 1 => VolunteerGender::Male,
        2 | 3 => VolunteerGender::Female,
        _ => VolunteerGender::PreferNotToSay,
    };

    create!(VolunteerApplication {
        name: name,
        phone: phone,
        email: email,
        gender: gender,
        province: province.en.to_string(),
        province_id: province.id.to_string(),
        district: format!("{} central", province.en),
        interest: interest,
        availability: availability,
        languages: if serial % 2 == 0 {
            "Dari, Pashto".to_string()
        } else {
            "Dari, Pashto, English".to_string()
        },
        experience: Some(
            "Community support and local coordination with provincial offices.".to_string(),
        ),
        motivation: "Ready to support ANDMA preparedness and response work in my province."
            .to_string(),
        status: status,
        ip_address: Some("127.0.0.1".to_string()),
    })
    .await?;

    Ok(())
}
