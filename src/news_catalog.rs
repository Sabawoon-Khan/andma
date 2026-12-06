use std::sync::LazyLock;

use serde::Serialize;
use serde_json::Value;

use crate::locale::Locale;

#[derive(Clone, Debug, Serialize)]
pub struct NewsArticle {
    pub slug: String,
    pub category: String,
    pub published_on: String,
    pub image: String,
    pub gallery: Vec<String>,
    pub source_url: Option<String>,
    pub video_url: Option<String>,
    pub document_url: Option<String>,
    pub title: String,
    pub summary: String,
    pub body: Vec<String>,
}

#[derive(Clone, Debug, Serialize)]
pub struct NewsSearchHit {
    pub id: String,
    pub title: String,
    pub body: String,
    pub href: String,
    pub category: String,
}

const IMAGES: [&str; 11] = [
    "photoMeeting",
    "photoField",
    "photoGallery1",
    "photoGallery2",
    "photoHq",
    "heroAndmaBuilding",
    "heroEocOps",
    "heroMineField",
    "bandAmir",
    "andmaField",
    "bannerPortal",
];

const CATEGORIES: [&str; 4] = ["news", "announcements", "media", "publications"];

const PLACES_EN: [&str; 20] = [
    "Kabul",
    "Herat",
    "Balkh",
    "Nangarhar",
    "Kandahar",
    "Bamyan",
    "Badakhshan",
    "Helmand",
    "Parwan",
    "Kapisa",
    "Logar",
    "Maidan Wardak",
    "Laghman",
    "Paktika",
    "Uruzgan",
    "Ghazni",
    "Kunduz",
    "Takhar",
    "Farah",
    "Nimroz",
];

const PLACES_DR: [&str; 20] = [
    "کابل",
    "هرات",
    "بلخ",
    "ننگرهار",
    "قندهار",
    "بامیان",
    "بدخشان",
    "هلمند",
    "پروان",
    "کاپیسا",
    "لوگر",
    "میدان وردک",
    "لغمان",
    "پکتیکا",
    "ارزگان",
    "غزنی",
    "کندز",
    "تخار",
    "فراه",
    "نیمروز",
];

const PLACES_PS: [&str; 20] = [
    "کابل",
    "هرات",
    "بلخ",
    "ننګرهار",
    "کندهار",
    "باميان",
    "بدخشان",
    "هلمند",
    "پروان",
    "کاپیسا",
    "لوګر",
    "میدان وردک",
    "لغمان",
    "پکتیکا",
    "ارزګان",
    "غزني",
    "کندز",
    "تخار",
    "فراه",
    "نيمروز",
];

const TOPICS_EN: [&str; 12] = [
    "flood preparedness",
    "earthquake readiness",
    "landslide monitoring",
    "drought response",
    "avalanche awareness",
    "storm safety",
    "early warning drills",
    "community risk mapping",
    "emergency shelter planning",
    "road clearing after disasters",
    "mine-risk education",
    "recovery coordination",
];

const TOPICS_DR: [&str; 12] = [
    "آمادگی در برابر سیل",
    "آمادگی زلزله",
    "نظارت بر لغزش زمین",
    "پاسخ خشکسالی",
    "آگاهی بهمن",
    "ایمنی طوفان",
    "تمرین هشدار پیش از وقوع",
    "نقشه‌برداری خطر اجتماعی",
    "برنامه‌ریزی سرپناه اضطراری",
    "پاک‌سازی جاده پس از حوادث",
    "آموزش خطر ماین",
    "هماهنگی بازسازی",
];

const TOPICS_PS: [&str; 12] = [
    "د سیلاب چمتووالی",
    "د زلزلې چمتووالی",
    "د ځمکې ښویدو څارنه",
    "د وچکالۍ غبرګون",
    "د واورې ښویدو پوهاوی",
    "د طوفان خوندیتوب",
    "د مخکیني خبرداری تمرینونه",
    "د ټولنیز خطر نقشه‌کشي",
    "د بېړني سرپناه پلان",
    "تر پېښې وروسته د لارې پاکول",
    "د ماین خطر زده‌کړه",
    "د بیا رغونې همغږي",
];

static RAW: LazyLock<Vec<Value>> = LazyLock::new(build_raw_catalog);

fn build_raw_catalog() -> Vec<Value> {
    let mut articles: Vec<Value> =
        serde_json::from_str(include_str!("../resources/content/andma-news.json"))
            .expect("the ANDMA news catalog must be valid JSON");

    let seed_count = articles.len();
    let target = 1000usize;
    let generated = target.saturating_sub(seed_count);

    for index in 1..=generated {
        articles.push(fixture_article(index));
    }

    articles
}

fn fixture_article(index: usize) -> Value {
    let place_i = (index - 1) % PLACES_EN.len();
    let topic_i = (index * 3) % TOPICS_EN.len();
    let category = CATEGORIES[(index * 7) % CATEGORIES.len()];
    let image = IMAGES[(index * 5) % IMAGES.len()];
    let gallery_a = IMAGES[(index * 5 + 1) % IMAGES.len()];
    let gallery_b = IMAGES[(index * 5 + 2) % IMAGES.len()];

    let day = chrono_like_date(index);
    let slug = format!("fixture-{index:04}-{category}");

    let en = locale_block(
        "en",
        index,
        category,
        PLACES_EN[place_i],
        TOPICS_EN[topic_i],
    );
    let dr = locale_block(
        "dr",
        index,
        category,
        PLACES_DR[place_i],
        TOPICS_DR[topic_i],
    );
    let ps = locale_block(
        "ps",
        index,
        category,
        PLACES_PS[place_i],
        TOPICS_PS[topic_i],
    );

    let mut value = serde_json::json!({
        "slug": slug,
        "category": category,
        "published_on": day,
        "image": image,
        "gallery": [gallery_a, gallery_b],
        "en": en,
        "dr": dr,
        "ps": ps
    });

    if category == "media" && index % 4 == 0 {
        value.as_object_mut().unwrap().insert(
            "video_url".into(),
            Value::String("https://youtu.be/M-PPQcdMluQ".into()),
        );
    }

    if category == "publications" {
        value.as_object_mut().unwrap().insert(
            "document_url".into(),
            Value::String(format!("https://andma.gov.af/en/publications#bulletin-{index}")),
        );
    }

    value.as_object_mut().unwrap().insert(
        "source_url".into(),
        Value::String(format!("https://andma.gov.af/en/all-news#demo-{index}")),
    );

    value
}

fn locale_block(lang: &str, index: usize, category: &str, place: &str, topic: &str) -> Value {
    let (title, summary, p1, p2, p3) = match (lang, category) {
        ("en", "announcements") => (
            format!("Public notice {index}: {topic} guidance for {place}"),
            format!("ANDMA issued a public notice on {topic} for communities in {place}."),
            format!("This notice asks households in {place} to review local guidance on {topic} and keep emergency contacts ready."),
            "Follow only official ANDMA updates and provincial emergency numbers published on this portal.".to_string(),
            "Share the notice with neighbours and community leaders so everyone receives the same clear instructions.".to_string(),
        ),
        ("en", "media") => (
            format!("Field media brief {index}: {topic} in {place}"),
            format!("A short media brief covers ANDMA outreach on {topic} across {place}."),
            format!("Provincial teams in {place} documented awareness sessions and coordination meetings focused on {topic}."),
            "The brief is part of ANDMA’s public information work so communities can see practical preparedness in action.".to_string(),
            "Photos and clips from the visit help partners and the public understand what changed on the ground.".to_string(),
        ),
        ("en", "publications") => (
            format!("Bulletin {index}: {topic} notes from {place}"),
            format!("Weekly publication summarizing {topic} updates linked to {place}."),
            format!("Bulletin {index} collects dated notes for provincial teams working on {topic} in and around {place}."),
            "Readers can use the summary here and open the original publication for full tables and annexes.".to_string(),
            "ANDMA keeps bulletins public so partners can track official guidance in one place.".to_string(),
        ),
        ("en", _) => (
            format!("ANDMA update {index}: {topic} progress in {place}"),
            format!("Official update on {topic} work led with partners in {place}."),
            format!("ANDMA teams and local counterparts in {place} reviewed next steps for {topic}, including community messaging and coordination channels."),
            "The update highlights practical actions families can take and how provincial offices will follow up during the coming weeks.".to_string(),
            "Clear public information remains a priority so warnings, contacts, and preparedness guidance stay easy to find.".to_string(),
        ),
        ("dr", "announcements") => (
            format!("اطلاعیه عمومی {index}: راهنمای {topic} برای {place}"),
            format!("اداره اطلاعیه‌ای عمومی درباره {topic} برای جوامع {place} نشر کرد."),
            format!("این اطلاعیه از خانوارهای {place} می‌خواهد راهنمای محلی درباره {topic} را مرور کنند و تماس‌های اضطراری را آماده نگه دارند."),
            "فقط از به‌روزرسانی‌های رسمی اداره و شماره‌های اضطراری ولایتی منتشرشده در این درگاه پیروی کنید.".to_string(),
            "اطلاعیه را با همسایگان و رهبران جامعه شریک کنید تا همه دستورهای روشن یکسان دریافت کنند.".to_string(),
        ),
        ("dr", "media") => (
            format!("گزارش رسانه‌ای میدانی {index}: {topic} در {place}"),
            format!("گزارش کوتاه رسانه‌ای پوشش فعالیت اداره درباره {topic} در {place} را نشان می‌دهد."),
            format!("تیم‌های ولایتی در {place} جلسات آگاهی و هماهنگی متمرکز بر {topic} را مستند کردند."),
            "این گزارش بخشی از کار اطلاع‌رسانی عمومی اداره است تا جوامع آمادگی عملی را ببینند.".to_string(),
            "تصاویر و کلیپ‌های بازدید به شرکا و عموم کمک می‌کند تغییرات میدانی را درک کنند.".to_string(),
        ),
        ("dr", "publications") => (
            format!("هفته‌نامه {index}: یادداشت‌های {topic} از {place}"),
            format!("نشریه هفتگی که به‌روزرسانی‌های {topic} مرتبط با {place} را خلاصه می‌کند."),
            format!("هفته‌نامه {index} یادداشت‌های دارای تاریخ را برای تیم‌های ولایتی فعال در {topic} در {place} جمع می‌کند."),
            "خوانندگان می‌توانند خلاصه را اینجا ببینند و نشر اصلی را برای جدول‌ها و ضمایم باز کنند.".to_string(),
            "اداره هفته‌نامه‌ها را عمومی نگه می‌دارد تا شرکا راهنمایی رسمی را در یک جا دنبال کنند.".to_string(),
        ),
        ("dr", _) => (
            format!("به‌روزرسانی اداره {index}: پیشرفت {topic} در {place}"),
            format!("به‌روزرسانی رسمی درباره کار {topic} با شرکا در {place}."),
            format!("تیم‌های اداره و همتایان محلی در {place} گام‌های بعدی برای {topic} از جمله پیام‌رسانی اجتماعی و کانال‌های هماهنگی را بررسی کردند."),
            "این به‌روزرسانی اقدامات عملی خانواده‌ها و پیگیری ادارات ولایتی در هفته‌های آینده را برجسته می‌کند.".to_string(),
            "اطلاعات عمومی روشن اولویت می‌ماند تا هشدارها، تماس‌ها و راهنمای آمادگی به‌آسانی پیدا شوند.".to_string(),
        ),
        ("ps", "announcements") => (
            format!("عامه اعلان {index}: د {place} لپاره د {topic} لارښوونه"),
            format!("اندما د {place} ټولنو لپاره د {topic} په اړه عامه اعلان خپور کړ."),
            format!("دا اعلان د {place} کورنیو څخه غواړي چې د {topic} محلي لارښوونه وګوري او بېړنۍ اړیکې چمتو وساتي."),
            "یوازې د دې دروازې رسمي اندما تازه معلومات او ولایتي بېړنۍ شمېرې تعقیب کړئ.".to_string(),
            "اعلان له ګاونډیانو او ټولنیزو مشرانو سره شریک کړئ څو ټول ورته روښانه لارښوونې ترلاسه کړي.".to_string(),
        ),
        ("ps", "media") => (
            format!("ساحوي رسنیز لنډیز {index}: په {place} کې {topic}"),
            format!("لنډ رسنیز لنډیز په {place} کې د {topic} په اړه د اندما فعالیت پوښي."),
            format!("په {place} کې ولایتي ټیمونو د {topic} پر تمرکز پوهاوي او همغږۍ غونډې ثبت کړې."),
            "دا لنډیز د اندما د عامه معلوماتو کار برخه ده څو ټولنې عملي چمتووالی وګوري.".to_string(),
            "د سفر انځورونه او کلیپونه شریکانو او عامه خلکو سره مرسته کوي چې ساحوي بدلون وپوهیږي.".to_string(),
        ),
        ("ps", "publications") => (
            format!("بلټین {index}: له {place} څخه د {topic} یادښتونه"),
            format!("اونیزه خپرونه چې له {place} سره تړلي د {topic} تازه معلومات لنډوي."),
            format!("بلټین {index} په {place} کې د {topic} پر کار بوختو ولایتي ټیمونو لپاره نېټه‌لرونکي یادښتونه راټولوي."),
            "لوستونکي کولی شي لنډیز دلته وګوري او د جدولونو او ضمیمو لپاره اصلي خپرونه پرانیزي.".to_string(),
            "اندما بلټینونه عامه ساتي څو شریکان رسمي لارښوونه په یوه ځای کې تعقیب کړي.".to_string(),
        ),
        _ => (
            format!("د اندما تازه معلومات {index}: په {place} کې د {topic} پرمختګ"),
            format!("په {place} کې د شریکانو سره د {topic} کار رسمي تازه معلومات."),
            format!("په {place} کې د اندما ټیمونو او ځايي سیالانو د {topic} راتلونکي ګامونه، په شمول ټولنیز پیغام او همغږۍ چینلونه، وڅېړل."),
            "تازه معلومات هغه عملي کړنې روښانه کوي چې کورنۍ یې اخیستلی شي او ولایتي دفترونو به په راتلونکو اونیو کې تعقیب کړي.".to_string(),
            "روښانه عامه معلومات لومړیتوب پاتې کیږي څو خبرداری، اړیکې او د چمتووالي لارښوونه په اسانۍ وموندل شي.".to_string(),
        ),
    };

    serde_json::json!({
        "title": title,
        "summary": summary,
        "body": [p1, p2, p3]
    })
}

fn chrono_like_date(index: usize) -> String {
    // Spread demo dates across recent years without pulling a chrono dependency.
    let year = 2023 + ((index / 300) % 4) as u32;
    let month = 1 + ((index * 3) % 12) as u32;
    let day = 1 + ((index * 5) % 28) as u32;
    format!("{year}-{month:02}-{day:02}")
}

fn locale_code(locale: Locale) -> &'static str {
    match locale {
        Locale::En => "en",
        Locale::Dr => "dr",
        Locale::Ps => "ps",
    }
}

fn localized_text<'a>(article: &'a Value, locale: Locale, key: &str) -> &'a str {
    let code = locale_code(locale);
    article
        .get(code)
        .and_then(|block| block.get(key))
        .and_then(Value::as_str)
        .or_else(|| {
            article
                .get("en")
                .and_then(|block| block.get(key))
                .and_then(Value::as_str)
        })
        .unwrap_or("")
}

fn localized_body(article: &Value, locale: Locale) -> Vec<String> {
    let code = locale_code(locale);
    article
        .get(code)
        .and_then(|block| block.get("body"))
        .and_then(Value::as_array)
        .or_else(|| {
            article
                .get("en")
                .and_then(|block| block.get("body"))
                .and_then(Value::as_array)
        })
        .map(|paragraphs| {
            paragraphs
                .iter()
                .filter_map(Value::as_str)
                .map(str::to_owned)
                .collect()
        })
        .unwrap_or_default()
}

fn string_list(article: &Value, key: &str) -> Vec<String> {
    article
        .get(key)
        .and_then(Value::as_array)
        .map(|items| {
            items
                .iter()
                .filter_map(Value::as_str)
                .map(str::to_owned)
                .collect()
        })
        .unwrap_or_default()
}

fn present(article: &Value, locale: Locale) -> Option<NewsArticle> {
    Some(NewsArticle {
        slug: article.get("slug")?.as_str()?.to_owned(),
        category: article.get("category")?.as_str()?.to_owned(),
        published_on: article.get("published_on")?.as_str()?.to_owned(),
        image: article.get("image")?.as_str()?.to_owned(),
        gallery: string_list(article, "gallery"),
        source_url: article
            .get("source_url")
            .and_then(Value::as_str)
            .map(str::to_owned),
        video_url: article
            .get("video_url")
            .and_then(Value::as_str)
            .map(str::to_owned),
        document_url: article
            .get("document_url")
            .and_then(Value::as_str)
            .map(str::to_owned),
        title: localized_text(article, locale, "title").to_owned(),
        summary: localized_text(article, locale, "summary").to_owned(),
        body: localized_body(article, locale),
    })
}

pub fn catalog(locale: Locale) -> Vec<NewsArticle> {
    let mut articles: Vec<_> = RAW
        .iter()
        .filter_map(|article| present(article, locale))
        .collect();
    articles.sort_by(|left, right| right.published_on.cmp(&left.published_on));
    articles
}

pub fn article_href(category: &str, slug: &str) -> String {
    match category {
        "announcements" => format!("/announcements/{slug}"),
        "publications" => format!("/publications/{slug}"),
        _ => format!("/news/{slug}"),
    }
}

pub fn filter_articles<'a>(
    articles: &'a [NewsArticle],
    category: &str,
    q: &str,
) -> Vec<&'a NewsArticle> {
    let needle = q.trim().to_lowercase();
    articles
        .iter()
        .filter(|article| category == "all" || category.is_empty() || article.category == category)
        .filter(|article| {
            if needle.is_empty() {
                return true;
            }
            article.title.to_lowercase().contains(&needle)
                || article.summary.to_lowercase().contains(&needle)
                || article
                    .body
                    .iter()
                    .any(|paragraph| paragraph.to_lowercase().contains(&needle))
                || article.category.to_lowercase().contains(&needle)
        })
        .collect()
}

pub fn paginate<'a>(
    articles: &'a [&'a NewsArticle],
    page: u32,
    per_page: usize,
) -> (Vec<NewsArticle>, usize, usize, usize) {
    let total = articles.len();
    let last_page = total.div_ceil(per_page).max(1);
    let page = (page as usize).clamp(1, last_page);
    let start = (page - 1) * per_page;
    let page_articles = articles
        .iter()
        .skip(start)
        .take(per_page)
        .map(|article| (*article).clone())
        .collect();

    (page_articles, total, page, last_page)
}

pub fn find_article<'a>(
    articles: &'a [NewsArticle],
    slug: &str,
    category: Option<&str>,
) -> Option<&'a NewsArticle> {
    articles.iter().find(|item| {
        item.slug == slug
            && category
                .map(|expected| item.category == expected)
                .unwrap_or(true)
    })
}

pub fn related_articles(
    articles: &[NewsArticle],
    slug: &str,
    category: &str,
    limit: usize,
) -> Vec<NewsArticle> {
    let same_category: Vec<_> = articles
        .iter()
        .filter(|item| item.slug != slug && item.category == category)
        .cloned()
        .collect();

    if same_category.len() >= limit {
        return same_category.into_iter().take(limit).collect();
    }

    let mut related = same_category;
    for item in articles.iter().filter(|item| item.slug != slug) {
        if related.len() >= limit {
            break;
        }
        if related.iter().any(|existing| existing.slug == item.slug) {
            continue;
        }
        related.push(item.clone());
    }
    related
}

pub fn category_counts(articles: &[NewsArticle]) -> serde_json::Map<String, Value> {
    let mut map = serde_json::Map::new();
    map.insert("all".into(), Value::from(articles.len() as u64));
    for category in CATEGORIES {
        let count = articles.iter().filter(|item| item.category == category).count() as u64;
        map.insert(category.to_string(), Value::from(count));
    }
    map
}

pub fn search_hits(locale: Locale, q: &str, limit: usize) -> Vec<NewsSearchHit> {
    let needle = q.trim().to_lowercase();
    if needle.is_empty() {
        return Vec::new();
    }

    catalog(locale)
        .into_iter()
        .filter(|article| {
            article.title.to_lowercase().contains(&needle)
                || article.summary.to_lowercase().contains(&needle)
                || article.category.to_lowercase().contains(&needle)
        })
        .take(limit)
        .map(|article| NewsSearchHit {
            id: format!("news-{}", article.slug),
            title: article.title.clone(),
            body: article.summary.clone(),
            href: article_href(&article.category, &article.slug),
            category: article.category,
        })
        .collect()
}
