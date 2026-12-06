use laravel::prelude::*;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Deserialize, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum Locale {
    #[default]
    En,
    Ps,
    Dr,
}

impl Locale {
    pub const SESSION_KEY: &'static str = "locale";

    pub fn code(self) -> &'static str {
        match self {
            Self::En => "en",
            Self::Ps => "ps",
            Self::Dr => "dr",
        }
    }

    pub fn dir(self) -> &'static str {
        match self {
            Self::En => "ltr",
            Self::Ps | Self::Dr => "rtl",
        }
    }

    pub fn from_session(session: &Session) -> Self {
        session.get(Self::SESSION_KEY).unwrap_or_default()
    }
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AlertCopy {
    pub title: &'static str,
    pub body: &'static str,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DirectorCopy {
    pub quote: &'static str,
    pub attribution: &'static str,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct NewsCopy {
    pub date: &'static str,
    pub title: &'static str,
    pub excerpt: &'static str,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ServiceCopy {
    pub num: &'static str,
    pub title: &'static str,
    pub body: &'static str,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct UiCopy {
    pub authority: &'static str,
    pub home: &'static str,
    pub about: &'static str,
    pub directorates: &'static str,
    pub careers: &'static str,
    pub opportunities: &'static str,
    pub partners: &'static str,
    pub volunteers: &'static str,
    pub incidents: &'static str,
    pub blogs: &'static str,
    pub pages: &'static str,
    pub gallery: &'static str,
    pub hazards: &'static str,
    pub news: &'static str,
    pub announcements: &'static str,
    pub publications: &'static str,
    pub provinces: &'static str,
    pub report_emergency: &'static str,
    pub hero_eyebrow: &'static str,
    pub hero_line: &'static str,
    pub view_alerts: &'static str,
    pub read_news: &'static str,
    pub leadership: &'static str,
    pub from_director: &'static str,
    pub updates: &'static str,
    pub latest_news: &'static str,
    pub view_all_news: &'static str,
    pub mandate: &'static str,
    pub how_serves: &'static str,
    pub footer_blurb: &'static str,
    pub address_line: &'static str,
    pub city_line: &'static str,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct HomeCopy {
    pub alert: AlertCopy,
    pub director: DirectorCopy,
    pub news: [NewsCopy; 3],
    pub services: [ServiceCopy; 3],
    pub ui: UiCopy,
}

pub fn home_copy(locale: Locale) -> HomeCopy {
    match locale {
        Locale::En => EN,
        Locale::Ps => PS,
        Locale::Dr => DR,
    }
}

const EN: HomeCopy = HomeCopy {
    alert: AlertCopy {
        title: "Alert",
        body: "Heavy dust and wind possible in northern and western provinces. Stay informed through provincial offices.",
    },
    director: DirectorCopy {
        quote: "Never lose your morale against disasters. Support your government in response, cooperation and rescue efforts to save lives.",
        attribution: "Acting Director · Climate change & community resilience",
    },
    news: [
        NewsCopy {
            date: "13 Sep 2026",
            title: "MoU signed with Humanitarian Organization for the People of Afghanistan",
            excerpt: "Joint cooperation agreement to strengthen relief coordination.",
        },
        NewsCopy {
            date: "30 Jul 2026",
            title: "Coordination meeting on flood assistance with partner organizations",
            excerpt: "Director General met domestic and international partners.",
        },
        NewsCopy {
            date: "29 Jul 2026",
            title: "Foundation stone laid for Parwan provincial directorate building",
            excerpt: "Expanding local disaster management capacity in Parwan.",
        },
    ],
    services: [
        ServiceCopy {
            num: "01",
            title: "Prevention",
            body: "Risk reduction planning with provincial commissions before disasters strike.",
        },
        ServiceCopy {
            num: "02",
            title: "Emergency response",
            body: "National coordination through the Emergency Operations Center.",
        },
        ServiceCopy {
            num: "03",
            title: "Provincial reach",
            body: "Offices in all 34 provinces as the operational arm of local commissions.",
        },
    ],
    ui: UiCopy {
        authority: "National Disaster Management Authority",
        home: "Home",
        about: "About",
        directorates: "Directorates",
        careers: "Careers",
        opportunities: "Opportunities",
        partners: "Partners",
        volunteers: "Volunteers",
        incidents: "Incidents",
        blogs: "Blogs",
        pages: "Pages",
        gallery: "Gallery",
        hazards: "Disaster types",
        news: "News",
        announcements: "Announcements",
        publications: "Publications",
        provinces: "Provinces",
        report_emergency: "Report emergency",
        hero_eyebrow: "National authority · 34 provinces",
        hero_line: "Official guidance to prepare for disasters, reduce risk, protect lives, and recover across Afghanistan’s 34 provinces.",
        view_alerts: "View active alerts",
        read_news: "Read latest news",
        leadership: "Leadership",
        from_director: "From the Director General",
        updates: "Updates",
        latest_news: "Latest news",
        view_all_news: "View all news",
        mandate: "Mandate",
        how_serves: "How ANDMA serves the public",
        footer_blurb: "Coordinating disaster preparedness, response, and recovery across Afghanistan.",
        address_line: "Burj Shahr Ara, Street of Malali Hospital",
        city_line: "Kabul, Afghanistan",
    },
};

const PS: HomeCopy = HomeCopy {
    alert: AlertCopy {
        title: "خبرتیا",
        body: "په شمالي او لویدیځو ولایتونو کې د سختې دوړې او باد امکان شته. د ولایتي دفترونو له لارې خبر اوسئ.",
    },
    director: DirectorCopy {
        quote: "په مقابل کې هیڅکله خپل زړه مه له لاسه ورکوئ. د خپلو وطندارانو د ژوند د ژغورلو لپاره په ځواب، همکارۍ او ژغورنې کې له حکومت سره مرسته وکړئ.",
        attribution: "سرپرست رییس · اقلیمي بدلون او د ټولنې مقاومت",
    },
    news: [
        NewsCopy {
            date: "۱۳ سپتمبر ۲۰۲۶",
            title: "د افغانستان د خلکو د بشري سازمان سره د ګډې همکارۍ تړون لاسلیک شو",
            excerpt: "د امداد د همغږۍ د پیاوړتیا لپاره د ګډې همکارۍ هوکړه.",
        },
        NewsCopy {
            date: "۳۰ جولای ۲۰۲۶",
            title: "د سیلابونو مرستو په اړه د شریکو سازمانونو سره همغږیزه ناسته",
            excerpt: "لوی رییس د کورنیو او نړیوالو شریکانو سره وکتل.",
        },
        NewsCopy {
            date: "۲۹ جولای ۲۰۲۶",
            title: "د پروان ولایت د ادارې د نوې ودانۍ د بنسټ ډبره کېښودل شوه",
            excerpt: "په پروان کې د سیمه‌ییزو حوادثو د مدیریت د ظرفیت پراخول.",
        },
    ],
    services: [
        ServiceCopy {
            num: "۰۱",
            title: "مخنیوی",
            body: "مخکې له دې چې پیښې رامنځته شي، د ولایتي کمېسیونونو سره د خطر د کمولو پلان جوړول.",
        },
        ServiceCopy {
            num: "۰۲",
            title: "اضطراري ځواب",
            body: "د اضطراري عملیاتو مرکز له لارې ملي همغږي.",
        },
        ServiceCopy {
            num: "۰۳",
            title: "ولایتي پوښښ",
            body: "په ټولو ۳۴ ولایتونو کې دفترونو له لارې د محلي کمېسیونونو عملیاتي بازو.",
        },
    ],
    ui: UiCopy {
        authority: "د حوادثو د مدیریت ملي اداره",
        home: "کورپاڼه",
        about: "په اړه",
        directorates: "ریاستونه",
        careers: "دندې",
        opportunities: "فرصتونه",
        partners: "شریکان",
        volunteers: "داوطلبان",
        incidents: "پېښې",
        blogs: "بلاګونه",
        pages: "پاڼې",
        gallery: "انځورونه",
        hazards: "د پېښو ډولونه",
        news: "خبرونه",
        announcements: "اعلانونه",
        publications: "خپرونې",
        provinces: "ولایتونه",
        report_emergency: "اضطراري راپور",
        hero_eyebrow: "ملي اداره · ۳۴ ولایتونه",
        hero_line: "په ۳۴ ولایتونو کې د پېښو لپاره چمتووالی، د خطر کمښت، د ژوند ساتنه او بیا رغونه — رسمي لارښود.",
        view_alerts: "فعالې خبرتیاوې وګورئ",
        read_news: "تازه خبرونه ولولئ",
        leadership: "مشرتابه",
        from_director: "د لوی رییس پیغام",
        updates: "تازه معلومات",
        latest_news: "تازه خبرونه",
        view_all_news: "ټول خبرونه وګورئ",
        mandate: "مأموریت",
        how_serves: "اندما څنګه خلکو ته خدمت کوي",
        footer_blurb: "په ټول افغانستان کې د حوادثو چمتووالي، ځواب او بیارغونې همغږي.",
        address_line: "برج شهر آرا، د ملالۍ روغتون سړک",
        city_line: "کابل، افغانستان",
    },
};

const DR: HomeCopy = HomeCopy {
    alert: AlertCopy {
        title: "هشدار",
        body: "امکان گرد و باد شدید در ولایات شمالی و غربی وجود دارد. از طریق دفاتر ولایتی مطلع بمانید.",
    },
    director: DirectorCopy {
        quote: "هرگز روحیه خود را در برابر حوادث از دست ندهید. در پاسخ، همکاری و نجات برای حفظ جان هموطنان آسیب‌دیده از حکومت خود حمایت کنید.",
        attribution: "سرپرست رئیس · تغییرات اقلیمی و تاب‌آوری جامعه",
    },
    news: [
        NewsCopy {
            date: "۱۳ سپتامبر ۲۰۲۶",
            title: "تفاهم‌نامه همکاری مشترک با سازمان بشردوستانه برای مردم افغانستان امضا شد",
            excerpt: "توافق همکاری مشترک برای تقویت هماهنگی امداد.",
        },
        NewsCopy {
            date: "۳۰ جولای ۲۰۲۶",
            title: "نشست هماهنگی کمک به سیل‌زدگان با سازمان‌های شریک",
            excerpt: "رئیس عمومی با شرکای داخلی و بین‌المللی دیدار کرد.",
        },
        NewsCopy {
            date: "۲۹ جولای ۲۰۲۶",
            title: "سنگ تهداب ساختمان جدید ریاست ولایتی پروان گذاشته شد",
            excerpt: "گسترش ظرفیت مدیریت حوادث محلی در پروان.",
        },
    ],
    services: [
        ServiceCopy {
            num: "۰۱",
            title: "پیشگیری",
            body: "برنامه‌ریزی کاهش خطر با کمیسیون‌های ولایتی پیش از وقوع حوادث.",
        },
        ServiceCopy {
            num: "۰۲",
            title: "پاسخ اضطراری",
            body: "هماهنگی ملی از طریق مرکز عملیات اضطراری.",
        },
        ServiceCopy {
            num: "۰۳",
            title: "پوشش ولایتی",
            body: "دفاتر در تمام ۳۴ ولایت به عنوان بازوی عملیاتی کمیسیون‌های محلی.",
        },
    ],
    ui: UiCopy {
        authority: "اداره ملی مدیریت حوادث",
        home: "صفحه اصلی",
        about: "درباره",
        directorates: "ریاست‌ها",
        careers: "فرصت‌های شغلی",
        opportunities: "فرصت‌ها",
        partners: "شرکا",
        volunteers: "داوطلبان",
        incidents: "حوادث",
        blogs: "وبلاگ‌ها",
        pages: "صفحات",
        gallery: "گالری",
        hazards: "انواع حوادث",
        news: "اخبار",
        announcements: "اطلاعیه‌ها",
        publications: "انتشارات",
        provinces: "ولایات",
        report_emergency: "گزارش اضطراری",
        hero_eyebrow: "اداره ملی · ۳۴ ولایت",
        hero_line: "راهنمای رسمی برای آمادگی در برابر حوادث، کاهش خطر، حفاظت از جان‌ها و بازسازی در ۳۴ ولایت افغانستان.",
        view_alerts: "مشاهده هشدارهای فعال",
        read_news: "خواندن آخرین اخبار",
        leadership: "رهبری",
        from_director: "پیام رئیس عمومی",
        updates: "به‌روزرسانی‌ها",
        latest_news: "آخرین اخبار",
        view_all_news: "مشاهده همه اخبار",
        mandate: "ماموریت",
        how_serves: "اندما چگونه به مردم خدمت می‌کند",
        footer_blurb: "هماهنگی آمادگی، پاسخ و بازسازی حوادث در سراسر افغانستان.",
        address_line: "برج شهر آرا، خیابان شفاخانه ملالی",
        city_line: "کابل، افغانستان",
    },
};
