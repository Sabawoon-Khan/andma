use std::collections::HashMap;

use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::locale::{self, Locale};
use crate::models::{VolunteerApplication, VolunteerGender, VolunteerInterest, VolunteerStatus};
use crate::volunteer_provinces::{self, ProvinceVolunteerStat};

#[derive(Serialize)]
struct VolunteerSummary {
    total_volunteers: u64,
    total_applicants: u64,
    provinces_covered: u64,
    male: u64,
    female: u64,
    other: u64,
    interest_counts: Vec<InterestCount>,
}

#[derive(Serialize)]
struct InterestCount {
    interest: VolunteerInterest,
    count: u64,
}

#[derive(Clone, Default)]
struct GenderCounts {
    male: u64,
    female: u64,
    other: u64,
}

impl GenderCounts {
    fn add(&mut self, gender: VolunteerGender) {
        match gender {
            VolunteerGender::Male => self.male += 1,
            VolunteerGender::Female => self.female += 1,
            VolunteerGender::PreferNotToSay => self.other += 1,
        }
    }

    fn total(&self) -> u64 {
        self.male + self.female + self.other
    }
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let applications = VolunteerApplication::query().get().await?;

    let mut volunteer_by_province: HashMap<String, GenderCounts> = HashMap::new();
    let mut applicant_by_province: HashMap<String, u64> = HashMap::new();
    let mut interest_by_province: HashMap<String, HashMap<String, u64>> = HashMap::new();
    let mut interest_totals: HashMap<&'static str, u64> = HashMap::new();
    let mut network_gender = GenderCounts::default();
    let mut total_applicants = 0_u64;

    for application in &applications {
        let interest_key = interest_key(application.interest);
        *interest_totals.entry(interest_key).or_insert(0) += 1;

        match application.status {
            VolunteerStatus::Accepted => {
                volunteer_by_province
                    .entry(application.province_id.clone())
                    .or_default()
                    .add(application.gender);
                network_gender.add(application.gender);
                *interest_by_province
                    .entry(application.province_id.clone())
                    .or_default()
                    .entry(interest_key.to_string())
                    .or_insert(0) += 1;
            }
            VolunteerStatus::Pending => {
                total_applicants += 1;
                *applicant_by_province
                    .entry(application.province_id.clone())
                    .or_insert(0) += 1;
            }
        }
    }

    let province_stats: Vec<ProvinceVolunteerStat> = volunteer_provinces::PROVINCES
        .iter()
        .map(|province| {
            let gender = volunteer_by_province
                .get(province.id)
                .cloned()
                .unwrap_or_default();
            let applicants = *applicant_by_province.get(province.id).unwrap_or(&0);
            let top_interest = interest_by_province
                .get(province.id)
                .and_then(|counts| {
                    counts
                        .iter()
                        .max_by_key(|(_, count)| *count)
                        .map(|(interest, _)| interest.clone())
                });

            ProvinceVolunteerStat {
                id: province.id.to_string(),
                name_en: province.en.to_string(),
                name_dr: province.dr.to_string(),
                name_ps: province.ps.to_string(),
                volunteers: gender.total(),
                applicants,
                male: gender.male,
                female: gender.female,
                other: gender.other,
                top_interest,
            }
        })
        .collect();

    let provinces_covered = province_stats
        .iter()
        .filter(|stat| stat.volunteers > 0)
        .count() as u64;

    let interest_counts = [
        VolunteerInterest::FirstAid,
        VolunteerInterest::Logistics,
        VolunteerInterest::CommunityOutreach,
        VolunteerInterest::Translation,
        VolunteerInterest::SearchRescue,
        VolunteerInterest::Communications,
        VolunteerInterest::AdminSupport,
    ]
    .into_iter()
    .map(|interest| InterestCount {
        count: *interest_totals.get(interest_key(interest)).unwrap_or(&0),
        interest,
    })
    .collect::<Vec<_>>();

    let summary = VolunteerSummary {
        total_volunteers: network_gender.total(),
        total_applicants,
        provinces_covered,
        male: network_gender.male,
        female: network_gender.female,
        other: network_gender.other,
        interest_counts,
    };

    let copy = locale::home_copy(Locale::from_session(&session));

    Ok(inertia::render(
        "Volunteers",
        props! {
            province_stats,
            summary,
            ui => copy.ui,
        },
    ))
}

fn interest_key(interest: VolunteerInterest) -> &'static str {
    match interest {
        VolunteerInterest::FirstAid => "first_aid",
        VolunteerInterest::Logistics => "logistics",
        VolunteerInterest::CommunityOutreach => "community_outreach",
        VolunteerInterest::Translation => "translation",
        VolunteerInterest::SearchRescue => "search_rescue",
        VolunteerInterest::Communications => "communications",
        VolunteerInterest::AdminSupport => "admin_support",
    }
}
