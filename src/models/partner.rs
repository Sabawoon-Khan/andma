use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

#[model]
pub struct Partner {
    pub id: u64,
    pub slug: String,
    pub name_en: String,
    pub name_dr: String,
    pub name_ps: String,
    pub logo_url: String,
    pub website_url: Option<String>,
    pub focus_en: Option<String>,
    pub focus_dr: Option<String>,
    pub focus_ps: Option<String>,
    pub summary_en: Option<String>,
    pub summary_dr: Option<String>,
    pub summary_ps: Option<String>,
    pub body_en: Option<String>,
    pub body_dr: Option<String>,
    pub body_ps: Option<String>,
    #[default]
    pub sort_order: i32,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(Partner)]
pub struct PartnerFactory;

impl PartnerFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Partner> {
        create!(Partner {
            slug: fake.unique().slug(),
            name_en: fake.words(3),
            name_dr: fake.words(3),
            name_ps: fake.words(3),
            logo_url: "/images/partners/relief-network.svg",
            website_url: Some("https://example.org"),
            focus_en: Some("Emergency coordination"),
            focus_dr: Some("هماهنگی اضطراری"),
            focus_ps: Some("بېړنۍ همغږي"),
            summary_en: Some(fake.sentence()),
            summary_dr: Some(fake.sentence()),
            summary_ps: Some(fake.sentence()),
            body_en: Some(fake.sentence()),
            body_dr: Some(fake.sentence()),
            body_ps: Some(fake.sentence()),
            sort_order: 0,
            published: true,
        })
    }

    pub fn unpublished(self) -> Self {
        self.state(|row, _| row.published(false))
    }
}
