use serde::Serialize;

#[derive(Clone, Copy, Debug)]
pub struct ProvinceDef {
    pub id: &'static str,
    pub en: &'static str,
    pub dr: &'static str,
    pub ps: &'static str,
}

pub const PROVINCES: &[ProvinceDef] = &[
    ProvinceDef { id: "badakhshan", en: "Badakhshan", dr: "بدخشان", ps: "بدخشان" },
    ProvinceDef { id: "badghis", en: "Badghis", dr: "بادغیس", ps: "بادغیس" },
    ProvinceDef { id: "baghlan", en: "Baghlan", dr: "بغلان", ps: "بغلان" },
    ProvinceDef { id: "balkh", en: "Balkh", dr: "بلخ", ps: "بلخ" },
    ProvinceDef { id: "bamyan", en: "Bamyan", dr: "بامیان", ps: "بامیان" },
    ProvinceDef { id: "daykundi", en: "Daykundi", dr: "دایکندی", ps: "دایکندي" },
    ProvinceDef { id: "farah", en: "Farah", dr: "فراه", ps: "فراه" },
    ProvinceDef { id: "faryab", en: "Faryab", dr: "فاریاب", ps: "فاریاب" },
    ProvinceDef { id: "ghazni", en: "Ghazni", dr: "غزنی", ps: "غزني" },
    ProvinceDef { id: "ghor", en: "Ghor", dr: "غور", ps: "غور" },
    ProvinceDef { id: "hilmand", en: "Helmand", dr: "هلمند", ps: "هلمند" },
    ProvinceDef { id: "hirat", en: "Herat", dr: "هرات", ps: "هرات" },
    ProvinceDef { id: "jawzjan", en: "Jawzjan", dr: "جوزجان", ps: "جوزجان" },
    ProvinceDef { id: "kabul", en: "Kabul", dr: "کابل", ps: "کابل" },
    ProvinceDef { id: "kandahar", en: "Kandahar", dr: "قندهار", ps: "کندهار" },
    ProvinceDef { id: "kapisa", en: "Kapisa", dr: "کاپیسا", ps: "کاپیسا" },
    ProvinceDef { id: "khost", en: "Khost", dr: "خوست", ps: "خوست" },
    ProvinceDef { id: "kunar", en: "Kunar", dr: "کنر", ps: "کنړ" },
    ProvinceDef { id: "kunduz", en: "Kunduz", dr: "کندز", ps: "کندز" },
    ProvinceDef { id: "laghman", en: "Laghman", dr: "لغمان", ps: "لغمان" },
    ProvinceDef { id: "logar", en: "Logar", dr: "لوگر", ps: "لوګر" },
    ProvinceDef { id: "nangarhar", en: "Nangarhar", dr: "ننگرهار", ps: "ننګرهار" },
    ProvinceDef { id: "nimroz", en: "Nimroz", dr: "نیمروز", ps: "نیمروز" },
    ProvinceDef { id: "nuristan", en: "Nuristan", dr: "نورستان", ps: "نورستان" },
    ProvinceDef { id: "paktika", en: "Paktika", dr: "پکتیکا", ps: "پکتیکا" },
    ProvinceDef { id: "paktya", en: "Paktia", dr: "پکتیا", ps: "پکتیا" },
    ProvinceDef { id: "panjshir", en: "Panjshir", dr: "پنجشیر", ps: "پنجشېر" },
    ProvinceDef { id: "parwan", en: "Parwan", dr: "پروان", ps: "پروان" },
    ProvinceDef { id: "samangan", en: "Samangan", dr: "سمنگان", ps: "سمنګان" },
    ProvinceDef { id: "saripul", en: "Sar-e Pol", dr: "سرپل", ps: "سرپل" },
    ProvinceDef { id: "takhar", en: "Takhar", dr: "تخار", ps: "تخار" },
    ProvinceDef { id: "uruzgan", en: "Uruzgan", dr: "ارزگان", ps: "اروزګان" },
    ProvinceDef { id: "wardak", en: "Wardak", dr: "وردک", ps: "وردک" },
    ProvinceDef { id: "zabul", en: "Zabul", dr: "زابل", ps: "زابل" },
];

pub fn find(id: &str) -> Option<&'static ProvinceDef> {
    PROVINCES.iter().find(|province| province.id == id)
}

#[derive(Serialize)]
pub struct ProvinceVolunteerStat {
    pub id: String,
    pub name_en: String,
    pub name_dr: String,
    pub name_ps: String,
    pub volunteers: u64,
    pub applicants: u64,
    pub male: u64,
    pub female: u64,
    pub other: u64,
    pub top_interest: Option<String>,
}
