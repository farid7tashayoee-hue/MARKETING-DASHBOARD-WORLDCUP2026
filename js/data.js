/* ============================================================
   لیگ ۲۴ عیار اکسیراز — داده‌های داشبورد KPI
   ============================================================
   این تنها فایلی است که برای به‌روزرسانی داشبورد باید دستی پر شود.
   فقط اعدادِ مقابلِ هر کلید را عوض کنید؛ بقیه‌ی محاسبات
   (CPA، نرخ تبدیل، درصدها، مجموع‌ها) خودکار انجام می‌شود.

   نکته‌ها:
   - همه‌ی مبالغ به «تومان» است.
   - اعداد را به‌صورت لاتین (انگلیسی) بنویسید: 1250 نه ۱۲۵۰.
     نمایش فارسی خودکار انجام می‌شود.
   - برای افزودن یک روز جدید، یک آبجکت تازه به آرایه‌ی daily اضافه کنید.
   ============================================================ */

const CAMPAIGN_DATA = {

  blackFriday: {
    campaignDates: "۱ تا ۸ آذر ۱۴۰۵",
    engagedUsers: 4584,
    signups: 2549,
    weeklySiteSignups: 4332,
    chavoshPerformance: {
      balanceToman: 499080000,
      periods: [
        { label: '۱ تا ۶ آذر', signups: 581, costToman: 29050000 },
        { label: '۷ آذر', signups: 22, costToman: 1320000 }
      ]
    },
    reachPageDetails: {
      // Page, bundle, status, publication time, followers, impressions, engagements,
      // link clicks, sticker taps, engagement rate, base fee, managed fee, and CPM.
      rows: [
        ["esteghlalkhabar.ir",null,"منتشر شده","10:49 1405/09/05",390457,7519,25,2,null,0.33,600000,720000,79797],
        ["tehran.vitrin",null,"منتشر شده","10:51 1405/09/05",665555,76400,83,83,null,0.11,490000,588000,6413],
        ["6taeea52",null,"منتشر شده","10:55 1405/09/05",566987,4277,0,2,null,0,345000,414000,80664],
        ["azerbaijansesi",null,"منتشر شده","11:00 1405/09/05",1373159,32107,52,2,null,0.16,1200000,1440000,37375],
        ["honarmandannet",null,"منتشر شده","11:00 1405/09/05",396977,17480,152,3,null,0.87,400000,480000,22883],
        ["chiro.trade",null,"منتشر شده","12:22 1405/09/05",15650,13,0,1,null,0,550000,660000,42307692],
        ["redfans.media",null,"منتشر شده","13:00 1405/09/05",1580829,67952,170,46,null,0.25,4420000,5304000,65045],
        ["shiraz_magazine",null,"منتشر شده","13:00 1405/09/05",1096978,3866,19,3,null,0.49,2600000,3120000,672529],
        ["magic.facts",null,"منتشر شده","14:00 1405/09/05",250702,1923,1,3,null,0.05,442000,530400,229849],
        ["magic.kadeh",null,"منتشر شده","14:00 1405/09/05",173031,1477,2,2,null,0.14,377000,452400,255247],
        ["top_tourism",null,"منتشر شده","14:00 1405/09/05",31247,497,4,4,null,0.8,325000,390000,653923],
        ["tehran__gasht",null,"منتشر شده","14:00 1405/09/05",212265,21207,326,3,null,1.54,494000,592800,23294],
        ["iranian_acc",null,"منتشر شده","14:23 1405/09/05",21080,33,0,2,null,0,100000,120000,3030303],
        ["fantom.mag",null,"منتشر شده","15:00 1405/09/05",168255,530,7,4,null,1.32,150000,180000,283018],
        ["burs.24",null,"منتشر شده","17:00 1405/09/05",186579,11245,72,3,null,0.64,550000,660000,48910],
        ["kermanshah",null,"منتشر شده","17:45 1405/09/05",809510,4674,20,4,null,0.43,2500000,3000000,534873],
        ["karbordivideo",null,"منتشر شده","18:00 1405/09/05",442784,1172,0,7,null,0,199000,238800,169795],
        ["lilishah.daily",null,"منتشر شده","18:00 1405/09/05",828764,2861,8,5,null,0.28,700000,840000,244669],
        ["vkends",null,"منتشر شده","18:00 1405/09/05",412157,4015,11,4,null,0.27,800000,960000,199252],
        ["alpha_centauri560",null,"منتشر شده","18:00 1405/09/05",248206,1058,281,6,null,26.56,500000,600000,472589],
        ["tvfactt",null,"منتشر شده","18:00 1405/09/05",633609,10512,38,3,null,0.36,230000,276000,21879],
        ["giioomeh",null,"منتشر شده","18:00 1405/09/05",1316758,32600,54,10,null,0.17,3200000,3840000,98159],
        ["farzadparsaei_",null,"منتشر شده","18:00 1405/09/05",902217,50859,826,4,null,1.62,3200000,3840000,62919],
        ["mashhad_offer",null,"منتشر شده","18:00 1405/09/05",129713,615,25,1,null,4.07,600000,720000,975609],
        ["sna_doble",null,"منتشر شده","19:00 1405/09/05",75747,555,2,2,null,0.36,260000,312000,468468],
        ["farmatonn",null,"منتشر شده","19:00 1405/09/05",1397519,10095,10,7,null,0.1,4000000,4800000,396235],
        ["mechanicshoo",null,"منتشر شده","19:11 1405/09/05",1307073,9642,11,3,null,0.11,1000000,1200000,103712],
        ["ik_co",null,"منتشر شده","19:11 1405/09/05",1222890,8086,8,4,null,0.1,1000000,1200000,123670],
        ["bourse_tahlil_amozesh",null,"منتشر شده","19:30 1405/09/05",591547,5050,22,23,null,0.44,2100000,2520000,415841],
        ["ravaneno",null,"منتشر شده","19:50 1405/09/05",245402,140,0,2,null,0,115000,138000,821428],
        ["saharaslaniii_",null,"منتشر شده","20:00 1405/09/05",360200,23441,341,17,null,1.45,3900000,4680000,166375],
        ["bedanim__tv",null,"منتشر شده","20:00 1405/09/05",1635175,56570,879,3,null,1.55,1990000,2388000,35177],
        ["sokhte_zehn",null,"منتشر شده","20:00 1405/09/05",871880,32649,488,5,null,1.49,850000,1020000,26034],
        ["dat.fact",null,"منتشر شده","20:00 1405/09/05",440613,14600,0,5,null,0,380000,456000,26027],
        ["tarikh_gram",null,"منتشر شده","20:00 1405/09/05",2847073,41657,29,22,null,0.07,3500000,4200000,84019],
        ["mechanic_pllus",null,"منتشر شده","20:26 1405/09/05",728853,11300,20,1,null,0.18,750000,900000,66371],
        ["business__university",null,"منتشر شده","20:30 1405/09/05",474180,11349,7,11,null,0.06,1700000,2040000,149792],
        ["khabaarnegar",null,"منتشر شده","21:00 1405/09/05",1375768,379,158,18,null,41.69,3900000,4680000,10290237],
        ["dalgraphi",null,"منتشر شده","21:00 1405/09/05",2216106,10800,129,10,null,1.19,1500000,1800000,138888],
        ["farasarmayehir",null,"منتشر شده","21:00 1405/09/05",39538,202,5,5,null,2.48,500000,600000,2475247],
        ["jorvajor.fact",null,"منتشر شده","21:00 1405/09/05",56067,1485,0,2,null,0,130000,156000,87542],
        ["fitness_fiit",null,"منتشر شده","21:00 1405/09/05",1513482,13016,23,9,null,0.18,2600000,3120000,199754],
        ["tejaratniaz",null,"منتشر شده","21:00 1405/09/05",19940,2153,4,3,null,0.19,150000,180000,69670],
        ["remember_tehran",null,"منتشر شده","21:28 1405/09/05",753258,2744,36,2,null,1.31,980000,1176000,357142],
        ["factance",null,"منتشر شده","22:00 1405/09/05",774051,48820,19,7,null,0.04,2200000,2640000,45063],
        ["time_healthy",null,"منتشر شده","22:00 1405/09/05",1082317,33697,150,30,null,0.45,1050000,1260000,31160],
        ["baamdadeno",null,"منتشر شده","10:00 1405/09/06",699611,14811,31,28,null,0.21,2000000,2400000,135034],
        ["tehranteravel",null,"منتشر شده","12:00 1405/09/06",448414,234,2,2,null,0.85,250000,300000,1068376],
        ["lili.red6",null,"منتشر شده","13:25 1405/09/06",390755,10702,29,93,null,0.27,600000,720000,56064],
        ["asanyevazi",null,"منتشر شده","15:00 1405/09/06",1204965,10193,12,5,null,0.12,3300000,3960000,323751],
        ["tehran_university_",null,"منتشر شده","15:00 1405/09/06",130412,3008,25,6,null,0.83,900000,1080000,299202],
        ["6atisheha",null,"منتشر شده","16:00 1405/09/06",669076,26742,39,15,null,0.15,2600000,3120000,97225],
        ["bebinbedoni",null,"منتشر شده","18:00 1405/09/06",1375253,37765,140,9,null,0.37,2015000,2418000,53356],
        ["fateme_alliizade",null,"منتشر شده","18:00 1405/09/06",1003560,22772,1087,4,null,4.77,2600000,3120000,114175],
        ["isfahan_university",null,"منتشر شده","18:00 1405/09/06",70579,4289,42,4,null,0.98,1460000,1752000,340405],
        ["carizma.officiall",null,"منتشر شده","19:00 1405/09/06",2572391,110114,90,57,null,0.08,5500000,6600000,49948],
        ["adhouse.official",null,"منتشر شده","20:00 1405/09/06",11076,379,4,6,null,1.06,450000,540000,1187335],
        ["chamranuni_selfies",null,"منتشر شده","20:00 1405/09/06",100624,4564,88,8,null,1.93,2145000,2574000,469982],
        ["banoye_ideall",null,"منتشر شده","20:00 1405/09/06",221990,4842,47,2,null,0.97,220000,264000,45435],
        ["topbadan",null,"منتشر شده","21:00 1405/09/06",316230,4123,9,4,null,0.22,400000,480000,97016],
        ["gafgraphi",null,"منتشر شده","22:00 1405/09/06",1524010,5561,104,2,null,1.87,1000000,1200000,179823],
        ["zendegi_o_aramesh",null,"منتشر شده","22:00 1405/09/06",1134807,57665,62,7,null,0.11,4500000,5400000,78036],
        ["fouri.akhbar",null,"منتشر شده","22:00 1405/09/06",1506262,75619,218,88,null,0.29,5000000,6000000,66120],
        ["karboom.io",null,"منتشر شده","23:00 1405/09/06",134555,3636,19,4,null,0.52,1200000,1440000,330033],
        ["armoosius",null,"عدم تایید ناشر به دلیل «عدم انتشار تبلیغ شامل کلمات خاص»",null,377559,null,null,null,null,null,3000000,3600000,null],
        ["motor_bunny",null,"عدم تایید ناشر به دلیل «در دسترس نبودن ناشر»",null,945087,null,null,null,null,null,3000000,3600000,null],
        ["simay_afzali",null,"عدم تایید ناشر به دلیل «در دسترس نبودن ناشر»",null,1386924,null,null,null,null,null,5000000,6000000,null],
        ["yalanboys",null,"عدم تایید ناشر به دلیل «در دسترس نبودن ناشر»",null,1478485,null,null,null,null,null,15000000,18000000,null],
        ["rahbarhesab",null,"عدم تایید ناشر به دلیل «سایر»",null,205417,null,null,null,null,null,4381000,5257200,null],
        ["geld_24",null,"عدم تایید ناشر به دلیل «تکمیل ظرفیت در بازه زمانی»",null,1098222,null,null,null,null,null,1950000,2340000,null],
        ["tehran_scholars",null,"عدم تایید ناشر به دلیل «عدم تطابق تبلیغ با محتوای پیج»",null,68365,null,null,null,null,null,400000,480000,null],
        ["fact._.you",null,"عدم تایید ناشر به دلیل «عدم تطابق تبلیغ با محتوای پیج»",null,647678,null,null,null,null,null,400000,480000,null],
        ["alirezaajafarzadeh",null,"عدم تایید ناشر به دلیل «در دسترس نبودن ناشر»",null,886619,null,null,null,null,null,25000000,30000000,null],
        ["hooshine.ir",null,"عدم تایید ناشر به دلیل «سایر»",null,2977443,null,null,null,null,null,2280000,2736000,null],
        ["hanie.bours",null,"عدم تایید ناشر به دلیل «مشکلات فنی پیج»",null,89149,null,null,null,null,null,2900000,3480000,null],
        ["akhbare.fori",null,"کنسل شده به دلیل «تکمیل ظرفیت در بازه زمانی»",null,1222082,null,null,null,null,null,2000000,2400000,null],
        ["hasheyehnews",null,"کنسل شده به دلیل «اتمام زمان تبلیغات»",null,1129975,null,null,null,null,null,1900000,2280000,null],
        ["picoplay",null,"کنسل شده به دلیل «تکمیل ظرفیت در بازه زمانی»",null,2586312,null,null,null,null,null,7000000,8400000,null],
        ["i_.muzic",null,"کنسل شده به دلیل «مشکلات فنی پیج»",null,642777,null,null,null,null,null,250000,300000,null],
        ["tarin.haa",null,"کنسل شده به دلیل «عدم تطابق تبلیغ با محتوای پیج»",null,1229766,null,null,null,null,null,1380000,1656000,null],
        ["kermanshahkurdaneh",null,"کنسل شده به دلیل «عدم انتشار تبلیغ شامل کلمات خاص»",null,976313,null,null,null,null,null,3200000,3840000,null],
        ["adan.land",null,"کنسل شده به دلیل «عدم تطابق تبلیغ با محتوای پیج»",null,105310,null,null,null,null,null,500000,600000,null],
        ["tarikh.negarr",null,"کنسل شده به دلیل «عدم انتشار تبلیغ شامل کلمات خاص»",null,656072,null,null,null,null,null,250000,300000,null],
        ["forushmotor",null,"کنسل شده به دلیل «اتمام زمان تبلیغات»",null,74487,null,null,null,null,null,200000,240000,null],
        ["yadegarihaaaa",null,"کنسل شده به دلیل «در دسترس نبودن ناشر»",null,1074398,null,null,null,null,null,400000,480000,null],
        ["akharinkhabar",null,"کنسل شده به دلیل «کنسلی به درخواست مشتری»",null,1771978,null,null,null,null,null,8000000,9600000,null],
        ["monster.facts",null,"کنسل شده به دلیل «عدم انتشار تبلیغ شامل کلمات خاص»",null,650466,null,null,null,null,null,280000,336000,null],
      ],
      total: ["مجموع",null,null,null,68677602,1090341,6565,742,0,0.61,95667000,114800400,87740]
    },
    minikarenStory: {
      linkClicks: 61,
      costToman: 38000000,
      metrics: [
        ['بازدید (Views)', 193511], ['تعامل (Interactions)', 629],
        ['تپ روی منشن اکسیراز (Sticker Taps)', 131], ['پاسخ (Replies)', 12],
        ['اشتراک‌گذاری (Shares)', 13], ['فعالیت پروفایل (Profile Activity)', 58],
        ['بازدید پروفایل (Profile Visits)', 56], ['دنبال‌کنندهٔ جدید (Follows)', 2],
        ['کل جابه‌جایی‌ها (Navigation)', 190461], ['جلو (Forward)', 169555],
        ['عقب (Back)', 12540], ['خروج (Exited)', 6094], ['استوری بعدی (Next Story)', 2272],
        ['سهم دنبال‌کنندگان از بازدید (Followers)', '۷۸٫۹٪'],
        ['سهم غیردنبال‌کنندگان از بازدید (Non-followers)', '۲۱٫۱٪']
      ]
    },
    influencerSheet: [
      { handle: 'minikaren_', costToman: 38000000, views: 193000, clicks: 131, shares: 13, existingChannel: true },
      { handle: 'fardin.karash', costToman: 255000000, views: 318500, clicks: null, shares: 3900, existingChannel: true },
      { handle: 'shahbmusavi3', costToman: 35000000, views: 8500, clicks: 50, shares: 1 },
      { handle: 'mitraa.and.avisa', costToman: 20000000, views: 26000, clicks: 73, shares: 12 },
      { handle: 'minipordel', costToman: 14000000, views: 8400, clicks: 32, shares: 7 }
    ],
    socialPost: {
      name: 'fardin karash',
      views: 318532,
      metrics: [
        ['بیننده (Viewers)', 223404], ['میانگین زمان تماشا (ثانیه)', 25],
        ['دنبال‌کنندهٔ جدید (Follows)', 37], ['پسند (Likes)', '۱۶ هزار'],
        ['نظر (Comments)', 290], ['بازنشر (Reposts)', 90],
        ['اشتراک‌گذاری (Shares)', '۳٫۹ هزار'], ['ذخیره (Saves)', 938]
      ],
      viewSources: [
        ['فید (Feed)', 70.2], ['تب ریلز (Reels Tab)', 20.7], ['اکسپلور (Explore)', 5.5],
        ['پروفایل (Profile)', 2.4], ['استوری (Stories)', 0.3]
      ],
      rates: [
        ['رد کردن (Skip Rate)', 43], ['اشتراک‌گذاری (Share Rate)', 1.7],
        ['پسند (Like Rate)', 7.1], ['ذخیره (Save Rate)', 0.4],
        ['بازنشر (Repost Rate)', 0], ['نظر (Comment Rate)', 0.1]
      ]
    },
    brandSearch: {
      impressions: { previous: 16471, current: 30626 },
      clicks: { previous: 14079, current: 26528 }
    },
    landingUtmEvents: {
      total: 71703,
      sources: [
        { source: 'sms', count: 25621 },
        { source: 'yektanet', count: 22370 },
        { source: 'tgju', count: 8333 },
        { source: 'khabaronline', count: 8217 },
        { source: 'Sabavision', count: 4615 },
        { source: 'social', count: 1167 },
        { source: 'instageram', count: 907 },
        { source: 'webpush', count: 396 },
        { source: 'socialmedia', count: 59 },
        { source: 'exiraz', count: 18 },
      ]
    },
    landingUtmSignupEvents: {
      period: '۱ تا ۹ آذر ۱۴۰۵',
      campaignFilter: 'bfriday',
      total: 1493,
      bySource: {
        'yektanet': 551,
        'social': 444,
        'sms': 350,
        'instageram': 83,
        'tgju': 27,
        'sabavision': 19,
        'khabaronline': 17,
        'webpush': 2,
      }
    },
    siteTrafficNov22To30: {
      channelNames: ["جستجوی ارگانیک","ارجاع از سایت","مستقیم","تبلیغات جستجو (Ads)","شبکه اجتماعی"],
      channelCounts: [[548194, 92887], [74821, 57566], [46152, 19983], [13698, 8337], [252, 153]],
      total: [683117, 177096],
      // Source, channel index, sessions, unique visitors.
      sources: [
        ['google', 0, 547604, 92628],
        ['(direct)', 2, 46152, 19983],
        ['yektanet', 1, 31745, 23490],
        ['google', 3, 13692, 8331],
        ['tgju', 1, 8079, 7183],
        ['khabaronline', 1, 7735, 6951],
        ['sms', 1, 7687, 3617],
        ['tapsell_web', 1, 7324, 6654],
        ['sabavision', 1, 4920, 4616],
        ['chavosh', 1, 2384, 2235],
        ['social', 1, 1573, 1416],
        ['bale', 1, 613, 192],
        ['zarebin', 0, 457, 208],
        ['webpush', 1, 422, 120],
        ['instageram', 1, 409, 382],
        ['tgju.org', 1, 397, 268],
        ['rubika', 1, 175, 105],
        ['offerto.ir', 1, 148, 128],
        ['instagram', 4, 101, 91],
        ['telegram', 4, 81, 13],
        ['khabaronline.ir', 1, 76, 52],
        ['yahoo', 0, 64, 8],
        ['socialmedia', 1, 60, 58],
        ['musicdel.ir', 1, 51, 42],
        ['asriran', 1, 50, 49],
        ['bing', 0, 48, 32],
        ['azkivam.com', 1, 45, 34],
        ['direct', 1, 45, 12],
        ['asriran_mainpage', 1, 41, 41],
        ['sms_ghesti', 1, 41, 7],
        ['ir.eitaa.messenger', 1, 36, 2],
        ['sms_khlfrush', 1, 36, 13],
        ['asiran', 1, 35, 17],
        ['chatgpt.com', 1, 35, 29],
        ['qr_enghelab', 1, 34, 2],
        ['moj3.ir', 1, 33, 22],
        ['aparat', 4, 31, 22],
        ['agahsazan', 1, 30, 30],
        ['daresfahankoojas.ir', 1, 30, 1],
        ['localhost', 1, 30, 8],
        ['chand', 1, 26, 3],
        ['panel.azkivam.com', 1, 26, 8],
        ['talair', 1, 26, 8],
        ['khabarfoori.com', 1, 25, 25],
        ['bale_general', 1, 23, 9],
        ['duckduckgo', 0, 19, 12],
        ['varzesh3', 1, 19, 6],
        ['panel.triboon.net', 1, 18, 5],
        ['eghtesadonline', 1, 17, 4],
        ['musics-fa.com', 1, 14, 3],
        ['ticket', 1, 13, 3],
        ['khabarpu.com', 1, 12, 10],
        ['bale_digipay_3percent', 4, 11, 8],
        ['bazu_ghesti', 4, 11, 3],
        ['facebook', 4, 11, 11],
        ['org.vidogram.messenger', 1, 11, 1],
        ['shahrekhabar', 1, 11, 11],
        ['story', 1, 11, 2],
        ['yotaab.com', 1, 11, 1],
        ['flyer', 1, 10, 2],
        ['hamshahrionline.ir', 1, 10, 8],
        ['shaadbin.ir', 1, 10, 5],
        ['exiraz', 1, 9, 4],
        ['zoomit_2.5_ghesti', 1, 9, 3],
        ['donya-e-eqtesad.com', 1, 8, 6],
        ['yn_utm_source_test', 1, 8, 8],
        ['bale_bazu24', 1, 7, 2],
        ['exiraz_24_iran_belg', 1, 7, 1],
        ['bale_ghesti', 1, 6, 3],
        ['chetor.com', 1, 6, 6],
        ['l.splus.ir', 1, 6, 6],
        ['torob', 3, 6, 6],
        ['bale_2g', 1, 5, 2],
        ['bale_chat', 1, 5, 2],
        ['daneshchi.ir', 1, 5, 3],
        ['systemmusic.ir', 1, 5, 1],
        ['admin-web.tapsell.ir', 1, 4, 2],
        ['biamusic.ir', 1, 4, 4],
        ['entekhab.ir', 1, 4, 2],
        ['alohafind.com', 1, 3, 1],
        ['apahkam.ir', 1, 3, 1],
        ['bazar.irna.ir', 1, 3, 3],
        ['ig', 4, 3, 3],
        ['khodrocafe.ir', 1, 3, 3],
        ['mahanmusic.net', 1, 3, 3],
        ['raz-tv.c154.darkube.ir', 1, 3, 1],
        ['rubika_general', 1, 3, 1],
        ['tala.ir', 1, 3, 3],
        ['the.best.gram', 1, 3, 1],
        ['uptune.ir', 1, 3, 3],
        ['alef.ir', 1, 2, 2],
        ['bale_10g', 4, 2, 1],
        ['bale_1g', 1, 2, 1],
        ['cardinfo.ir', 1, 2, 2],
        ['day1.ir', 1, 2, 2],
        ['download1music.ir', 1, 2, 2],
        ['esfahanemrooz.ir', 1, 2, 2],
        ['fararu.com', 1, 2, 2],
        ['gitarmuzic.com', 1, 2, 2],
        ['hamrah_cart_ghesti2.5', 1, 2, 2],
        ['mixahang.ir', 1, 2, 1],
        ['mowzo.ir', 1, 2, 2],
        ['musiceman.net', 1, 2, 2],
        ['musicsweb.ir', 1, 2, 2],
        ['nicmusic.net', 1, 2, 2],
        ['setare.com', 1, 2, 2],
        ['sheypoor.com', 1, 2, 1],
        ['yandex', 0, 2, 2],
        ['ahangdel.ir', 1, 1, 1],
        ['aparatutm_medium=recommendationutm_campaign=ghesti', 1, 1, 1],
        ['apartutm_medium=recommendationutm_campaign=product', 1, 1, 1],
        ['asanpardakht', 1, 1, 1],
        ['bahalmag.ir', 1, 1, 1],
        ['bale_10g', 1, 1, 1],
        ['baleads_20g', 4, 1, 1],
        ['bartarmusics.ir', 1, 1, 1],
      ]
    },
    pageViews: {
      total: 1148895,
      bySource: {
        'google': 919568,
        '(direct)': 96445,
        'yektanet': 44472,
        'sms': 23293,
        'khabaronline': 11234,
        'chavosh': 9917,
        'tgju': 9704,
        'tapsell_web': 9352,
        'sabavision': 5788,
        'social': 4923,
        'tgju.org': 2144,
        'bale': 1571,
        'webpush': 1345,
        'offerto.ir': 1222,
        'instageram': 823,
        'khabaronline.ir': 745,
        'zarebin': 662,
        'localhost': 388,
        'instagram': 375,
        'rubika': 344,
      }
    },
    completedPurchases: {
      total: 43,
      bySource: {
        google: 28,
        '(direct)': 12,
        bing: 3,
        'panel.azkivam.com': 3,
        sms: 3,
        ticket: 1
      }
    },
    addToCart: {
      total: 2780,
      bySource: {
        'google': 1311,
        '(direct)': 607,
        'yektanet': 197,
        'chavosh': 169,
        'sms': 151,
        'tgju.org': 123,
        'khabaronline': 28,
        'eghtesadonline.com': 26,
        'social': 17,
        'bale': 16,
        'azkivam.com': 14,
        'offerto.ir': 14,
        'entekhab.ir': 13,
        'tgju': 13,
        'khabaronline.ir': 9,
        'sabavision': 8,
        'webpush': 8,
        'bing': 5,
        'musics-fa.com': 5,
        'aparat': 3,
      }
    },
    weeklySiteSignupsBySource: {
      'yektanet': 684,
      'google': 656,
      'chavosh': 606,
      'social': 478,
      '(direct)': 374,
      'sms': 350,
      'tgju.org': 235,
      'instageram': 83,
      'offerto.ir': 57,
      'instagram': 51,
      'tapsell_web': 49,
      'musicdel.ir': 30,
      'tgju': 29,
      'khabaronline.ir': 26,
      'sabavision': 19,
      'khabaronline': 18,
      'aparat': 16,
      'khabarfoori.com': 12,
      'bale': 11,
    },
    smsPerformance: [
      { provider: 'تپسل', audience: 'علاقه‌مندان به بازارهای مالی و طلا', sessions: 238, signups: 98, costToman: 35000000 },
      { provider: 'نجوا', audience: 'مناطق ۱ تا ۳ و ۵ تهران', sessions: 780, signups: 116, costToman: 146227000 }
    ],
    tapsellAds: {
      clicks: 17400,
      sessions: 4900,
      signups: 49,
      costToman: 53759000
    },
    // Azar day, impressions, viewed impressions, valid clicks, invalid clicks, spend (toman), session-0.
    tapsellDaily: [
      [3, 1274550, 651755, 1329, 17, 2250000, 383],
      [4, 893483, 518698, 570, 6, 3010000, 194],
      [5, 722375, 509370, 429, 0, 3003000, 172],
      [6, 3115140, 2467590, 5451, 15, 20308000, 1631],
      [7, 4690562, 3519009, 9620, 134, 25188000, 2536],
      [8, 268212, 136427, 405, 104, 1396000, 157],
    ],
    channelTraffic: {
      sources: [
        { source: 'google', channel: 'جستجوی ارگانیک', sessions: 543815, uniqueVisitors: 92361 },
        { source: '(direct)', channel: 'مستقیم', sessions: 45734, uniqueVisitors: 19786 },
        { source: 'yektanet', channel: 'ارجاع از سایت', sessions: 31575, uniqueVisitors: 23380 },
        { source: 'google', channel: 'تبلیغات جستجو (Ads)', sessions: 13675, uniqueVisitors: 8330 },
        { source: 'tgju', channel: 'ارجاع از سایت', sessions: 7993, uniqueVisitors: 7106 },
        { source: 'khabaronline', channel: 'ارجاع از سایت', sessions: 7718, uniqueVisitors: 6940 },
        { source: 'sms', channel: 'ارجاع از سایت', sessions: 7675, uniqueVisitors: 3617 },
        { source: 'tapsell_web', channel: 'ارجاع از سایت', sessions: 7314, uniqueVisitors: 6654 },
        { source: 'sabavision', channel: 'ارجاع از سایت', sessions: 4887, uniqueVisitors: 4585 },
        { source: 'chavosh', channel: 'ارجاع از سایت', sessions: 2103, uniqueVisitors: 1967 },
        { source: 'social', channel: 'ارجاع از سایت', sessions: 1573, uniqueVisitors: 1416 },
        { source: 'bale', channel: 'ارجاع از سایت', sessions: 611, uniqueVisitors: 191 },
        { source: 'zarebin', channel: 'جستجوی ارگانیک', sessions: 456, uniqueVisitors: 208 },
        { source: 'webpush', channel: 'ارجاع از سایت', sessions: 422, uniqueVisitors: 120 },
        { source: 'instageram', channel: 'ارجاع از سایت', sessions: 409, uniqueVisitors: 382 },
        { source: 'tgju.org', channel: 'ارجاع از سایت', sessions: 396, uniqueVisitors: 267 },
        { source: 'rubika', channel: 'ارجاع از سایت', sessions: 171, uniqueVisitors: 102 },
        { source: 'offerto.ir', channel: 'ارجاع از سایت', sessions: 148, uniqueVisitors: 128 },
        { source: 'instagram', channel: 'شبکه اجتماعی', sessions: 101, uniqueVisitors: 91 },
        { source: 'telegram', channel: 'شبکه اجتماعی', sessions: 81, uniqueVisitors: 13 },
        { source: 'khabaronline.ir', channel: 'ارجاع از سایت', sessions: 76, uniqueVisitors: 52 },
        { source: 'yahoo', channel: 'جستجوی ارگانیک', sessions: 64, uniqueVisitors: 8 },
        { source: 'socialmedia', channel: 'ارجاع از سایت', sessions: 60, uniqueVisitors: 58 },
        { source: 'musicdel.ir', channel: null, sessions: null, uniqueVisitors: null },
      ],
      channels: [
        { name: 'جستجوی ارگانیک', sessions: 544404, uniqueVisitors: 92620 },
        { name: 'ارجاع از سایت', sessions: 74197, uniqueVisitors: 57066 },
        { name: 'مستقیم', sessions: 45734, uniqueVisitors: 19786 },
        { name: 'تبلیغات جستجو', sessions: 13681, uniqueVisitors: 8336 },
        { name: 'شبکه اجتماعی', sessions: 251, uniqueVisitors: 152 }
      ],
      total: { name: 'مجموع گزارش', sessions: 678267, uniqueVisitors: 176144 }
    },
    backendAttribution: {
      reportedTotal: 70413,
      reportedSignupEvents: 1492,
      signupEventsBySource: {
        'yektanet': 551,
        'social': 444,
        'sms': 350,
        'instageram': 83,
        'tgju': 26,
        'Sabavision': 19,
        'khabaronline': 17,
        'webpush': 2,
      },
      sources: [
        { source: 'sms', count: 25284 },
        { source: 'yektanet', count: 21919 },
        { source: 'khabaronline', count: 8207 },
        { source: 'tgju', count: 7811 },
        { source: 'Sabavision', count: 4607 },
        { source: 'social', count: 1236 },
        { source: 'instageram', count: 907 },
        { source: 'webpush', count: 357 },
        { source: 'socialmedia', count: 59 },
        { source: 'exiraz', count: 18 },
      ]
    },
    reachPages: {
      budgetToman: 100000000,
      pages: 88,
      uniqueImpressions: 1100000,
      signups: 83,
      costToman: 95667000
    },
    tapsellSms: {
      budgetToman: 35000000,
      spentToman: 35000000,
      reachedCarrier: 3970,
      delivered: 94726,
      notReachedPhone: 568,
      blacklisted: 736
    },
    najvaSms: [
      { name: "اکسیراز پارت اول", dateTime: "۱۴۰۵/۰۹/۰۲، ۱۶:۴۷", sent: 121706, delivered: 120789, clicks: 192, ctr: 0.20, cost: 48677600 },
      { name: "اکسیراز پارت دوم", dateTime: "۱۴۰۵/۰۹/۰۴، ۱۹:۰۰", sent: 121987, delivered: 121590, clicks: 248, ctr: 0.26, cost: 48760000 },
      { name: "اکسیراز پارت ۳ یک", dateTime: "۱۴۰۵/۰۹/۰۵، ۱۹:۰۰", sent: 60999, delivered: 59810, clicks: 199, ctr: 0.37, cost: 24397200 },
      { name: "اکسیراز پارت ۳ دو", dateTime: "۱۴۰۵/۰۹/۰۶، ۱۰:۰۰", sent: 60990, delivered: 44475, clicks: 141, ctr: 0.35, cost: 24393200 }
    ],
    yektanetBalanceToman: 19458487,
    yektanet: [
      { name: "درون‌اپلیکیشنی رویداد تگ", code: "Inapp-winzy-bfriday1405", cost: 28600000, impressions: 5422, clicks: 761, sessions: 894, landingSessions: 889, leads: 557 },
      { name: "درون‌اپلیکیشنی کلیکی", code: "Inapp-cpc-bfriday1405", cost: 26274500, impressions: 1937047, clicks: 7514, sessions: 7560, landingSessions: 7563, leads: 112 },
      { name: "پویا ریتارگتینگ", code: "pooya_rtg-all-tom", cost: 21310143, impressions: 1124611, clicks: 4590, sessions: 4222, landingSessions: 2362, leads: 28 },
      { name: "پویا محتوایی", code: "pouya-cont-bfriday1405", cost: 21140669, impressions: 826998, clicks: 2318, sessions: 1250, landingSessions: 1248, leads: 39 },
      { name: "پوش سئو", code: "push_seo", cost: 19727500, impressions: 2885124, clicks: 4932, sessions: 4594, landingSessions: 3176, leads: 88 },
      { name: "پویا خبری", code: "p-cont-news", cost: 11994824, impressions: 2642153, clicks: 1602, sessions: 808, landingSessions: 804, leads: 24 },
      { name: "پوش بلک‌فرایدی", code: "push-bfriday1405", cost: 11940000, impressions: 1973253, clicks: 2985, sessions: 2681, landingSessions: 2610, leads: 65 },
      { name: "ریتارگتینگ محصول", code: "product-rtg-all", cost: 5513285, impressions: 305908, clicks: 1220, sessions: 1317, landingSessions: 57, leads: 19 },
      { name: "پویا ریتارگتینگ بلک‌فرایدی", code: "pouya-rtg-blackF", cost: 3373307, impressions: 30785, clicks: 264, sessions: 255, landingSessions: 256, leads: 3 },
      { name: "پویا محتوایی", code: "p-cont-self-rmz", cost: 2737849, impressions: 131770, clicks: 233, sessions: 138, landingSessions: 136, leads: 14 },
    ],
    sales: {
      offline: { current: 250, previous: 150 },
      online: { current: 43, previous: 51 }
    },
    previousMau: 87779,
    dashboardMau: 290280,
    note: "عدد MAU از تصویر داشبورد با بازهٔ نمایش تا ۸ آذر برداشته شده است. درصد تغییر با مقایسهٔ این عدد و MAU ماه قبل محاسبه شده است."
  },

  /* ---- گزارش صباویژن — روتین ماهانه ---- */
  monthlyRoutine: {
    snappAd: { startDate: '2026-12-12', startDateFa: '۲۱ آذر ۱۴۰۵' },
    yektanetPayments: [
      { requestedAt: '2026-10-28', amountToman: 400000000, purpose: 'منبع تأمین هزینهٔ تبلیغات بلک‌فرایدی یکتانت' },
      { requestedAt: '2026-11-03', amountToman: 360000000, purpose: 'پرداخت پارت ۲ TGJU از طریق پنل یکتانت' }
    ],
    tapsellBalanceToman: 331738541,
    najva: {
      label: "پیامک نجوا — بلک فرایدی",
      recordedAt: "2026-11-23",
      contractAmountToman: 160000000,
      channel: "sms",
      occasion: "بلک فرایدی",
      balanceToman: 2479600,
      paidToman: null,
      paymentStatus: "unknown"
    },
    tgju: {
      label: "بنر جدید TGJU — موبایل و دسکتاپ",
      recordedAt: "2026-11-23",
      contractAmountToman: 950000000,
      paidToman: 475000000,
      devices: ["mobile", "desktop"],
      startDate: "2026-11-23",
      startDateFa: "۲ آذر ۱۴۰۵",
      endDateFa: "۱۶ آذر ۱۴۰۵",
      monthlyPlacementViews: 75000000,
      status: "started",
      statusLabel: "اکران شد"
    },
    khabaronline: {
      label: "تمدید خبرآنلاین",
      recordedAt: "2026-11-23",
      contractAmountToman: 680000000,
      monthlyViews: { min: 50000000, max: 70000000 },
      paidToman: 340000000
    },
    chavosh: {
      label: "قرارداد چاوش",
      contractDate: "2026-11-22",
      contractDateFa: "۱ آذر ۱۴۰۵",
      contractAmountToman: 1000000000,
      paymentDate: "2026-11-24",
      paymentDateFa: "۳ آذر ۱۴۰۵",
      paidToman: 550000000,
      weeklyReport: {
        period: '۷ تا ۱۳ آذر ۱۴۰۵',
        endDate: '2026-12-04',
        signups: 2823,
        costToman: 169380000,
        clicks: 13709,
        publishedAds: 356,
        views: 1724000,
        measuredLinks: 125,
        balanceToman: 331020000
      }
    },
    sabavision: {
      label: "گزارش صباویژن",
      currentCreditToman: 2477000000,
      costPerViewToman: 220,
      monthlyViews: 100000
    }
  },

  /* ---- اطلاعات کلی کمپین (نوار پیشرفت بالای صفحه) ---- */
  meta: {
    name: "لیگ ۲۴ عیار اکسیراز",
    slogan: "جایی که پیش‌بینی تو، طلا میشه!",
    tagline: "با پیش‌بینی‌های درست، شمش ۲۴ عیار ببر",
    totalDays: 39,
    currentDay: 39,
    totalMatches: 104,
    matchesPlayed: 104,
    nextDeadlineLabel: "پایان کمپین",
    nextDeadlineDate: "۲۹ تیر",
    lastUpdated: "۳۱ تیر ۱۴۰۵ — ۱۴:۰۰"
  },

  /* ---- کارت‌های KPI اصلی ---- */
  kpis: {
    signups:          32424,   // واقعی — بازیکنان کمپین (participants akhari)
    siteSignups:      33867,   // واقعی — کل ثبت‌نام سایت اکسیراز در بازه کمپین (۲۱ خرداد تا ۲۸ تیر)
    signupsPrev:      29050,   // قبلی — participants18july.csv (تا ۲۷ تیر)
    signupsDay0:      500,     // روز قبل افتتاحیه — ۱۹ خرداد
    signupsTarget:    0,
    activeUsersAvg:   32424,   // واقعی — کل بازیکنان فعال کمپین
    totalPredictions: 475420,  // واقعی — از پنل
    visits:           155412,
    totalSpendToman:  0        // از مجموع کانال‌ها محاسبه می‌شود
  },

  /* ---- روند روزانه — سشن و رویداد از نمودار پنل (تقریبی) ---- */
  daily: [
    { date: "۲۱ خرداد", signups: 427,  predictions: 22000, activeUsers: 7000,  event: "افتتاحیه" },
    { date: "۲۲ خرداد", signups: 1107, predictions: 57000, activeUsers: 9000  },
    { date: "۲۳ خرداد", signups: 1204, predictions: 62000, activeUsers: 9500  },
    { date: "۲۴ خرداد", signups: 1243, predictions: 64000, activeUsers: 9500  },
    { date: "۲۵ خرداد", signups: 1107, predictions: 57000, activeUsers: 5500,  event: "ددلاین پیش‌بینی ایران" },
    { date: "۲۶ خرداد", signups: 1010, predictions: 52000, activeUsers: 9000  },
    { date: "۲۷ خرداد", signups: 1204, predictions: 62000, activeUsers: 9000  },
    { date: "۲۸ خرداد", signups: 1068, predictions: 55000, activeUsers: 6500,  event: "ددلاین براکت" },
    { date: "۲۹ خرداد", signups: 855,  predictions: 44000, activeUsers: 6000  },
    { date: "۳۰ خرداد", signups: 738,  predictions: 38000, activeUsers: 8000  },
    { date: "۳۱ خرداد", signups: 855,  predictions: 44000, activeUsers: 5500  },
    { date: "۱ تیر",    signups: 524,  predictions: 27000, activeUsers: 9400  },
    { date: "۲ تیر",    signups: 466,  predictions: 24000, activeUsers: 7000  },
    { date: "۳ تیر",    signups: 369,  predictions: 19000, activeUsers: 5800  },
    { date: "۴ تیر",    signups: 369,  predictions: 19000, activeUsers: 5800  },
    { date: "۵ تیر",    signups: 388,  predictions: 20000, activeUsers: 6200  },
    { date: "۶ تیر",    signups: 719,  predictions: 37000, activeUsers: 8000  },
    { date: "۷ تیر",    signups: 369,  predictions: 19000, activeUsers: 5200, event: "شروع مرحله حذفی" },
    { date: "۸ تیر",    signups: 1237, predictions: 32000, activeUsers: 9200 },
    { date: "۹ تیر",    signups: 1237, predictions: 31000, activeUsers: 8800 },
    { date: "۱۰ تیر",   signups: 1237, predictions: 30000, activeUsers: 8600 },
    { date: "۱۱ تیر",   signups: 1237, predictions: 29000, activeUsers: 8200 },
    { date: "۱۲ تیر",   signups: 1237, predictions: 28000, activeUsers: 7800 },
    { date: "۱۳ تیر",   signups: 1237, predictions: 27000, activeUsers: 7400 },
    { date: "۱۴ تیر",   signups: 508,  predictions: 26000, activeUsers: 7100 },
    { date: "۱۵ تیر",   signups: 508,  predictions: 25500, activeUsers: 6900 },
    { date: "۱۶ تیر",   signups: 508,  predictions: 25000, activeUsers: 6800 },
    { date: "۱۷ تیر",   signups: 508,  predictions: 25000, activeUsers: 6700 },
    { date: "۱۸ تیر",   signups: 508,  predictions: 24500, activeUsers: 6600 },
    { date: "۱۹ تیر",   signups: 508,  predictions: 24500, activeUsers: 6500 },
    { date: "۲۰ تیر",   signups: 508,  predictions: 24300, activeUsers: 6500 },
    { date: "۲۱ تیر",   signups: 507,  predictions: 24269, activeUsers: 6393 },
    { date: "۲۲ تیر",   signups: 507,  predictions: 24269, activeUsers: 6393 },
    { date: "۲۳ تیر",   signups: 507,  predictions: 24269, activeUsers: 6393 },
    { date: "۲۴ تیر",   signups: 507,  predictions: 24269, activeUsers: 6393 },
    { date: "۲۵ تیر",   signups: 507,  predictions: 24269, activeUsers: 6393 },
    { date: "۲۶ تیر",   signups: 507,  predictions: 24269, activeUsers: 6393 },
    { date: "۲۷ تیر",   signups: 507,  predictions: 5917,  activeUsers: 1902, event: "فینال جام جهانی" },
    { date: "۲۸ تیر",   signups: 1687, predictions: 11674, activeUsers: 2730 },
    { date: "۲۹ تیر",   signups: 1687, predictions: 17430, activeUsers: 3559, event: "پایان کمپین" },
  ],

  /* ---- قیف اکتساب ---- */
  funnel: {
    visits:          155412,  // واقعی
    signups:         32424,
    firstPrediction: 0,
    returning:       0
  },

  /* ---- عملکرد کانال‌ها — داده سه بازه زمانی از پنل آنالیتیکس ---- */
  channels: [
    { source:"direct",     label:"مستقیم",                              spendToman:0,
      today:   {sessions:1256,   pageViews:3111,   events:5654,   signups:1141 },
      week7:   {sessions:9673,   pageViews:24379,  events:44916,  signups:8702 },
      month30: {sessions:64118,  pageViews:146054, events:247903, signups:60348},
      campaign:{sessions:102421, pageViews:253668, events:525170, signups:94775} },

    { source:"google",     label:"گوگل — ارگانیک",                     spendToman:0,
      today:   {sessions:1272,   pageViews:3109,   events:8167,   signups:794  },
      week7:   {sessions:12565,  pageViews:30297,  events:90292,  signups:7974 },
      month30: {sessions:58131,  pageViews:139528, events:370553, signups:38820},
      campaign:{sessions:80281,  pageViews:200329, events:552761, signups:52621} },

    { source:"khabaronline", label:"خبرآنلاین — بنر استیکی",           spendToman:620000000,
      today:   {sessions:609,    pageViews:696,    events:2744,   signups:7   },
      week7:   {sessions:9967,   pageViews:11561,  events:23459,  signups:100 },
      month30: {sessions:35967,  pageViews:41840,  events:79307,  signups:399 },
      campaign:{sessions:66885,  pageViews:77393,  events:149466, signups:632 } },

    { source:"zoomit",     label:"زومیت — بنر استیکی",                 spendToman:180000000,
      today:   {sessions:76,     pageViews:93,     events:137,    signups:6   },
      week7:   {sessions:1490,   pageViews:1683,   events:2732,   signups:48  },
      month30: {sessions:12877,  pageViews:14080,  events:20255,  signups:260 },
      campaign:{sessions:19281,  pageViews:21368,  events:31633,  signups:463 } },

    { source:"asanpardakht", label:"آسان‌پرداخت — ترنزکشن (A/B)",     spendToman:95000000,
      today:   {sessions:0, pageViews:0, events:0, signups:0},
      week7:   {sessions:0, pageViews:0, events:0, signups:0},
      month30: {sessions:0, pageViews:0, events:0, signups:0},
      campaign:{sessions:610, pageViews:743, events:1238, signups:54} },

    { source:"asriran",    label:"عصر ایران — بنر",                    spendToman:150000000,
      today:   {sessions:282,    pageViews:309,    events:487,    signups:6   },
      week7:   {sessions:2207,   pageViews:2486,   events:3631,   signups:70  },
      month30: {sessions:15832,  pageViews:18627,  events:31191,  signups:353 },
      campaign:{sessions:23812,  pageViews:27787,  events:45277,  signups:490 } },

    { source:"asanpardakht_sms", label:"آسان‌پرداخت — پیامک",         spendToman:32000000,
      today:   {sessions:0,   pageViews:0,    events:0,    signups:0  },
      week7:   {sessions:3,   pageViews:6,    events:15,   signups:3  },
      month30: {sessions:46,  pageViews:90,   events:137,  signups:44 },
      campaign:{sessions:448, pageViews:1545, events:2484, signups:428} },

    { source:"exiraz_sms24", label:"پیامک اکسیراز — عمومی",           spendToman:18000000,
      today:   {sessions:1,   pageViews:1,    events:1,    signups:1  },
      week7:   {sessions:7,   pageViews:10,   events:20,   signups:7  },
      month30: {sessions:71,  pageViews:134,  events:198,  signups:70 },
      campaign:{sessions:810, pageViews:3294, events:4492, signups:799} },

    { source:"exiraz_24_iran_belg", label:"پیامک اکسیراز — ایران/بلژیک", spendToman:0,
      today:   {sessions:0,    pageViews:0,    events:0,    signups:0   },
      week7:   {sessions:1,    pageViews:2,    events:2,    signups:1   },
      month30: {sessions:305,  pageViews:637,  events:830,  signups:304 },
      campaign:{sessions:1095, pageViews:2463, events:5937, signups:1089} },

    { source:"exiraz_24_reminder", label:"پیامک اکسیراز — یادآور",    spendToman:0,
      today:   {sessions:1,   pageViews:2,    events:2,    signups:1  },
      week7:   {sessions:2,   pageViews:3,    events:3,    signups:2  },
      month30: {sessions:12,  pageViews:25,   events:33,   signups:12 },
      campaign:{sessions:966, pageViews:2692, events:8211, signups:961} },

    { source:"exiraz_24_reminder1", label:"پیامک اکسیراز — یادآور ۱", spendToman:0,
      today:   {sessions:0,   pageViews:0,    events:0,    signups:0  },
      week7:   {sessions:1,   pageViews:2,    events:2,    signups:1  },
      month30: {sessions:120, pageViews:172,  events:199,  signups:120},
      campaign:{sessions:983, pageViews:2479, events:6329, signups:974} },

    { source:"exiraz_24_sms_iran_new1stmatch", label:"پیامک اکسیراز — اولین بازی ایران", spendToman:0,
      today:   {sessions:1,   pageViews:2,    events:2,    signups:1  },
      week7:   {sessions:32,  pageViews:56,   events:68,   signups:32 },
      month30: {sessions:170, pageViews:256,  events:294,  signups:170},
      campaign:{sessions:798, pageViews:1915, events:5783, signups:796} },

    { source:"exiraz_24_1stretention", label:"پیامک اکسیراز — ریتنشن", spendToman:0,
      today:   {sessions:0,   pageViews:0,    events:0,    signups:0  },
      week7:   {sessions:3,   pageViews:4,    events:4,    signups:3  },
      month30: {sessions:709, pageViews:1770, events:3929, signups:705},
      campaign:{sessions:709, pageViews:1770, events:3929, signups:705} },

    { source:"exiraz_24_gardananade2", label:"پیامک اکسیراز — گرداننده ۲", spendToman:0,
      today:   {sessions:25,   pageViews:65,   events:65,   signups:25  },
      week7:   {sessions:158,  pageViews:362,  events:418,  signups:155 },
      month30: {sessions:1560, pageViews:2979, events:4439, signups:1554},
      campaign:{sessions:1561, pageViews:2980, events:4450, signups:1555} },

    { source:"exiraz_24_iran_egypt", label:"پیامک اکسیراز — ایران/مصر", spendToman:0,
      today:   {sessions:0, pageViews:0, events:0, signups:0},
      week7:   {sessions:0, pageViews:0, events:0, signups:0},
      month30: {sessions:3, pageViews:3, events:3, signups:3},
      campaign:{sessions:3, pageViews:3, events:3, signups:3} },

    { source:"l24sabavision", label:"صباویژن — لینک",                 spendToman:0,
      today:   {sessions:0,    pageViews:0,    events:0,    signups:0 },
      week7:   {sessions:0,    pageViews:0,    events:0,    signups:0 },
      month30: {sessions:22,   pageViews:26,   events:26,   signups:0 },
      campaign:{sessions:4075, pageViews:4399, events:5559, signups:50} },

    { source:"l24jaryan",  label:"جریان — لینک داخلی",               spendToman:0,
      today:   {sessions:1,    pageViews:2,    events:12,   signups:1   },
      week7:   {sessions:5,    pageViews:6,    events:26,   signups:5   },
      month30: {sessions:73,   pageViews:111,  events:164,  signups:73  },
      campaign:{sessions:3015, pageViews:6924, events:21907,signups:1211} },

    { source:"bale_bazu24", label:"بله — بازو",                       spendToman:0,
      today:   {sessions:5,    pageViews:7,    events:7,    signups:5   },
      week7:   {sessions:21,   pageViews:31,   events:64,   signups:21  },
      month30: {sessions:131,  pageViews:165,  events:233,  signups:131 },
      campaign:{sessions:1459, pageViews:5969, events:9930, signups:1425} },

    { source:"l24bale",    label:"بله — لیگ ۲۴",                      spendToman:0,
      today:   {sessions:16,   pageViews:59,   events:106,  signups:16  },
      week7:   {sessions:120,  pageViews:283,  events:473,  signups:120 },
      month30: {sessions:1256, pageViews:2304, events:2866, signups:1251},
      campaign:{sessions:2044, pageViews:4802, events:7657, signups:2031} },

    { source:"l24agahsazan", label:"آگاه‌سازان — لینک",               spendToman:0,
      today:   {sessions:0,   pageViews:0,    events:0,    signups:0  },
      week7:   {sessions:2,   pageViews:2,    events:5,    signups:1  },
      month30: {sessions:28,  pageViews:52,   events:121,  signups:27 },
      campaign:{sessions:783, pageViews:2586, events:5194, signups:769} },

    { source:"l24instagram", label:"اینستاگرام — لینک",               spendToman:0,
      today:   {sessions:0,   pageViews:0,    events:0,    signups:0  },
      week7:   {sessions:3,   pageViews:4,    events:4,    signups:3  },
      month30: {sessions:117, pageViews:213,  events:340,  signups:110},
      campaign:{sessions:439, pageViews:1219, events:3145, signups:354} },

    { source:"l24chavosh", label:"چاووش — لینک",                      spendToman:0,
      today:   {sessions:4,   pageViews:5,    events:6,    signups:4  },
      week7:   {sessions:16,  pageViews:23,   events:35,   signups:15 },
      month30: {sessions:389, pageViews:959,  events:1697, signups:378},
      campaign:{sessions:404, pageViews:984,  events:1734, signups:390} },

    { source:"l24telegram", label:"تلگرام — لیگ ۲۴",                  spendToman:0,
      today:   {sessions:0, pageViews:0,  events:0,  signups:0},
      week7:   {sessions:0, pageViews:0,  events:0,  signups:0},
      month30: {sessions:1, pageViews:2,  events:2,  signups:1},
      campaign:{sessions:5, pageViews:33, events:33, signups:5} },

    { source:"l24aparat",  label:"آپارات",                            spendToman:0,
      today:   {sessions:0,  pageViews:0,  events:0,   signups:0 },
      week7:   {sessions:0,  pageViews:0,  events:0,   signups:0 },
      month30: {sessions:1,  pageViews:2,  events:2,   signups:0 },
      campaign:{sessions:80, pageViews:148,events:302, signups:29} },

    { source:"instagram",  label:"اینستاگرام — ارگانیک",              spendToman:0,
      today:   {sessions:1,   pageViews:2,   events:2,    signups:1  },
      week7:   {sessions:46,  pageViews:67,  events:194,  signups:19 },
      month30: {sessions:197, pageViews:386, events:903,  signups:95 },
      campaign:{sessions:309, pageViews:694, events:1592, signups:153} },

    { source:"telegram",   label:"تلگرام",                            spendToman:0,
      today:   {sessions:8,   pageViews:24,  events:35,   signups:8  },
      week7:   {sessions:44,  pageViews:110, events:136,  signups:44 },
      month30: {sessions:273, pageViews:686, events:838,  signups:270},
      campaign:{sessions:332, pageViews:886, events:1356, signups:324} },

    { source:"facebook",   label:"فیسبوک",                            spendToman:0,
      today:   {sessions:0,  pageViews:0, events:0, signups:0},
      week7:   {sessions:2,  pageViews:2, events:2, signups:0},
      month30: {sessions:13, pageViews:13,events:13,signups:0},
      campaign:{sessions:58, pageViews:58,events:58,signups:0} },

    { source:"chatgpt",    label:"ChatGPT",                           spendToman:0,
      today:   {sessions:0, pageViews:0,  events:0,  signups:0},
      week7:   {sessions:0, pageViews:0,  events:0,  signups:0},
      month30: {sessions:5, pageViews:12, events:23, signups:4},
      campaign:{sessions:6, pageViews:13, events:24, signups:4} },

    { source:"yahoo",      label:"یاهو",                              spendToman:0,
      today:   {sessions:0, pageViews:0,  events:0,  signups:0},
      week7:   {sessions:0, pageViews:0,  events:0,  signups:0},
      month30: {sessions:4, pageViews:18, events:74, signups:2},
      campaign:{sessions:4, pageViews:18, events:74, signups:2} },

    { source:"bing",       label:"بینگ",                              spendToman:0,
      today:   {sessions:0, pageViews:0,  events:0,  signups:0},
      week7:   {sessions:0, pageViews:0,  events:0,  signups:0},
      month30: {sessions:6, pageViews:12, events:53, signups:5},
      campaign:{sessions:8, pageViews:15, events:56, signups:6} },

    { source:"linkedin",   label:"لینکدین",                           spendToman:0,
      today:   {sessions:0,  pageViews:0,  events:0,   signups:0 },
      week7:   {sessions:0,  pageViews:0,  events:0,   signups:0 },
      month30: {sessions:3,  pageViews:10, events:30,  signups:3 },
      campaign:{sessions:35, pageViews:61, events:163, signups:13} },

    { source:"twitter",    label:"توییتر",                            spendToman:0,
      today:   {sessions:0, pageViews:0, events:0, signups:0},
      week7:   {sessions:0, pageViews:0, events:0, signups:0},
      month30: {sessions:1, pageViews:1, events:4, signups:0},
      campaign:{sessions:1, pageViews:1, events:4, signups:0} },

    { source:"duckduckgo", label:"داک‌داک‌گو",                         spendToman:0,
      today:   {sessions:1, pageViews:3, events:3, signups:1},
      week7:   {sessions:1, pageViews:3, events:3, signups:1},
      month30: {sessions:3, pageViews:7, events:7, signups:3},
      campaign:{sessions:3, pageViews:7, events:7, signups:3} },

    { source:"yeklist",    label:"یکلیست",                            spendToman:0,
      today:   {sessions:0, pageViews:0, events:0, signups:0},
      week7:   {sessions:0, pageViews:0, events:0, signups:0},
      month30: {sessions:1, pageViews:4, events:4, signups:1},
      campaign:{sessions:1, pageViews:4, events:4, signups:1} },
  ],

  /* ---- بازه‌های زمانی (جایگزین قیف اکتساب) ---- */
  periods: [
    { label: "۷ روز",      sessions: 44485,  pageViews: 88962,  events: 181221,  userSessions: 27616  },
    { label: "۳۰ روز",     sessions: 156282, pageViews: 326957, events: 778450,  userSessions: 79018  },
    { label: "کل کمپین",   sessions: 313724, pageViews: 629250, events: 1405962, userSessions: 163115 },
  ],

  /* ---- منبع ورود بازیکنان (از فایل participants-new.csv — ۲۱٬۹۴۵ نفر) ---- */
  sourceBreakdown: [
    { source: "google",                         label: "گوگل",                          count: 19041 },
    { source: "direct",                         label: "مستقیم",                        count: 8463  },
    { source: "l24jaryan",                      label: "جریان",                         count: 909   },
    { source: "bale_bazu24",                    label: "بله — بازو",                   count: 495   },
    { source: "exiraz_sms24",                   label: "پیامک اکسیراز — عمومی",        count: 451   },
    { source: "unknown",                        label: "منبع نامشخص",                   count: 429   },
    { source: "l24agahsazan",                   label: "آگاه‌سازان",                   count: 336   },
    { source: "khabaronline",                   label: "خبرآنلاین",                    count: 330   },
    { source: "zoomit",                         label: "زومیت",                        count: 300   },
    { source: "asriran",                        label: "عصر ایران",                    count: 294   },
    { source: "l24bale",                        label: "بله — لیگ ۲۴",                count: 269   },
    { source: "l24chavosh",                     label: "چاووش",                         count: 262   },
    { source: "asanpardakht_sms",               label: "آسان‌پرداخت — پیامک",          count: 235   },
    { source: "exiraz_24_reminder1",            label: "پیامک اکسیراز — یادآور ۱",     count: 222   },
    { source: "l24instagram",                   label: "اینستاگرام — لینک",            count: 96    },
    { source: "exiraz_24_reminder",             label: "پیامک اکسیراز — یادآور",       count: 65    },
    { source: "l24sabavision",                  label: "صباویژن",                      count: 43    },
    { source: "asanpardakht",                   label: "آسان‌پرداخت",                  count: 36    },
    { source: "instagram",                      label: "اینستاگرام",                   count: 30    },
    { source: "exiraz_24_iran_belg",            label: "پیامک اکسیراز — ایران/بلژیک",  count: 20    },
    { source: "exiraz_24_1stretention",         label: "پیامک اکسیراز — ریتنشن",       count: 20    },
    { source: "exiraz_24_sms_iran_new1stmatch", label: "پیامک اکسیراز — اولین بازی",  count: 15    },
    { source: "exiraz_24_gardananade2",         label: "پیامک اکسیراز — گرداننده ۲",  count: 13    },
    { source: "telegram",                       label: "تلگرام",                       count: 13    },
    { source: "linkedin",                       label: "لینکدین",                      count: 10    },
    { source: "l24aparat",                      label: "آپارات",                       count: 18    },
    { source: "l24telegram",                    label: "تلگرام — لیگ ۲۴",             count: 4     },
    { source: "chatgpt",                        label: "ChatGPT",                      count: 4     },
    { source: "bing",                           label: "بینگ",                         count: 1     },
  ],

  /* ---- پیش‌بینی به تفکیک نوع (منتظر داده واقعی) ---- */
  predictionTypes: [
    { name: "پیش‌بینی روزانه بازی‌ها",    count: 0 },
    { name: "براکت ۳۲ تیم (۴۰۰ امتیاز)", count: 0 },
    { name: "چیدمان حذفی (۲۰۰ امتیاز)",  count: 0 },
    { name: "پیش‌بینی قهرمان",            count: 0 },
    { name: "آقای گل",                    count: 0 },
    { name: "بهترین بازیساز",             count: 0 },
    { name: "پیش‌بینی‌های ویژه ایران",     count: 0 },
  ],

  /* ---- متریک‌های نگهداشت و تعامل ---- */
  retention: {
    invites:          4708,      // واقعی — REFERRAL
    invitePoints:     23118,    // واقعی — جمع امتیاز معرفی
    gmQuestions:      5657,     // واقعی — GM_QUESTION
    gmQuestionPoints: 1620250,  // واقعی — جمع امتیاز سوالات گرداننده
    streakBonus:      18307,    // واقعی — STREAK_BONUS (حضور سری)
    streakPoints:     257074,   // واقعی — جمع امتیاز سری
    matchScored:      281356,   // واقعی — MATCH (پیش‌بینی‌های امتیازگرفته)
    matchPoints:      8399241,  // واقعی — جمع امتیاز بازی‌ها
    missionCount:     430,      // واقعی — MISSION (فالو اینستاگرام تأییدشده)
    missionPoints:    129000,   // واقعی — جمع امتیاز ماموریت
    longtermCount:    3519,     // واقعی — LONGTERM (بلندمدت)
    longtermPoints:   591811,   // واقعی — جمع امتیاز بلندمدت
    bracketCount:     17007,    // واقعی — BRACKET (جدول حذفی)
    bracketPoints:    781467,   // واقعی — جمع امتیاز جدول حذفی
    joinBonusCount:   32424,    // واقعی — JOIN_BONUS (امتیاز شرکت)
    joinBonusPoints:  32424,    // واقعی — جمع امتیاز شرکت
    followers:        1514,     // واقعی — فالوو به‌عنوان ماموریت
    hatTricks:    0,
    elixirsGiven: 0,
    streak7:      0,
    streak14:     0,
    streak30:     0
  },

  /* ---- کاربران جدید در برابر قدیمی ---- */
  users: {
    newUsers: 0,
    oldUsers: 0
  },

  /* ---- پیش‌بینی‌های ویژه‌ی تیم ملی ایران ---- */
  iran: {
    ascensionGuess:   0,
    firstScorerGuess: 0,
    bestResultGuess:  0
  }
};

window.CAMPAIGN_DATA = CAMPAIGN_DATA;
