use laravel::model::create;

use crate::models::DisasterType;

pub async fn seed() -> laravel::Result<()> {
    let flood = create!(DisasterType {
        slug: "flood",
        code: "FL",
        title_en: "Flood",
        title_dr: "سیلاب",
        title_ps: "سیلاب",
        summary_en: Some(
            "Move to higher ground early. Keep documents dry and avoid crossing moving water.",
        ),
        summary_dr: Some(
            "زود به زمین بلند بروید. اسناد را خشک نگه دارید و از عبور از آب جاری بپرهیزید.",
        ),
        summary_ps: Some(
            "ژر لوړ ځای ته لاړ شئ. اسناد وچ وساتئ او له روانو اوبو څخه تېر مه کېږئ.",
        ),
        body_en: Some(
            "Floods and flash floods are among the most frequent hazards in Afghanistan. River valleys, low settlements, and areas below dams face the highest risk during heavy rain and snowmelt.\n\nOfficial warnings describe severity, affected districts, and the actions people should take. Treat unverified social posts carefully until ANDMA or provincial offices confirm them.",
        ),
        body_dr: Some(
            "سیلاب و سیلاب ناگهانی از رایج‌ترین خطرها در افغانستان هستند. دره‌های رود، سکونتگاه‌های پست و مناطق پایین‌دست بندها در باران شدید و ذوب برف بیشترین خطر را دارند.\n\nهشدارهای رسمی شدت، ولسوالی‌های متأثر و اقدامات لازم را بیان می‌کنند. پیام‌های تأییدنشده در شبکه‌های اجتماعی را تا تأیید اداره یا دفاتر ولایتی با احتیاط بپذیرید.",
        ),
        body_ps: Some(
            "سیلاب او ناڅاپي سیلابونه په افغانستان کې له ډېرو عامو خطرونو څخه دي. د سیند درې، ټیټ میشت‌ځایونه او د بندونو لاندې سیمې په دروند باران او د واورې ویلې کېدو کې زیات خطر لري.\n\nرسمي خبرداري شدت، اغېزمنې ولسوالۍ او اړین اقدامات بیانوي. نا تایید شوي ټولنیز پیغامونه تر هغه پورې په احتیاط واخلئ چې اندما یا ولایتي دفترونو تایید کړي.",
        ),
        before_en: Some(
            "Know the nearest higher ground and evacuation route.\nKeep a waterproof bag for documents, medicine, and a phone power bank.\nClear drains near your home before the rainy season.",
        ),
        before_dr: Some(
            "نزدیک‌ترین زمین بلند و مسیر تخلیه را بشناسید.\nکیسهٔ ضدآب برای اسناد، دارو و پاوربانک آماده کنید.\nقبل از فصل باران، جوی‌های نزدیک خانه را پاک کنید.",
        ),
        before_ps: Some(
            "نږدې لوړ ځای او د وتلو لار وپیژنئ.\nد اسنادو، درملو او پاوربانک لپاره ضد اوبو کڅوړه چمتو کړئ.\nد باران موسم مخکې د کور نږدې ویالې پاکې کړئ.",
        ),
        during_en: Some(
            "Leave early if told to evacuate. Do not walk or drive through moving water.\nMove valuables and livestock to higher ground when safe.\nListen to provincial office instructions and official warnings.",
        ),
        during_dr: Some(
            "اگر دستور تخلیه داده شد زود خارج شوید. از راه رفتن یا رانندگی در آب جاری خودداری کنید.\nوسایل قیمتی و حیوانات را در صورت ایمنی به زمین بلند ببرید.\nبه دستور دفتر ولایتی و هشدارهای رسمی گوش دهید.",
        ),
        during_ps: Some(
            "که د وتلو امر شو ژر ووځئ. په روانو اوبو کې مه ګرځئ او مه موټر چلوئ.\nکه خوندي وي ارزښتناک شیان او څاروي لوړ ځای ته یوسئ.\nد ولایتي دفتر او رسمي خبرداریو لارښوونې واورئ.",
        ),
        after_en: Some(
            "Return only when authorities say it is safe.\nBoil or treat drinking water until supplies are confirmed clean.\nReport damaged bridges, canals, or houses to local offices.",
        ),
        after_dr: Some(
            "فقط وقتی بازگردید که مقامات ایمنی را تأیید کنند.\nتا تأیید پاک بودن آب، آن را بجوشانید یا تصفیه کنید.\nپل‌ها، جوی‌ها یا خانه‌های آسیب‌دیده را به دفاتر محلی گزارش دهید.",
        ),
        after_ps: Some(
            "یوازې هغه وخت بیرته لاړ شئ چې چارواکي خوندي ووایي.\nتر هغه چې اوبه پاکې تایید شي یې جوش یا تصفیه کړئ.\nزیانمن پلونه، ویالې یا کورونه محلي دفترونو ته راپور کړئ.",
        ),
        cover_image: Some("/images/gallery/photo-gallery-2.jpg"),
        icon: Some("flood"),
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(flood.publications() {
        slug: "flood-household-checklist",
        title_en: "Flood household checklist",
        title_dr: "فهرست آمادگی خانگی سیلاب",
        title_ps: "د سیلاب کورنۍ چک‌لیست",
        summary_en: Some("A short checklist families can use before flood season."),
        summary_dr: Some("فهرست کوتاه برای خانواده‌ها پیش از فصل سیلاب."),
        summary_ps: Some("د سیلاب موسم مخکې د کورنیو لپاره لنډ چک‌لیست."),
        document_url: Some("https://andma.gov.af"),
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(DisasterType {
        slug: "earthquake",
        code: "EQ",
        title_en: "Earthquake",
        title_dr: "زلزله",
        title_ps: "زلزله",
        summary_en: Some(
            "Drop, cover, and hold. After shaking stops, check for injuries and gas leaks.",
        ),
        summary_dr: Some(
            "خم شوید، پناه بگیرید و نگه دارید. پس از توقف لرزش، جراحت و نشت گاز را بررسی کنید.",
        ),
        summary_ps: Some(
            "ښکته شئ، پناه واخلئ او ونیسئ. د لړزېدو وروسته ټپونه او د ګاز لیک وګورئ.",
        ),
        body_en: Some(
            "Afghanistan sits in an active seismic zone. Earthquakes can damage homes, block roads, and disrupt water and power. Preparedness at household and community level reduces harm when shaking starts.",
        ),
        body_dr: Some(
            "افغانستان در پهنهٔ لرزه‌خیز فعال قرار دارد. زلزله می‌تواند خانه‌ها را آسیب بزند، راه‌ها را ببندد و آب و برق را مختل کند. آمادگی خانوار و جامعه هنگام شروع لرزش آسیب را کاهش می‌دهد.",
        ),
        body_ps: Some(
            "افغانستان په فعال زلزله‌خیزه سیمه کې دی. زلزله کورونه زیانمنولای شي، سړکونه بندولای شي او اوبه او برېښنا ګډوډولای شي. د کورنۍ او ټولنې چمتووالی د لړزېدو پر مهال زیان کموي.",
        ),
        before_en: Some(
            "Secure heavy furniture and store water and a torch.\nAgree a family meeting point outside the building.\nKnow how to shut off gas if it is safe to do so.",
        ),
        before_dr: Some(
            "مبلمان سنگین را محکم کنید و آب و چراغ قوه ذخیره کنید.\nنقطهٔ ملاقات خانوادگی بیرون از ساختمان را توافق کنید.\nاگر ایمن است، نحوهٔ قطع گاز را بدانید.",
        ),
        before_ps: Some(
            "دروند فرنیچر ټینګ کړئ او اوبه او څراغ ذخیره کړئ.\nد ودانۍ بهر د کورنۍ د لیدو ځای موافقه کړئ.\nکه خوندي وي د ګاز بندولو لاره وپیژنئ.",
        ),
        during_en: Some(
            "Drop, cover, and hold under sturdy furniture or against an interior wall.\nStay away from windows and exterior walls.\nIf outdoors, move to an open area away from buildings and power lines.",
        ),
        during_dr: Some(
            "زیر مبلمان محکم یا کنار دیوار داخلی خم شوید، پناه بگیرید و نگه دارید.\nاز پنجره‌ها و دیوارهای بیرونی دور بمانید.\nاگر بیرون هستید به فضای باز دور از ساختمان و سیم برق بروید.",
        ),
        during_ps: Some(
            "د قوي فرنیچر لاندې یا دننه دیوال ته ښکته شئ، پناه واخلئ او ونیسئ.\nله کړکیو او بهرنیو دیوالونو څخه لرې اوسئ.\nکه بهر یاست له ودانۍ او برېښنا لین څخه لرې خلاص ځای ته لاړ شئ.",
        ),
        after_en: Some(
            "Expect aftershocks. Check for injuries and help neighbours if you can.\nDo not enter damaged buildings.\nFollow official guidance from ANDMA and provincial offices.",
        ),
        after_dr: Some(
            "منتظر پس‌لرزه باشید. جراحت را بررسی کنید و در صورت توان به همسایگان کمک کنید.\nوارد ساختمان‌های آسیب‌دیده نشوید.\nراهنمای رسمی اداره و دفاتر ولایتی را دنبال کنید.",
        ),
        after_ps: Some(
            "د وروسته لړزېدو تمه وکړئ. ټپونه وګورئ او که کولی شئ ګاونډیانو ته مرسته وکړئ.\nزیانمنو ودانیو ته مه ننوځئ.\nد اندما او ولایتي دفترونو رسمي لارښود تعقیب کړئ.",
        ),
        cover_image: Some("/images/gallery/hero-andma-building.jpg"),
        icon: Some("earthquake"),
        sort_order: 2,
        published: true,
    })
    .await?;

    create!(DisasterType {
        slug: "landslide",
        code: "LS",
        title_en: "Landslide and avalanche",
        title_dr: "رانش زمین و بهمن",
        title_ps: "ځمک‌ښویېدنه او واورین ښویېدنه",
        summary_en: Some(
            "Avoid steep slopes after heavy rain or snow. Leave at once if ground cracks or rumbling starts.",
        ),
        summary_dr: Some(
            "پس از باران یا برف شدید از دامنه‌های تند دوری کنید. اگر ترک زمین یا صدای غریدن شروع شد فوراً محل را ترک کنید.",
        ),
        summary_ps: Some(
            "د سخت باران یا واورې وروسته له څنډو څخه ډډه وکړئ. که ځمکه چویږي یا غږ پیل شي سمدستي ووځئ.",
        ),
        body_en: Some(
            "Mountain districts face landslide and avalanche risk after heavy rain, snow, or earthquakes. Cracks in the ground, tilted trees, and unusual rumbling are warning signs.",
        ),
        body_dr: Some(
            "ولسوالی‌های کوهستانی پس از باران، برف شدید یا زلزله در معرض رانش و بهمن هستند. ترک زمین، درختان کج و صدای غیرعادی نشانه‌های هشدارند.",
        ),
        body_ps: Some(
            "غرنۍ ولسوالۍ د دروند باران، واورې یا زلزلې وروسته د ځمک‌ښویېدنې او واورین ښویېدنې خطر لري. د ځمکې چاودي، کږې ونې او غیرعادي غږ د خبرداری نښې دي.",
        ),
        before_en: Some(
            "Avoid building or camping below steep unstable slopes.\nKnow alternate routes if a road cut is blocked.\nWatch official warnings during spring melt and heavy rain.",
        ),
        before_dr: Some(
            "زیر دامنه‌های تند ناپایدار نسازید و اردو نزنید.\nاگر برش جاده بسته شد مسیر جایگزین را بشناسید.\nدر ذوب بهاری و باران شدید هشدارهای رسمی را دنبال کنید.",
        ),
        before_ps: Some(
            "د ناپایداره تندو څنډو لاندې مه جوړوئ او مه کمپ کوئ.\nکه د سړک برش بند شي بدیل لار وپیژنئ.\nد پسرلي ویلې او دروند باران پر مهال رسمي خبرداري وڅارئ.",
        ),
        during_en: Some(
            "Move away from the path of debris as quickly as possible.\nDo not stop to collect belongings if the slope is failing.\nCall for help only when you reach safer ground.",
        ),
        during_dr: Some(
            "هرچه سریع‌تر از مسیر آوار دور شوید.\nاگر دامنه در حال ریزش است برای جمع کردن وسایل توقف نکنید.\nفقط وقتی به جای امن رسیدید کمک بخواهید.",
        ),
        during_ps: Some(
            "د کثافاتو له لارې څخه هر څومره ژر کېږي ووځئ.\nکه څنډه راپرېږدي د شیانو د راټولولو لپاره مه ودریږئ.\nیوازې کله چې خوندي ځای ته ورسیږئ مرسته وغواړئ.",
        ),
        after_en: Some(
            "Stay away from the slide area — more material can fall.\nReport blocked roads to provincial offices.\nCheck neighbours who may be isolated.",
        ),
        after_dr: Some(
            "از محل رانش دور بمانید — ممکن است مصالح بیشتری بریزد.\nجاده‌های مسدود را به دفاتر ولایتی گزارش دهید.\nهمسایگانی را که ممکن است جدا مانده باشند بررسی کنید.",
        ),
        after_ps: Some(
            "له ښویېدونکي ځای څخه لرې اوسئ — نور مواد هم لوېدای شي.\nبند سړکونه ولایتي دفترونو ته راپور کړئ.\nهغه ګاونډیان وګورئ چې جلا پاتې کېدای شي.",
        ),
        cover_image: Some("/images/gallery/photo-field-3.jpg"),
        icon: Some("landslide"),
        sort_order: 3,
        published: true,
    })
    .await?;

    create!(DisasterType {
        slug: "storm",
        code: "ST",
        title_en: "Storms and wind",
        title_dr: "طوفان و باد شدید",
        title_ps: "طوفانونه او سخت باد",
        summary_en: Some(
            "Secure loose items, delay travel in dust storms, and follow local office advice.",
        ),
        summary_dr: Some(
            "اشیای سست را محکم کنید، در طوفان گرد و غبار سفر را به تأخیر بیندازید و به توصیهٔ دفتر محلی عمل کنید.",
        ),
        summary_ps: Some(
            "خلاص شیان ټینګ کړئ، په دوړو طوفانونو کې سفر وځنډوئ او د محلي دفتر مشورې تعقیب کړئ.",
        ),
        body_en: Some(
            "Strong wind and dust storms can disrupt travel, damage roofs, and reduce visibility. Winter storms may also bring heavy snow and cold.",
        ),
        body_dr: Some(
            "باد شدید و طوفان گردوغبار می‌تواند سفر را مختل کند، بام‌ها را آسیب بزند و دید را کم کند. طوفان زمستانی ممکن است برف سنگین و سرما بیاورد.",
        ),
        body_ps: Some(
            "سخت باد او دوړو طوفانونه سفر ګډوډولای شي، چتونه زیانمنولای شي او لید کمولای شي. ژمي طوفانونه ممکن درنده واوره او یخني راولي.",
        ),
        before_en: Some(
            "Tie down loose sheets, signs, and outdoor items.\nPrepare warm clothing and backup lighting for winter storms.\nPlan to delay non-essential travel when warnings are active.",
        ),
        before_dr: Some(
            "ورق‌ها، تابلوها و وسایل بیرونی سست را محکم کنید.\nبرای طوفان زمستانی لباس گرم و روشنایی پشتیبان آماده کنید.\nوقتی هشدار فعال است سفرهای غیرضروری را به تأخیر بیندازید.",
        ),
        before_ps: Some(
            "خلاص شیټونه، نښې او بهرني شیان ټینګ کړئ.\nد ژمي طوفان لپاره تودې جامې او بیکاپ رڼا چمتو کړئ.\nکله چې خبرداري فعاله وي غیر ضروري سفر وځنډوئ.",
        ),
        during_en: Some(
            "Stay indoors if possible. Keep away from windows.\nDrivers should reduce speed and avoid dust corridors when visibility is poor.\nCheck on elders and neighbours who may need support.",
        ),
        during_dr: Some(
            "در صورت امکان داخل بمانید. از پنجره‌ها دور بمانید.\nرانندگان باید سرعت را کم کنند و در دید ضعیف از مسیرهای گردوغبار دوری کنند.\nسالمندان و همسایگانی را که نیاز به حمایت دارند بررسی کنید.",
        ),
        during_ps: Some(
            "که ممکن وي دننه پاتې شئ. له کړکیو څخه لرې اوسئ.\nچلوونکي باید سرعت کم کړي او په ضعیف لید کې له دوړو لارو ډډه وکړي.\nمشران او هغه ګاونډیان وګورئ چې ملاتړ ته اړتیا لري.",
        ),
        after_en: Some(
            "Watch for damaged power lines and unstable roofs.\nClear snow carefully from roofs if trained to do so.\nReport major road closures to local authorities.",
        ),
        after_dr: Some(
            "سیم‌های برق آسیب‌دیده و بام‌های ناپایدار را مراقب باشید.\nاگر آموزش دیده‌اید برف بام را با احتیاط پاک کنید.\nبسته شدن عمدهٔ جاده را به مقامات محلی گزارش دهید.",
        ),
        after_ps: Some(
            "زیانمن برېښنا لینونه او ناپایداره چتونه وڅارئ.\nکه روزل شوي یاست د چت واوره په احتیاط پاک کړئ.\nد سړک لوی بندښت محلي چارواکو ته راپور کړئ.",
        ),
        cover_image: Some("/images/gallery/banner-eoc.jpg"),
        icon: Some("storm"),
        sort_order: 4,
        published: true,
    })
    .await?;

    create!(DisasterType {
        slug: "drought",
        code: "DR",
        title_en: "Drought, heat, and cold",
        title_dr: "خشکسالی، گرما و سرما",
        title_ps: "وچکالي، تودوخه او یخني",
        summary_en: Some(
            "Conserve water, protect children and elders from extremes, and store fuel and warm layers early.",
        ),
        summary_dr: Some(
            "آب را صرفه‌جویی کنید، کودکان و سالمندان را از دمای شدید محافظت کنید و سوخت و لباس گرم را زود ذخیره کنید.",
        ),
        summary_ps: Some(
            "اوبه خوندي کړئ، ماشومان او مشران له سختې تودوخې/یخنۍ وساتئ او سون او تودې جامې ژر ذخیره کړئ.",
        ),
        body_en: Some(
            "Drought, extreme heat, and extreme cold stress households, livestock, and water supplies. Early planning for water, shade, heating fuel, and community support reduces harm.",
        ),
        body_dr: Some(
            "خشکسالی، گرمای شدید و سرمای شدید خانوار، دام و منابع آب را تحت فشار می‌گذارد. برنامه‌ریزی زودهنگام برای آب، سایه، سوخت گرمایش و حمایت جامعه آسیب را کم می‌کند.",
        ),
        body_ps: Some(
            "وچکالي، سخته تودوخه او سخته یخني کورنۍ، څاروي او اوبه فشاروي. د اوبو، سیوري، تودولو سون او ټولنیز ملاتړ لپاره ژر پلان زیان کموي.",
        ),
        before_en: Some(
            "Store safe drinking water and protect wells from contamination.\nPrepare shade for heat and fuel or warm clothing for cold.\nShare community plans for vulnerable neighbours.",
        ),
        before_dr: Some(
            "آب آشامیدنی ایمن ذخیره کنید و چاه‌ها را از آلودگی محافظت کنید.\nبرای گرما سایه و برای سرما سوخت یا لباس گرم آماده کنید.\nبرنامهٔ جامعه برای همسایگان آسیب‌پذیر را به اشتراک بگذارید.",
        ),
        before_ps: Some(
            "خوندي څښلو اوبه ذخیره کړئ او څاګانې له ککړتیا وساتئ.\nد تودوخې لپاره سیوری او د یخنۍ لپاره سون یا تودې جامې چمتو کړئ.\nد زیان منونکو ګاونډیانو لپاره ټولنیز پلان شریك کړئ.",
        ),
        during_en: Some(
            "Limit outdoor work in peak heat or severe cold.\nKeep children and elders cool or warm as needed.\nUse water carefully and follow local rationing advice.",
        ),
        during_dr: Some(
            "کار بیرون در اوج گرما یا سرمای شدید را محدود کنید.\nکودکان و سالمندان را در صورت نیاز خنک یا گرم نگه دارید.\nآب را با دقت مصرف کنید و توصیهٔ جیره‌بندی محلی را دنبال کنید.",
        ),
        during_ps: Some(
            "په لوړه تودوخه یا سخته یخني کې بهرنۍ کار محدود کړئ.\nماشومان او مشران لکه اړتیا یخ یا تود وساتئ.\nاوبه په احتیاط وکاروئ او د محلي جیره‌بندۍ مشوره تعقیب کړئ.",
        ),
        after_en: Some(
            "Monitor livestock and crops for lasting damage.\nSeek health care for heat illness or cold injury.\nAsk provincial offices about recovery and water support programmes.",
        ),
        after_dr: Some(
            "دام و محصولات را از نظر آسیب ماندگار بررسی کنید.\nبرای بیماری گرما یا آسیب سرما به مراقبت صحی مراجعه کنید.\nدربارهٔ برنامه‌های بازسازی و حمایت آبی از دفاتر ولایتی بپرسید.",
        ),
        after_ps: Some(
            "څاروي او حاصلات د دوامداره زیان لپاره وڅارئ.\nد تودوخې ناروغۍ یا یخنۍ ټپ لپاره روغتیايي پاملرنه وغواړئ.\nد بیا رغونې او اوبو ملاتړ پروګرامونو په اړه له ولایتي دفترونو وپوښتئ.",
        ),
        cover_image: Some("/images/gallery/andma-field.jpg"),
        icon: Some("drought"),
        sort_order: 5,
        published: true,
    })
    .await?;

    let mine = create!(DisasterType {
        slug: "mine",
        code: "MN",
        title_en: "Mines and ERW",
        title_dr: "ماین و مواد منفجرهٔ باقیمانده",
        title_ps: "ماینونه او پاتې چاودېدونکي",
        summary_en: Some(
            "Stay on known paths. Never touch unknown objects. Report finds to local authorities.",
        ),
        summary_dr: Some(
            "در مسیرهای شناخته‌شده بمانید. به اشیای ناشناس دست نزنید. یافته‌ها را به مقامات محلی گزارش دهید.",
        ),
        summary_ps: Some(
            "په پېژندل شوو لارو پاتې شئ. نامعلومو شیانو ته لاس مه ور اچوئ. موندنې محلي چارواکو ته راپور کړئ.",
        ),
        body_en: Some(
            "Mines and explosive remnants of war remain a serious hazard in many communities. Mine action coordination helps mark, clear, and educate so people can move more safely.",
        ),
        body_dr: Some(
            "ماین و بقایای مواد منفجرهٔ جنگ در بسیاری از جوامع خطر جدی باقی مانده است. هماهنگی اقدام ماین به علامت‌گذاری، پاکسازی و آموزش کمک می‌کند تا مردم ایمن‌تر حرکت کنند.",
        ),
        body_ps: Some(
            "ماینونه او د جګړې پاتې چاودېدونکي په ډېرو ټولنو کې جدي خطر پاتې دي. د ماین اقدام همغږي په نښه کولو، پاکولو او پوهاوي کې مرسته کوي ترڅو خلک خوندي حرکت وکړي.",
        ),
        before_en: Some(
            "Learn marked safe paths in your area.\nTeach children never to touch unknown metal objects.\nKeep emergency contacts for local authorities handy.",
        ),
        before_dr: Some(
            "مسیرهای ایمن علامت‌گذاری‌شدهٔ محل خود را بیاموزید.\nبه کودکان بیاموزید هرگز به اشیای فلزی ناشناس دست نزنند.\nشماره‌های اضطراری مقامات محلی را در دسترس نگه دارید.",
        ),
        before_ps: Some(
            "په خپله سیمه کې په نښه شوې خوندي لارې زده کړئ.\nماشومانو ته وښایئ چې نامعلومو فلزي شیانو ته لاس ورنه اچوي.\nد محلي چارواکو بېړني شمېرې چمتو وساتئ.",
        ),
        during_en: Some(
            "If you see a suspected explosive, stop, do not touch it, and move away the way you came.\nWarn others nearby without approaching the object.\nReport the location to local authorities or mine-action partners.",
        ),
        during_dr: Some(
            "اگر شیء مشکوک به مواد منفجره دیدید توقف کنید، دست نزنید و از همان مسیر برگشت دور شوید.\nدیگران را بدون نزدیک شدن به شیء آگاه کنید.\nموقعیت را به مقامات محلی یا شرکای اقدام ماین گزارش دهید.",
        ),
        during_ps: Some(
            "که مشکوک چاودېدونکی ووینئ ودریږئ، لاس مه ور اچوئ او له همغه لارې چې راغلي وئ ووځئ.\nپرته له نږدې کېدو نورو ته خبر ورکړئ.\nځای محلي چارواکو یا د ماین اقدام شریکانو ته راپور کړئ.",
        ),
        after_en: Some(
            "Do not return to an uncleared area until authorities say it is safe.\nShare official awareness messages with neighbours.\nSupport community reporting of new finds.",
        ),
        after_dr: Some(
            "تا اعلام ایمنی مقامات به منطقهٔ پاک‌نشده بازنگردید.\nپیام‌های آگاهی رسمی را با همسایگان به اشتراک بگذارید.\nاز گزارش‌دهی یافته‌های جدید در جامعه حمایت کنید.",
        ),
        after_ps: Some(
            "تر هغه چې چارواکي خوندي ووایي ناپاکې سیمې ته مه ستانیږئ.\nرسمي پوهاوي پیغامونه له ګاونډیانو سره شریك کړئ.\nد نویو موندنو د راپور ورکولو ملاتړ وکړئ.",
        ),
        cover_image: Some("/images/gallery/hero-mine-field.jpg"),
        icon: Some("mine"),
        sort_order: 6,
        published: true,
    })
    .await?;

    create!(mine.publications() {
        slug: "mine-risk-education-note",
        title_en: "Mine risk education note",
        title_dr: "یادداشت آموزش خطر ماین",
        title_ps: "د ماین خطر پوهاوي یادښت",
        summary_en: Some("Key messages for families living near suspected hazardous areas."),
        summary_dr: Some("پیام‌های کلیدی برای خانواده‌های نزدیک مناطق مشکوک خطرناک."),
        summary_ps: Some("د مشکوکو خطرناکو سیمو نږدې کورنیو لپاره کلیدي پیغامونه."),
        document_url: Some("https://andma.gov.af"),
        sort_order: 1,
        published: true,
    })
    .await?;

    create!(DisasterType {
        slug: "draft-industrial",
        code: "IA",
        title_en: "Industrial accident (draft)",
        title_dr: "حادثه صنعتی (پیش‌نویس)",
        title_ps: "صنعتي پېښه (مسوده)",
        summary_en: Some("Internal draft — not ready for the public site."),
        summary_dr: Some("پیش‌نویس داخلی — برای سایت عمومی آماده نیست."),
        summary_ps: Some("داخلي مسوده — د عامه سایټ لپاره چمتو نه ده."),
        sort_order: 99,
        published: false,
    })
    .await?;

    Ok(())
}
