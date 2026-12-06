use laravel::model::create;

use crate::models::Partner;

pub async fn seed() -> laravel::Result<()> {
    create!(Partner {
        slug: "afghanistan-red-crescent",
        name_en: "Afghanistan Red Crescent Society",
        name_dr: "جمعیت هلال احمر افغانستان",
        name_ps: "د افغانستان د سره هلال ټولنه",
        logo_url: "/images/partners/red-crescent.svg",
        website_url: Some("https://example.org/arc"),
        focus_en: Some("Humanitarian response and first aid"),
        focus_dr: Some("پاسخ بشردوستانه و کمک‌های اولیه"),
        focus_ps: Some("بشري غبرګون او لومړنۍ مرستې"),
        summary_en: Some(
            "Works with ANDMA on community first response, volunteer mobilization, and emergency relief distribution.",
        ),
        summary_dr: Some(
            "در پاسخ اولیه جامعه، بسیج داوطلبان و توزیع کمک‌های اضطراری با اداره همکاری می‌کند.",
        ),
        summary_ps: Some(
            "د ټولنې لومړني غبرګون، د رضاکارانو راټولولو او بېړنیو مرستو ویشلو کې له اندما سره کار کوي.",
        ),
        body_en: Some(
            "The partnership focuses on rapid community response when floods, earthquakes, and seasonal hazards strike.\n\nJoint work includes first-aid training, volunteer networks linked to provincial offices, and coordinated relief logistics so households receive verified support quickly.\n\nANDMA and the Society keep public messaging aligned so families know where to seek help and how to report urgent needs.",
        ),
        body_dr: Some(
            "این مشارکت بر پاسخ سریع جامعه هنگام سیلاب، زلزله و خطرات فصلی تمرکز دارد.\n\nکار مشترک شامل آموزش کمک‌های اولیه، شبکه‌های داوطلب متصل به دفاتر ولایتی، و تدارکات هماهنگ کمک‌رسانی است تا خانواده‌ها سریع حمایت تأییدشده دریافت کنند.\n\nاداره و جمعیت پیام‌رسانی عمومی را هم‌راستا نگه می‌دارند تا خانواده‌ها بدانند کجا کمک بجویند و چگونه نیازهای فوری را گزارش دهند.",
        ),
        body_ps: Some(
            "ملګرتیا په چټک ټولنیز غبرګون تمرکز کوي کله چې سیلابونه، زلزلې او موسمي خطرونه رامنځته شي.\n\nګډ کار د لومړنیو مرستو روزنه، د ولایتي دفترونو سره تړلي رضاکار شبکې، او همغږي شوي امداد لوژستیک لري څو کورنۍ ژر تأیید شوې مرسته ترلاسه کړي.\n\nاندما او ټولنه عامه پیغامونه همغږي ساتي څو کورنۍ وپوهیږي چیرته مرسته وغواړي او څنګه عاجلي اړتیاوې راپور کړي.",
        ),
        sort_order: 10,
        published: true,
    })
    .await?;

    create!(Partner {
        slug: "national-meteorological-service",
        name_en: "National Meteorological Service",
        name_dr: "خدمات هواشناسی ملی",
        name_ps: "ملي هوايي خدمت",
        logo_url: "/images/partners/meteo.svg",
        website_url: Some("https://example.org/meteo"),
        focus_en: Some("Weather outlook and seasonal alerts"),
        focus_dr: Some("پیش‌بینی هوا و هشدارهای فصلی"),
        focus_ps: Some("د هوا لید او موسمي خبرداري"),
        summary_en: Some(
            "Shares forecast products that help ANDMA issue timely public weather-related hazard notices.",
        ),
        summary_dr: Some(
            "محصولات پیش‌بینی را به اشتراک می‌گذارد تا اداره هشدارهای به‌موقع مرتبط با هوا صادر کند.",
        ),
        summary_ps: Some(
            "وړاندوینې شریکوي څو اندما د هوا اړوند پر وخت عامه خبرداري خپرې کړي.",
        ),
        body_en: Some(
            "Weather partnership work supports early warning for storms, extreme heat or cold, and flood-prone rainfall seasons.\n\nANDMA uses approved meteorological products with clear source attribution and timestamps on the public portal.\n\nWhen live feeds are unavailable, the portal shows a preview or unavailable state rather than outdated guidance.",
        ),
        body_dr: Some(
            "همکاری هواشناسی از هشدار پیش از وقوع برای طوفان، گرما یا سرمای شدید، و فصل بارش سیلاب‌زا پشتیبانی می‌کند.\n\nاداره از محصولات تأییدشده هواشناسی با ذکر منبع و زمان در درگاه عمومی استفاده می‌کند.\n\nوقتی خوراک زنده در دسترس نباشد، درگاه وضعیت پیش‌نمایش یا در دسترس نبودن را نشان می‌دهد، نه راهنمایی کهنه.",
        ),
        body_ps: Some(
            "هوايي ملګرتیا د طوفانونو، سختې تودوخې یا یخنۍ، او سیلاب‌زیږو باراني فصلونو لپاره مخکیني خبرداریو ملاتړ کوي.\n\nاندما په عامه دروازه کې تأیید شوې هوايي محصولات د سرچینې او وخت سره کاروي.\n\nکله چې ژوندی فیډ شتون ونلري، دروازه پیش‌لید یا نه‌شتون ښيي، نه زوړ لارښود.",
        ),
        sort_order: 20,
        published: true,
    })
    .await?;

    create!(Partner {
        slug: "provincial-relief-network",
        name_en: "Provincial Relief Network",
        name_dr: "شبکهٔ امداد ولایتی",
        name_ps: "ولایتي امداد شبکه",
        logo_url: "/images/partners/relief-network.svg",
        website_url: Some("https://example.org/prn"),
        focus_en: Some("Provincial logistics and shelter support"),
        focus_dr: Some("تدارکات ولایتی و حمایت سرپناه"),
        focus_ps: Some("ولایتي لوژستیک او د سرپناه ملاتړ"),
        summary_en: Some(
            "Coordinates warehouse readiness and shelter kits with provincial disaster management directorates.",
        ),
        summary_dr: Some(
            "آمادگی انبار و بسته‌های سرپناه را با ریاست‌های ولایتی مدیریت حوادث هماهنگ می‌کند.",
        ),
        summary_ps: Some(
            "د ګودام چمتووالی او د سرپناه بکسونه له ولایتي پېښو مدیریت ریاستونو سره همغږي کوي.",
        ),
        body_en: Some(
            "This network helps keep relief stocks closer to communities before peak hazard seasons.\n\nPartnership activities include pre-positioned kits, transport planning with provincial offices, and shared situation updates during response.\n\nPublic visitors can learn how partner support fits into ANDMA’s prepare–respond–recover cycle without mixing partner systems into staff tools.",
        ),
        body_dr: Some(
            "این شبکه کمک می‌کند ذخایر امداد پیش از اوج فصل خطر نزدیک‌تر به جوامع بماند.\n\nفعالیت‌های مشارکت شامل بسته‌های از پیش مستقر، برنامه‌ریزی حمل‌ونقل با دفاتر ولایتی، و به‌روزرسانی‌های مشترک وضعیت هنگام پاسخ است.\n\nبازدیدکنندگان عمومی می‌توانند ببینند حمایت شرکا چگونه در چرخه آمادگی–پاسخ–بازسازی اداره جا می‌گیرد، بدون مخلوط شدن سامانه‌های شریک با ابزار کارکنان.",
        ),
        body_ps: Some(
            "دا شبکه مرسته کوي چې امداد ذخیره مخکې له خطر لوړ فصل ټولنو ته نږدې پاتې شي.\n\nد ملګرتیا چارې مخکې ایښودل شوي بکسونه، له ولایتي دفترونو سره د لېږد پلان، او د غبرګون پر مهال ګډ وضعیت تازه معلومات لري.\n\nعامه لیدونکي کولی شي وګوري چې د شریکانو ملاتړ څنګه د اندما چمتووالی–غبرګون–بیا رغونه دور کې ځای نیسي، پرته له دې چې د شریکانو سیسټمونه د کارکوونکو توکو سره ګډ شي.",
        ),
        sort_order: 30,
        published: true,
    })
    .await?;

    create!(Partner {
        slug: "community-preparedness-alliance",
        name_en: "Community Preparedness Alliance",
        name_dr: "ائتلاف آمادگی جامعه",
        name_ps: "د ټولنې چمتووالي اتحاد",
        logo_url: "/images/partners/preparedness.svg",
        website_url: Some("https://example.org/cpa"),
        focus_en: Some("Household readiness and local drills"),
        focus_dr: Some("آمادگی خانوار و تمرین‌های محلی"),
        focus_ps: Some("د کورنۍ چمتووالی او سیمه‌ییز تمرینونه"),
        summary_en: Some(
            "Supports family emergency planning materials and community drills in hazard-prone districts.",
        ),
        summary_dr: Some(
            "از مواد برنامه‌ریزی اضطراری خانواده و تمرین‌های جامعه در ولسوالی‌های پرخطر پشتیبانی می‌کند.",
        ),
        summary_ps: Some(
            "په خطر لرونکو ولسوالیو کې د کورنۍ بېړني پلان موادو او ټولنیزو تمرینونو ملاتړ کوي.",
        ),
        body_en: Some(
            "Preparedness partnership work turns national guidance into practical local sessions.\n\nTogether with ANDMA, the Alliance develops clear household checklists, school awareness sessions, and drill calendars that provincial offices can adapt.\n\nThe public portal links visitors to preparedness pages so families can act before a warning escalates.",
        ),
        body_dr: Some(
            "کار مشارکت آمادگی راهنمای ملی را به نشست‌های عملی محلی تبدیل می‌کند.\n\nائتلاف همراه اداره فهرست‌های روشن خانوار، نشست‌های آگاهی در مکاتب، و تقویم تمرین‌هایی می‌سازد که دفاتر ولایتی بتوانند تطبیق دهند.\n\nدرگاه عمومی بازدیدکنندگان را به صفحات آمادگی وصل می‌کند تا خانواده‌ها پیش از تشدید هشدار اقدام کنند.",
        ),
        body_ps: Some(
            "د چمتووالي ملګرتیا ملي لارښود په عملي سیمه‌ییزو ناستو بدلوي.\n\nاتحاد له اندما سره روښانه کورني چک‌لېستونه، د ښوونځیو پوهاوي ناستې، او تمرین تقویمونه جوړوي چې ولایتي دفترونه یې تطبیق کړي.\n\nعامه دروازه لیدونکي د چمتووالي پاڼو ته نښلوي څو کورنۍ مخکې له خبرداری سختېدو اقدام وکړي.",
        ),
        sort_order: 40,
        published: true,
    })
    .await?;

    create!(Partner {
        slug: "seismic-monitoring-centre",
        name_en: "Seismic Monitoring Centre",
        name_dr: "مرکز پایش لرزه‌ای",
        name_ps: "د زلزلې څار مرکز",
        logo_url: "/images/partners/seismic.svg",
        website_url: Some("https://example.org/smc"),
        focus_en: Some("Earthquake monitoring and technical briefings"),
        focus_dr: Some("پایش زلزله و گزارش‌های فنی"),
        focus_ps: Some("د زلزلې څارنه او تخنیکي راپورونه"),
        summary_en: Some(
            "Provides technical seismic context that informs ANDMA public earthquake advisories.",
        ),
        summary_dr: Some(
            "زمینهٔ فنی لرزه‌ای فراهم می‌کند که مشاوره‌های عمومی زلزله اداره را آگاه می‌سازد.",
        ),
        summary_ps: Some(
            "تخنیکي زلزله‌يي زمینه برابروي چې د اندما عامه زلزله مشورې خبروي.",
        ),
        body_en: Some(
            "Seismic partnership supports magnitude and location context used in public advisories after felt earthquakes.\n\nANDMA keeps staff systems and public projections separate; only approved summaries appear on the portal with source notes.\n\nUntil an official live feed is connected, earthquake modules may show clearly labeled preview samples.",
        ),
        body_dr: Some(
            "مشارکت لرزه‌ای از زمینه بزرگی و موقعیت استفاده‌شده در مشاوره‌های عمومی پس از زلزله‌های احساس‌شده پشتیبانی می‌کند.\n\nاداره سامانه‌های کارکنان و نمایش عمومی را جدا نگه می‌دارد؛ فقط خلاصه‌های تأییدشده با یادداشت منبع در درگاه ظاهر می‌شوند.\n\nتا اتصال خوراک زنده رسمی، بخش‌های زلزله ممکن است نمونه‌های پیش‌نمایش با برچسب روشن نشان دهند.",
        ),
        body_ps: Some(
            "زلزله‌يي ملګرتیا د احساس شوو زلزلو وروسته په عامه مشورو کې کارېدونکي شدت او موقعیت زمینه ملاتړ کوي.\n\nاندما د کارکوونکو سیسټمونه او عامه وړاندې کول جلا ساتي؛ یوازې تأیید شوي لنډیزونه د سرچینې یادښت سره په دروازه کې ښکاري.\n\nتر رسمي ژوندي فیډ نښلولو پورې، زلزله برخې ممکن روښانه نښه شوې پیش‌لید نمونې وښيي.",
        ),
        sort_order: 50,
        published: true,
    })
    .await?;

    create!(Partner {
        slug: "international-coordination-desk",
        name_en: "International Coordination Desk",
        name_dr: "میز هماهنگی بین‌المللی",
        name_ps: "نړیواله همغږي میز",
        logo_url: "/images/partners/coordination.svg",
        website_url: Some("https://example.org/icd"),
        focus_en: Some("Partner alignment and joint planning"),
        focus_dr: Some("هم‌سویی شرکا و برنامه‌ریزی مشترک"),
        focus_ps: Some("د شریکانو همغږي او ګډ پلان"),
        summary_en: Some(
            "Helps align international offers of support with ANDMA provincial priorities during emergencies.",
        ),
        summary_dr: Some(
            "کمک می‌کند پیشنهادهای بین‌المللی حمایت با اولویت‌های ولایتی اداره هنگام اضطرار هم‌راستا شود.",
        ),
        summary_ps: Some(
            "مرسته کوي نړیوال ملاتړ وړاندیزونه د بېړنیو پر مهال د اندما ولایتي لومړیتوبونو سره همغږي شي.",
        ),
        body_en: Some(
            "Coordination partnership reduces duplicated effort when many organizations respond at once.\n\nShared planning sessions, clear contact points, and approved public updates help communities receive coherent guidance.\n\nDetail pages explain the partnership purpose so visitors understand how international support connects to national leadership.",
        ),
        body_dr: Some(
            "مشارکت هماهنگی تلاش تکراری را کاهش می‌دهد وقتی سازمان‌های زیاد هم‌زمان پاسخ می‌دهند.\n\nنشست‌های برنامه‌ریزی مشترک، نقاط تماس روشن، و به‌روزرسانی‌های عمومی تأییدشده به جوامع راهنمایی منسجم می‌رساند.\n\nصفحات جزئیات هدف مشارکت را توضیح می‌دهند تا بازدیدکنندگان بفهمند حمایت بین‌المللی چگونه به رهبری ملی وصل می‌شود.",
        ),
        body_ps: Some(
            "د همغږۍ ملګرتیا تکراري هڅه کموي کله چې ډېر سازمانونه په یو وخت غبرګون کوي.\n\nګډ پلان ناستې، روښانه اړیکې ټکي، او تأیید شوي عامه تازه معلومات ټولنو ته همغږي لارښود رسوي.\n\nتفصیل پاڼې د ملګرتیا موخه تشریح کوي څو لیدونکي وپوهیږي نړیوال ملاتړ څنګه ملي مشرتابه ته نښلي.",
        ),
        sort_order: 60,
        published: true,
    })
    .await?;

    Ok(())
}
