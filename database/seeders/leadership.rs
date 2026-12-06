use laravel::model::create;

use crate::models::LeadershipMember;

pub async fn seed() -> laravel::Result<()> {
    let director_general = create!(LeadershipMember {
        parent_id: None,
        slug: "director-general",
        name_en: "Alhaj Mullah Nooruddin Turabi",
        name_dr: "الحاج ملا نورالدین ترابی",
        name_ps: "الحاج ملا نورالدین ترابي",
        title_en: "Director General",
        title_dr: "رئیس عمومی",
        title_ps: "لوی رئیس",
        photo_url: Some("/images/gallery/photo-news-2.jpg"),
        bio_en: Some(
            "Leads ANDMA’s national mandate for preparedness, early warning, coordinated response, and recovery across Afghanistan’s 34 provinces.",
        ),
        bio_dr: Some(
            "ماموریت ملی اداره را در آمادگی، هشدار پیش از وقوع، پاسخ هماهنگ و بازسازی در ۳۴ ولایت افغانستان رهبری می‌کند.",
        ),
        bio_ps: Some(
            "د اندما ملي ماموریت د چمتووالي، مخکیني خبرداریو، همغږي غبرګون او بیا رغونې په برخه کې په ۳۴ ولایتونو کې رهبري کوي.",
        ),
        sort_order: 1,
        published: true,
    })
    .await?;

    let head_of_staff = create!(LeadershipMember {
        parent_id: Some(director_general.id),
        slug: "head-of-staff",
        name_en: "Office of the Head of Staff",
        name_dr: "ریاست دفتر مقام",
        name_ps: "د مقام د دفتر رياست",
        title_en: "Head of Staff",
        title_dr: "رئیس دفتر مقام",
        title_ps: "د مقام د دفتر رئیس",
        photo_url: Some("/images/gallery/photo-hq.jpg"),
        bio_en: Some(
            "Supports the Director General and coordinates headquarters correspondence, schedules, and day-to-day office workflows.",
        ),
        bio_dr: Some(
            "از رئیس عمومی حمایت می‌کند و مکاتبات، برنامه‌ها و جریان کار روزمرهٔ مقر را هماهنگ می‌سازد.",
        ),
        bio_ps: Some(
            "د لوی رئیس ملاتړ کوي او د مرکزي مقر مکاتبې، مهالویشونه او ورځنۍ اداري چارې همغږي کوي.",
        ),
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(director_general.id),
        slug: "deputy-coordination",
        name_en: "Deputy for Coordination of Disaster Affairs",
        name_dr: "معاون هماهنگی امور حوادث",
        name_ps: "د حوادثو د چارو د همغږۍ مرستیال",
        title_en: "Deputy Director General",
        title_dr: "معاون رئیس عمومی",
        title_ps: "د لوی رئیس مرستیال",
        photo_url: Some("/images/gallery/photo-field-1.jpg"),
        bio_en: Some(
            "Coordinates disaster affairs across central and provincial channels so response priorities stay aligned.",
        ),
        bio_dr: Some(
            "امور حوادث را در کانال‌های مرکزی و ولایتی هماهنگ می‌کند تا اولویت‌های پاسخ هم‌راستا بمانند.",
        ),
        bio_ps: Some(
            "د مرکزي او ولایتي چینلونو له لارې د پېښو چارې همغږي کوي څو د غبرګون لومړیتوبونه همغږي پاتې شي.",
        ),
        sort_order: 2,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(director_general.id),
        slug: "emergency-operations-director",
        name_en: "Mullah Sayed Ahmad Osmani",
        name_dr: "ملا سید احمد عثمانی",
        name_ps: "ملا سید احمد عثماني",
        title_en: "Director, Emergency Operations Center",
        title_dr: "رئیس مرکز عملیات اضطرار",
        title_ps: "د بېړنیو عملیاتو د مرکز رئیس",
        photo_url: Some("/images/gallery/hero-eoc-ops.jpg"),
        bio_en: Some(
            "Runs national emergency coordination, provincial reporting, and rapid response through the Emergency Operations Center.",
        ),
        bio_dr: Some(
            "هماهنگی اضطراری ملی، گزارش‌دهی ولایتی و پاسخ سریع را از طریق مرکز عملیات اضطرار رهبری می‌کند.",
        ),
        bio_ps: Some(
            "ملي بېړنۍ همغږي، ولایتي راپور ورکونه او چټک غبرګون د بېړنیو عملیاتو د مرکز له لارې رهبري کوي.",
        ),
        sort_order: 3,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(director_general.id),
        slug: "media-publication-director",
        name_en: "Mohammad Yousuf Hammad",
        name_dr: "محمد یوسف حماد",
        name_ps: "محمد یوسف حماد",
        title_en: "Director, Media and Publication",
        title_dr: "رئیس اطلاعات و نشرات",
        title_ps: "د اطلاعاتو او نشراتو رئیس",
        photo_url: Some("/images/gallery/photo-gallery-1.jpg"),
        bio_en: Some(
            "Publishes official notices, media, and public information so communities receive verified guidance.",
        ),
        bio_dr: Some(
            "اطلاعیه‌ها، رسانه‌ها و اطلاعات عمومی را نشر می‌کند تا جوامع راهنمایی تأییدشده دریافت کنند.",
        ),
        bio_ps: Some(
            "رسمي اعلانونه، رسنۍ او عامه معلومات خپروي څو ټولنې تأیید شوې لارښوونه ترلاسه کړي.",
        ),
        sort_order: 4,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(director_general.id),
        slug: "mine-action-director",
        name_en: "Qari Nooruddin Rustam Khail",
        name_dr: "قاری نورالدین رستم‌خیل",
        name_ps: "قاري نورالدین رستم خېل",
        title_en: "Director, Mine Action Coordination",
        title_dr: "رئیس انسجام و هماهنگی تطهیر ماین",
        title_ps: "د ماین پاکولو د انسجام او همغږۍ رئیس",
        photo_url: Some("/images/gallery/hero-mine-field.jpg"),
        bio_en: Some(
            "Coordinates mine clearance, quality control, and community protection from explosive remnants of war.",
        ),
        bio_dr: Some(
            "ماین‌پاکی، کنترل کیفیت و محافظت جوامع از مواد منفجرهٔ باقیمانده را هماهنگ می‌کند.",
        ),
        bio_ps: Some(
            "د ماین پاکۍ، کیفیت کنټرول او د پاتې چاودېدونکو څخه د ټولنو ساتنه همغږي کوي.",
        ),
        sort_order: 5,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(head_of_staff.id),
        slug: "admin-finance-director",
        name_en: "Directorate of Admin and Finance",
        name_dr: "ریاست امور مالی و اداری",
        name_ps: "د مالي او اداري چارو رياست",
        title_en: "Director, Admin and Finance",
        title_dr: "رئیس امور مالی و اداری",
        title_ps: "د مالي او اداري چارو رئیس",
        photo_url: None,
        bio_en: Some(
            "Manages budgeting, finance, and central administrative support for ANDMA headquarters.",
        ),
        bio_dr: Some("بودجه، امور مالی و حمایت اداری مرکزی مقر اداره را مدیریت می‌کند."),
        bio_ps: Some("د اندما مرکزي مقر بودجه، مالي چارې او اداري ملاتړ اداره کوي."),
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(LeadershipMember {
        parent_id: Some(head_of_staff.id),
        slug: "personnel-director",
        name_en: "Directorate of Personnel Affairs",
        name_dr: "ریاست امور کارکنان",
        name_ps: "د کارکوونکو چارو رياست",
        title_en: "Director, Personnel Affairs",
        title_dr: "رئیس امور کارکنان",
        title_ps: "د کارکوونکو چارو رئیس",
        photo_url: None,
        bio_en: Some(
            "Plans recruitment, training, performance, and staff welfare across the Authority.",
        ),
        bio_dr: Some(
            "استخدام، آموزش، ارزیابی عملکرد و رفاه کارکنان را در سطح اداره برنامه‌ریزی می‌کند.",
        ),
        bio_ps: Some("په اداره کې د کارکوونکو ګومارنه، روزنه، ارزونه او هوساینه پلان کوي."),
        sort_order: 2,
        published: true,
    })
    .await?;

    Ok(())
}
