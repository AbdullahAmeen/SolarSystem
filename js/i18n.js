// All text on the page, in each language. To add a language, copy one block
// (for example `en`), translate it, and add an <option> to #lang-select.
// The chosen language is remembered in the browser (localStorage).
(function () {
    const NASA_PLANETS = 'https://science.nasa.gov/solar-system/planets/';
    const NASA = 'https://www.nasa.gov/';
    const link = (href, text) =>
        `<a href="${href}" target="_blank" rel="noopener"><span class="anchortags">${text}</span></a>`;

    const LANGS = {
        // ------------------------------------------------------------- Pashto
        ps: {
            dir: 'rtl',
            pageTitle: 'زموږ شمسی نظام',
            heading: 'زموږ شمسی نظام',
            subtitle: 'په یوه سیاره کلیک و کړئ ترڅو د هغې په هکله نور معلومات ولولی',
            datePrefix: 'نېټه: ',
            pause: '⏸ ودرول',
            play: '▶ چلول',
            slower: 'ورو',
            faster: 'چټک',
            today: 'نن',
            pickDate: 'نېټه وټاکئ:',
            names: 'نومونه',
            viewNote: 'دا شمسی نظام له پورته (د لمر له شمالي لوري) ښودل شوی، له همدې امله ټولې سیارې د ساعت د ستنو په خلاف لوري ګرځي',
            speeds: ['یوه ورځ په یوه ثانیه کې', 'یوه اونۍ په یوه ثانیه کې', 'یوه میاشت په یوه ثانیه کې',
                'درې میاشتې په یوه ثانیه کې', 'یو کال په یوه ثانیه کې'],
            months: ['جنوري', 'فبروري', 'مارچ', 'اپرېل', 'مۍ', 'جون',
                'جولای', 'اګست', 'سپټمبر', 'اکتوبر', 'نومبر', 'دسمبر'],
            footerTitle: 'د شمسی نظام په هکله نور معلومات',
            footerBody: 'زموږ شمسی نظام اته سیارې لري : عطارد، زهره، ځمکه، مریخ، مشتري، زحل، یورانوس، او نیپتون. ' +
                'د نورو معلوماتو لپاره ' + link(NASA_PLANETS, 'دلته') + ' کلیک و کړی' +
                '<br><br>د معلوماتو سرچینه: ' + link(NASA, 'ناسا'),
            author: 'عــــــبداللـه امــین',
            bodies: {
                sun: ['لمر', 'لمر زموږ د شمسی نظام په مرکز کې یو ستوری دی. دا له ځمکې څخه شاوخوا 150 ملیونه کیلومتره لرې دی، او دا زموږ د شمسی نظام یوازینی ستوری دی. د لمر د انرژۍ پرته به ځمکه کې ژوند امکان نه درلود - ټولی ۸ سیاری د لمر شاوخوا ګرځی'],
                mercury: ['عطارد', 'عطارد د لمر ترټولو نږدې سیاره ده، او زموږ په شمسی نظام کې ترټولو کوچنۍ سیاره ده، د عطارد قطر 4,879 کیلومتره ده. د تودخی لوړو او ټیټو درجو له وجهی ، ژوندی موجوداتو لپاره خورا سخت دي چې ورسره موافقت وکړی. عطارد په 88 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوی'],
                venus: ['زهره', 'زهره د لمر څخه دوهمه لری سیاره ده، او شپږمه لویه سیاره ده. د دې قطر 12,104 کیلومتره ده . دا یوه ډیره وچه سیاره ده چې د اوبو هیڅ ثبوت نلري، د سطحې تودوخه یی دومره ګرمه ده چې سرب ویلی کولی شی، او فضا یې دومره ګرمه ده چې د ځمکې په پر تله د هوا فشار 90 ځله ډیر دی. زهره په 225 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوی'],
                earth: ['ځمکه', 'یوازینی سیاره چې د ژوند لپاره پیژندل شوې. دا زموږ د کور سیاره هم بلل کیږي، او دا د لمر څخه دریمه لری سیاره ده، او پنځمه لویه سیاره ده. د دې قطر 12,760 کیلومتره دی. ځمکه په 365.25 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوی'],
                moon: ['سپوږمۍ', 'سپوږمۍ د ځمکې یوازینۍ طبیعي سپوږمۍ ده. دا له ځمکې څخه شاوخوا 384,400 کیلومتره لرې ده او قطر یې 3,474 کیلومتره دی، چې د ځمکې د قطر شاوخوا څلورمه برخه کیږي. سپوږمۍ په 27.3 ورځو کې د ځمکې شاوخوا یو بشپړ مدار تکمیلوي، او په همدومره وخت کې یو ځل د خپل محور شاوخوا هم ګرځي، له همدې امله موږ تل د هغې یو مخ وینو. د سمندرونو مد و جزر د سپوږمۍ د جاذبې له امله رامنځته کیږي'],
                mars: ['مریخ', 'مریخ د لمر څخه څلورمه لری سیاره ده، او اوومه لویه سیاره ده. د دې قطر 6,779 کیلومتره دی. مریخ د ځمکې نیمایي اندازه ده، د کم اکسیجن، د ډیری سړی هوا او د اوبو د نه موجودیت له وجهی، پدی سیاره کی د ژوند امکانات نه لیدل کیږی. مریخ په 687 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوی'],
                jupiter: ['مشتري', 'مشتري د لمر څخه پنځمه لری سیاره ده، او زموږ په شمسی نظام کې ترټولو لویه سیاره ده، چې په مرکز کی یی لوی طوفان لیدل کیږی. مشتری د ګازو یوه غټه بلا ده چې په عمده توګه د هایدروجن او هیلیم څخه جوړ شوی ده، هیڅ جامده سطحه نلری. مشتری په 4333 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوي'],
                saturn: ['زحل', 'زحل د لمر څخه شپږمه لری سیاره ده او زموږ په شمسی نظام کې دوهمه لویه سیاره ده. زحل د زړه راښکونکي حلقو له وجهی نه هم مشهوره. دا هم د مشتری په څیر د هایدروجن او هیلیم څخه جوړه ده. زحل په 10759 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوی'],
                uranus: ['یورانوس', 'یورانوس د لمر څخه اوومه لری سیاره ده، او زموږ په شمسی نظام کې دریمه لویه سیاره ده. د دې قطر 51,118 کیلومتره، دا د یخ یوه غټه بلا ده چی شین-آبي رنګ لري. یا په بل عبارت، یورانوس د یخ او میتان له ګاز څخه جوړه شوی ده. یورانوس په 30687 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوی'],
                neptune: ['نیپتون', 'نیپتون زموږ په شمسی نظام کې اتمه او ترټولو لرې سیاره ده.او دا د موږ د شمسی نظام څلورمه لویه سیاره ده. په اتموسفیر کې یی د میتان ګاز له امله د ژور نیلي رنګ لپاره مشهوره ده. نیپتون په 60190 ورځو کې د لمر شاوخوا یو بشپړ مدار تکمیلوی']
            }
        },

        // --------------------------------------------------------------- Dari
        fa: {
            dir: 'rtl',
            pageTitle: 'منظومه شمسی ما',
            heading: 'منظومه شمسی ما',
            subtitle: 'روی یک سیاره کلیک کنید تا معلومات بیشتر در باره آن بخوانید',
            datePrefix: 'تاریخ: ',
            pause: '⏸ توقف',
            play: '▶ ادامه',
            slower: 'آهسته‌تر',
            faster: 'سریع‌تر',
            today: 'امروز',
            pickDate: 'انتخاب تاریخ:',
            names: 'نام‌ها',
            viewNote: 'این منظومه شمسی از بالا (از سمت شمال آفتاب) نشان داده شده است؛ به همین دلیل همه سیاره‌ها خلاف جهت عقربه‌های ساعت می‌چرخند',
            speeds: ['یک روز در هر ثانیه', 'یک هفته در هر ثانیه', 'یک ماه در هر ثانیه',
                'سه ماه در هر ثانیه', 'یک سال در هر ثانیه'],
            months: ['جنوری', 'فبروری', 'مارچ', 'اپریل', 'می', 'جون',
                'جولای', 'اگست', 'سپتمبر', 'اکتوبر', 'نومبر', 'دسمبر'],
            footerTitle: 'معلومات بیشتر در باره منظومه شمسی',
            footerBody: 'منظومه شمسی ما هشت سیاره دارد: عطارد، زهره، زمین، مریخ، مشتری، زحل، اورانوس و نپتون. ' +
                'برای معلومات بیشتر ' + link(NASA_PLANETS, 'اینجا') + ' کلیک کنید' +
                '<br><br>منبع معلومات: ' + link(NASA, 'ناسا'),
            author: 'عبدالله امین',
            bodies: {
                sun: ['آفتاب', 'آفتاب ستاره‌ای در مرکز منظومه شمسی ما است. فاصله آن از زمین حدود 150 میلیون کیلومتر است و تنها ستاره منظومه شمسی ما می‌باشد. بدون انرژی آفتاب، زندگی روی زمین ممکن نبود. هر هشت سیاره به دور آفتاب می‌چرخند.'],
                mercury: ['عطارد', 'عطارد نزدیک‌ترین سیاره به آفتاب و کوچک‌ترین سیاره منظومه شمسی ما است. قطر عطارد 4,879 کیلومتر است. به دلیل درجه حرارت بسیار بلند و بسیار پایین، زندگی برای موجودات زنده در آن بسیار دشوار است. عطارد در 88 روز یک دور کامل به دور آفتاب می‌زند.'],
                venus: ['زهره', 'زهره دومین سیاره از آفتاب و ششمین سیاره بزرگ است. قطر آن 12,104 کیلومتر است. این سیاره بسیار خشک است و هیچ نشانه‌ای از آب ندارد. حرارت سطح آن آن‌قدر بلند است که سرب را ذوب می‌کند و فشار هوای آن 90 برابر زمین است. زهره در 225 روز یک دور کامل به دور آفتاب می‌زند.'],
                earth: ['زمین', 'تنها سیاره‌ای که زندگی در آن شناخته شده است. آن را خانه ما نیز می‌نامند. زمین سومین سیاره از آفتاب و پنجمین سیاره بزرگ است. قطر آن 12,760 کیلومتر است. زمین در 365.25 روز (یک سال) یک دور کامل به دور آفتاب می‌زند.'],
                moon: ['ماه', 'ماه تنها قمر طبیعی زمین است. فاصله آن از زمین حدود 384,400 کیلومتر و قطر آن 3,474 کیلومتر است که تقریباً یک‌چهارم قطر زمین می‌شود. ماه در 27.3 روز یک دور کامل به دور زمین می‌زند و در همین مدت یک بار به دور محور خود نیز می‌چرخد؛ به همین دلیل ما همیشه تنها یک روی آن را می‌بینیم. مد و جزر بحرها به سبب جاذبه ماه به وجود می‌آید.'],
                mars: ['مریخ', 'مریخ چهارمین سیاره از آفتاب و هفتمین سیاره بزرگ است. قطر آن 6,779 کیلومتر است، یعنی تقریباً نصف زمین. به دلیل اکسیجن کم، هوای بسیار سرد و نبود آب، امکان زندگی در این سیاره دیده نمی‌شود. مریخ در 687 روز یک دور کامل به دور آفتاب می‌زند.'],
                jupiter: ['مشتری', 'مشتری پنجمین سیاره از آفتاب و بزرگ‌ترین سیاره منظومه شمسی ما است و طوفان بزرگی در آن دیده می‌شود. مشتری یک غول گازی است که بیشتر از هایدروجن و هیلیوم ساخته شده و هیچ سطح جامدی ندارد. مشتری در 4,333 روز یک دور کامل به دور آفتاب می‌زند.'],
                saturn: ['زحل', 'زحل ششمین سیاره از آفتاب و دومین سیاره بزرگ منظومه شمسی ما است. زحل به خاطر حلقه‌های زیبایش مشهور است. این سیاره هم مانند مشتری از هایدروجن و هیلیوم ساخته شده است. زحل در 10,759 روز یک دور کامل به دور آفتاب می‌زند.'],
                uranus: ['اورانوس', 'اورانوس هفتمین سیاره از آفتاب و سومین سیاره بزرگ منظومه شمسی ما است. قطر آن 51,118 کیلومتر است. این سیاره یک غول یخی به رنگ سبز-آبی است که از یخ و گاز میتان ساخته شده است. اورانوس در 30,687 روز یک دور کامل به دور آفتاب می‌زند.'],
                neptune: ['نپتون', 'نپتون هشتمین و دورترین سیاره منظومه شمسی ما و چهارمین سیاره بزرگ آن است. نپتون به خاطر رنگ آبی تیره‌اش که از گاز میتان در اتموسفیر آن است، مشهور می‌باشد. نپتون در 60,190 روز یک دور کامل به دور آفتاب می‌زند.']
            }
        },

        // ------------------------------------------------------------ English
        en: {
            dir: 'ltr',
            pageTitle: 'Our Solar System',
            heading: 'Our Solar System',
            subtitle: 'Click on a planet to read more about it',
            datePrefix: 'Date: ',
            pause: '⏸ Pause',
            play: '▶ Play',
            slower: 'Slower',
            faster: 'Faster',
            today: 'Today',
            pickDate: 'Pick a date:',
            names: 'Names',
            viewNote: 'You are looking at our solar system from the top (above the Sun\'s north side), so all the planets move counterclockwise',
            speeds: ['1 day per second', '1 week per second', '1 month per second',
                '3 months per second', '1 year per second'],
            months: ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'],
            footerTitle: 'Read more about the Solar System',
            footerBody: 'Our solar system has eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. ' +
                'For more information click ' + link(NASA_PLANETS, 'here') +
                '<br><br>Data source: ' + link(NASA, 'NASA'),
            author: 'Abdullah Ameen',
            bodies: {
                sun: ['The Sun', 'The Sun is a star at the center of our solar system. It is about 150 million km from Earth, and it is our solar system\'s only star. Without the Sun\'s energy, life on Earth would not be possible. All 8 planets orbit the Sun.'],
                mercury: ['Mercury', 'Mercury is the planet nearest to the Sun, and the smallest planet in our solar system. Its diameter is 4,879 km. Its extreme high and low temperatures make it very hard for living things to survive there. Mercury completes one full orbit around the Sun in 88 days.'],
                venus: ['Venus', 'Venus is the second planet from the Sun, and the sixth largest planet. Its diameter is 12,104 km. It is a very dry planet with no sign of water. Its surface is hot enough to melt lead, and its air pressure is 90 times that of Earth. Venus completes one full orbit around the Sun in 225 days.'],
                earth: ['Earth', 'The only planet known to support life. It is also called our home planet. It is the third planet from the Sun, and the fifth largest planet. Its diameter is 12,760 km. Earth completes one full orbit around the Sun in 365.25 days (1 year).'],
                moon: ['The Moon', 'The Moon is Earth\'s only natural satellite. It is about 384,400 km from Earth and its diameter is 3,474 km, about a quarter of Earth\'s. The Moon orbits Earth once every 27.3 days and spins once on its axis in the same time, which is why we always see the same side of it. The Moon\'s gravity causes the ocean tides.'],
                mars: ['Mars', 'Mars is the fourth planet from the Sun, and the seventh largest planet. Its diameter is 6,779 km, about half the size of Earth. With little oxygen, very cold air and no liquid water, no life has been found there. Mars completes one full orbit around the Sun in 687 days (1.88 years).'],
                jupiter: ['Jupiter', 'Jupiter is the fifth planet from the Sun, and the largest planet in our solar system, with a giant storm on it. Jupiter is a gas giant made mostly of hydrogen and helium, with no solid surface. Jupiter completes one full orbit around the Sun in 4,333 days (11.86 years).'],
                saturn: ['Saturn', 'Saturn is the sixth planet from the Sun, and the second largest planet in our solar system. It is famous for its spectacular rings. Like Jupiter, it is made mostly of hydrogen and helium. Saturn completes one full orbit around the Sun in 10,759 days (29.46 years).'],
                uranus: ['Uranus', 'Uranus is the seventh planet from the Sun, and the third largest planet in our solar system. Its diameter is 51,118 km. It is a blue-green ice giant made of ices and methane gas. Uranus completes one full orbit around the Sun in 30,687 days (84 years).'],
                neptune: ['Neptune', 'Neptune is the eighth and most distant planet in our solar system, and the fourth largest. It is known for its deep blue color, caused by methane gas in its atmosphere. Neptune completes one full orbit around the Sun in 60,190 days (164.8 years).']
            }
        }
    };

    // ------------------------------------------------------------- Arabic
    LANGS.ar = {
        dir: 'rtl',
        pageTitle: 'نظامنا الشمسي',
        heading: 'نظامنا الشمسي',
        subtitle: 'انقر على أي كوكب لقراءة المزيد عنه',
        datePrefix: 'التاريخ: ',
        pause: '⏸ إيقاف',
        play: '▶ تشغيل',
        slower: 'أبطأ',
        faster: 'أسرع',
        today: 'اليوم',
        pickDate: 'اختر تاريخًا:',
        names: 'الأسماء',
        viewNote: 'أنت تنظر إلى نظامنا الشمسي من الأعلى (من فوق الجهة الشمالية للشمس)، لذلك تدور جميع الكواكب عكس اتجاه عقارب الساعة',
        speeds: ['يوم واحد في الثانية', 'أسبوع واحد في الثانية', 'شهر واحد في الثانية',
            'ثلاثة أشهر في الثانية', 'سنة واحدة في الثانية'],
        months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
            'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
        footerTitle: 'اقرأ المزيد عن النظام الشمسي',
        footerBody: 'يتكون نظامنا الشمسي من ثمانية كواكب: عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس ونبتون. ' +
            'لمزيد من المعلومات انقر ' + link(NASA_PLANETS, 'هنا') +
            '<br><br>مصدر المعلومات: ' + link(NASA, 'ناسا'),
        author: 'عبدالله أمين',
        bodies: {
            sun: ['الشمس', 'الشمس نجم يقع في مركز نظامنا الشمسي. تبعد عن الأرض نحو 150 مليون كيلومتر، وهي النجم الوحيد في نظامنا الشمسي. لولا طاقة الشمس لما كانت الحياة على الأرض ممكنة. تدور الكواكب الثمانية كلها حول الشمس.'],
            mercury: ['عطارد', 'عطارد أقرب الكواكب إلى الشمس وأصغر كوكب في نظامنا الشمسي. يبلغ قطره 4,879 كيلومترًا. درجات الحرارة الشديدة الارتفاع والانخفاض تجعل العيش عليه صعبًا جدًا على الكائنات الحية. يُكمل عطارد دورة كاملة حول الشمس في 88 يومًا.'],
            venus: ['الزهرة', 'الزهرة هو الكوكب الثاني من الشمس وسادس أكبر كوكب. يبلغ قطره 12,104 كيلومترات. إنه كوكب جاف جدًا لا أثر فيه للماء، وسطحه حار بما يكفي لإذابة الرصاص، وضغط هوائه أكبر من ضغط هواء الأرض بـ 90 مرة. يُكمل الزهرة دورة كاملة حول الشمس في 225 يومًا.'],
            earth: ['الأرض', 'الكوكب الوحيد المعروف بوجود الحياة عليه، ويُسمّى أيضًا كوكبنا الأم. الأرض هي الكوكب الثالث من الشمس وخامس أكبر كوكب. يبلغ قطرها 12,760 كيلومترًا. تُكمل الأرض دورة كاملة حول الشمس في 365.25 يومًا (سنة واحدة).'],
            moon: ['القمر', 'القمر هو التابع الطبيعي الوحيد للأرض. يبعد عنها نحو 384,400 كيلومتر ويبلغ قطره 3,474 كيلومترًا، أي نحو ربع قطر الأرض. يدور القمر حول الأرض مرة كل 27.3 يومًا ويدور حول محوره مرة في المدة نفسها، ولهذا نرى دائمًا الوجه نفسه منه. جاذبية القمر هي سبب المد والجزر في البحار.'],
            mars: ['المريخ', 'المريخ هو الكوكب الرابع من الشمس وسابع أكبر كوكب. يبلغ قطره 6,779 كيلومترًا، أي نحو نصف حجم الأرض. بسبب قلة الأكسجين وبرودة الجو الشديدة وغياب الماء السائل، لم يُعثر على حياة فيه. يُكمل المريخ دورة كاملة حول الشمس في 687 يومًا (1.88 سنة).'],
            jupiter: ['المشتري', 'المشتري هو الكوكب الخامس من الشمس وأكبر كوكب في نظامنا الشمسي، وعليه عاصفة عملاقة. المشتري عملاق غازي يتكوّن معظمه من الهيدروجين والهيليوم، وليس له سطح صلب. يُكمل المشتري دورة كاملة حول الشمس في 4,333 يومًا (11.86 سنة).'],
            saturn: ['زحل', 'زحل هو الكوكب السادس من الشمس وثاني أكبر كوكب في نظامنا الشمسي، ويشتهر بحلقاته الرائعة. يتكوّن معظمه، مثل المشتري، من الهيدروجين والهيليوم. يُكمل زحل دورة كاملة حول الشمس في 10,759 يومًا (29.46 سنة).'],
            uranus: ['أورانوس', 'أورانوس هو الكوكب السابع من الشمس وثالث أكبر كوكب في نظامنا الشمسي. يبلغ قطره 51,118 كيلومترًا. إنه عملاق جليدي لونه أزرق مخضر، يتكوّن من الجليد وغاز الميثان. يُكمل أورانوس دورة كاملة حول الشمس في 30,687 يومًا (84 سنة).'],
            neptune: ['نبتون', 'نبتون هو الكوكب الثامن والأبعد في نظامنا الشمسي، ورابع أكبر كوكب. يشتهر بلونه الأزرق الداكن الناتج عن غاز الميثان في غلافه الجوي. يُكمل نبتون دورة كاملة حول الشمس في 60,190 يومًا (164.8 سنة).']
        }
    };

    // --------------------------------------------------------------- Urdu
    LANGS.ur = {
        dir: 'rtl',
        pageTitle: 'ہمارا نظامِ شمسی',
        heading: 'ہمارا نظامِ شمسی',
        subtitle: 'کسی سیارے پر کلک کریں اور اس کے بارے میں مزید پڑھیں',
        datePrefix: 'تاریخ: ',
        pause: '⏸ روکیں',
        play: '▶ چلائیں',
        slower: 'آہستہ',
        faster: 'تیز',
        today: 'آج',
        pickDate: 'تاریخ منتخب کریں:',
        names: 'نام',
        viewNote: 'آپ ہمارے نظامِ شمسی کو اوپر سے (سورج کی شمالی سمت سے) دیکھ رہے ہیں، اسی لیے تمام سیارے گھڑی کی سوئیوں کی مخالف سمت میں گھومتے ہیں',
        speeds: ['ایک دن فی سیکنڈ', 'ایک ہفتہ فی سیکنڈ', 'ایک مہینہ فی سیکنڈ',
            'تین مہینے فی سیکنڈ', 'ایک سال فی سیکنڈ'],
        months: ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون',
            'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'],
        footerTitle: 'نظامِ شمسی کے بارے میں مزید پڑھیں',
        footerBody: 'ہمارے نظامِ شمسی میں آٹھ سیارے ہیں: عطارد، زہرہ، زمین، مریخ، مشتری، زحل، یورینس اور نیپچون۔ ' +
            'مزید معلومات کے لیے ' + link(NASA_PLANETS, 'یہاں') + ' کلک کریں' +
            '<br><br>معلومات کا ذریعہ: ' + link(NASA, 'ناسا'),
        author: 'عبداللہ امین',
        bodies: {
            sun: ['سورج', 'سورج ہمارے نظامِ شمسی کے مرکز میں ایک ستارہ ہے۔ یہ زمین سے تقریباً 150 ملین کلومیٹر دور ہے اور ہمارے نظامِ شمسی کا واحد ستارہ ہے۔ سورج کی توانائی کے بغیر زمین پر زندگی ممکن نہ ہوتی۔ تمام آٹھ سیارے سورج کے گرد گھومتے ہیں۔'],
            mercury: ['عطارد', 'عطارد سورج کے سب سے قریب اور ہمارے نظامِ شمسی کا سب سے چھوٹا سیارہ ہے۔ اس کا قطر 4,879 کلومیٹر ہے۔ انتہائی زیادہ اور انتہائی کم درجۂ حرارت کی وجہ سے یہاں جانداروں کا رہنا بہت مشکل ہے۔ عطارد 88 دنوں میں سورج کے گرد ایک مکمل چکر پورا کرتا ہے۔'],
            venus: ['زہرہ', 'زہرہ سورج سے دوسرا اور چھٹا سب سے بڑا سیارہ ہے۔ اس کا قطر 12,104 کلومیٹر ہے۔ یہ ایک بہت خشک سیارہ ہے جس پر پانی کا کوئی نشان نہیں۔ اس کی سطح اتنی گرم ہے کہ سیسہ پگھل جائے، اور اس کی ہوا کا دباؤ زمین سے 90 گنا زیادہ ہے۔ زہرہ 225 دنوں میں سورج کے گرد ایک مکمل چکر پورا کرتا ہے۔'],
            earth: ['زمین', 'واحد سیارہ جس پر زندگی کا علم ہے۔ اسے ہمارا گھر بھی کہا جاتا ہے۔ زمین سورج سے تیسرا اور پانچواں سب سے بڑا سیارہ ہے۔ اس کا قطر 12,760 کلومیٹر ہے۔ زمین 365.25 دنوں (ایک سال) میں سورج کے گرد ایک مکمل چکر پورا کرتی ہے۔'],
            moon: ['چاند', 'چاند زمین کا واحد قدرتی سیارچہ ہے۔ یہ زمین سے تقریباً 384,400 کلومیٹر دور ہے اور اس کا قطر 3,474 کلومیٹر ہے، یعنی زمین کا تقریباً چوتھائی۔ چاند 27.3 دنوں میں زمین کے گرد ایک چکر لگاتا ہے اور اسی مدت میں اپنے محور پر بھی ایک بار گھومتا ہے، اسی لیے ہمیں ہمیشہ اس کا ایک ہی رُخ نظر آتا ہے۔ سمندروں میں مد و جزر چاند کی کششِ ثقل کی وجہ سے ہوتا ہے۔'],
            mars: ['مریخ', 'مریخ سورج سے چوتھا اور ساتواں سب سے بڑا سیارہ ہے۔ اس کا قطر 6,779 کلومیٹر ہے، یعنی زمین کا تقریباً آدھا۔ کم آکسیجن، بہت ٹھنڈی ہوا اور مائع پانی نہ ہونے کی وجہ سے وہاں زندگی نہیں ملی۔ مریخ 687 دنوں (1.88 سال) میں سورج کے گرد ایک مکمل چکر پورا کرتا ہے۔'],
            jupiter: ['مشتری', 'مشتری سورج سے پانچواں اور ہمارے نظامِ شمسی کا سب سے بڑا سیارہ ہے، جس پر ایک بہت بڑا طوفان ہے۔ مشتری ایک گیسی دیو ہے جو زیادہ تر ہائیڈروجن اور ہیلیم سے بنا ہے اور اس کی کوئی ٹھوس سطح نہیں۔ مشتری 4,333 دنوں (11.86 سال) میں سورج کے گرد ایک مکمل چکر پورا کرتا ہے۔'],
            saturn: ['زحل', 'زحل سورج سے چھٹا اور ہمارے نظامِ شمسی کا دوسرا سب سے بڑا سیارہ ہے۔ یہ اپنے شاندار حلقوں کی وجہ سے مشہور ہے۔ مشتری کی طرح یہ بھی زیادہ تر ہائیڈروجن اور ہیلیم سے بنا ہے۔ زحل 10,759 دنوں (29.46 سال) میں سورج کے گرد ایک مکمل چکر پورا کرتا ہے۔'],
            uranus: ['یورینس', 'یورینس سورج سے ساتواں اور ہمارے نظامِ شمسی کا تیسرا سب سے بڑا سیارہ ہے۔ اس کا قطر 51,118 کلومیٹر ہے۔ یہ نیلے سبز رنگ کا ایک برفانی دیو ہے جو برف اور میتھین گیس سے بنا ہے۔ یورینس 30,687 دنوں (84 سال) میں سورج کے گرد ایک مکمل چکر پورا کرتا ہے۔'],
            neptune: ['نیپچون', 'نیپچون ہمارے نظامِ شمسی کا آٹھواں اور سب سے دور سیارہ ہے، اور چوتھا سب سے بڑا۔ یہ اپنے گہرے نیلے رنگ کی وجہ سے مشہور ہے، جو اس کی فضا میں میتھین گیس کی وجہ سے ہے۔ نیپچون 60,190 دنوں (164.8 سال) میں سورج کے گرد ایک مکمل چکر پورا کرتا ہے۔']
        }
    };

    // ------------------------------------------------------------ Turkish
    LANGS.tr = {
        dir: 'ltr',
        pageTitle: 'Güneş Sistemimiz',
        heading: 'Güneş Sistemimiz',
        subtitle: 'Hakkında daha fazla bilgi okumak için bir gezegene tıklayın',
        datePrefix: 'Tarih: ',
        pause: '⏸ Duraklat',
        play: '▶ Oynat',
        slower: 'Daha yavaş',
        faster: 'Daha hızlı',
        today: 'Bugün',
        pickDate: 'Tarih seçin:',
        names: 'İsimler',
        viewNote: 'Güneş sistemimize yukarıdan (Güneş\'in kuzey tarafından) bakıyorsunuz; bu yüzden tüm gezegenler saat yönünün tersine döner',
        speeds: ['Saniyede 1 gün', 'Saniyede 1 hafta', 'Saniyede 1 ay', 'Saniyede 3 ay', 'Saniyede 1 yıl'],
        months: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
            'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
        footerTitle: 'Güneş Sistemi hakkında daha fazlasını okuyun',
        footerBody: 'Güneş sistemimizde sekiz gezegen vardır: Merkür, Venüs, Dünya, Mars, Jüpiter, Satürn, Uranüs ve Neptün. ' +
            'Daha fazla bilgi için ' + link(NASA_PLANETS, 'buraya') + ' tıklayın' +
            '<br><br>Veri kaynağı: ' + link(NASA, 'NASA'),
        author: 'Abdullah Ameen',
        bodies: {
            sun: ['Güneş', 'Güneş, güneş sistemimizin merkezinde bulunan bir yıldızdır. Dünya\'dan yaklaşık 150 milyon km uzaklıktadır ve güneş sistemimizin tek yıldızıdır. Güneş\'in enerjisi olmasaydı Dünya\'da yaşam mümkün olmazdı. Sekiz gezegenin tamamı Güneş\'in etrafında döner.'],
            mercury: ['Merkür', 'Merkür, Güneş\'e en yakın gezegen ve güneş sistemimizin en küçük gezegenidir. Çapı 4.879 km\'dir. Aşırı yüksek ve düşük sıcaklıkları, canlıların orada yaşamasını çok zorlaştırır. Merkür, Güneş\'in etrafındaki bir turunu 88 günde tamamlar.'],
            venus: ['Venüs', 'Venüs, Güneş\'ten ikinci gezegen ve altıncı en büyük gezegendir. Çapı 12.104 km\'dir. Hiç su izi bulunmayan çok kuru bir gezegendir. Yüzeyi kurşunu eritecek kadar sıcaktır ve hava basıncı Dünya\'nınkinin 90 katıdır. Venüs, Güneş\'in etrafındaki bir turunu 225 günde tamamlar.'],
            earth: ['Dünya', 'Yaşam barındırdığı bilinen tek gezegendir. Evimiz olarak da adlandırılır. Dünya, Güneş\'ten üçüncü gezegen ve beşinci en büyük gezegendir. Çapı 12.760 km\'dir. Dünya, Güneş\'in etrafındaki bir turunu 365,25 günde (1 yıl) tamamlar.'],
            moon: ['Ay', 'Ay, Dünya\'nın tek doğal uydusudur. Dünya\'dan yaklaşık 384.400 km uzaklıktadır ve çapı 3.474 km\'dir; bu, Dünya\'nın çapının yaklaşık dörtte biridir. Ay, Dünya\'nın etrafında 27,3 günde bir tur atar ve aynı sürede kendi ekseni etrafında bir kez döner; bu yüzden her zaman aynı yüzünü görürüz. Okyanuslardaki gelgitlere Ay\'ın kütle çekimi neden olur.'],
            mars: ['Mars', 'Mars, Güneş\'ten dördüncü gezegen ve yedinci en büyük gezegendir. Çapı 6.779 km\'dir, yani Dünya\'nın yaklaşık yarısı kadardır. Az oksijen, çok soğuk hava ve sıvı su olmaması nedeniyle orada yaşam bulunamamıştır. Mars, Güneş\'in etrafındaki bir turunu 687 günde (1,88 yıl) tamamlar.'],
            jupiter: ['Jüpiter', 'Jüpiter, Güneş\'ten beşinci gezegen ve güneş sistemimizin en büyük gezegenidir; üzerinde dev bir fırtına vardır. Jüpiter, çoğunlukla hidrojen ve helyumdan oluşan, katı yüzeyi olmayan bir gaz devidir. Jüpiter, Güneş\'in etrafındaki bir turunu 4.333 günde (11,86 yıl) tamamlar.'],
            saturn: ['Satürn', 'Satürn, Güneş\'ten altıncı gezegen ve güneş sistemimizin ikinci en büyük gezegenidir. Muhteşem halkalarıyla ünlüdür. Jüpiter gibi o da çoğunlukla hidrojen ve helyumdan oluşur. Satürn, Güneş\'in etrafındaki bir turunu 10.759 günde (29,46 yıl) tamamlar.'],
            uranus: ['Uranüs', 'Uranüs, Güneş\'ten yedinci gezegen ve güneş sistemimizin üçüncü en büyük gezegenidir. Çapı 51.118 km\'dir. Buz ve metan gazından oluşan mavi-yeşil renkli bir buz devidir. Uranüs, Güneş\'in etrafındaki bir turunu 30.687 günde (84 yıl) tamamlar.'],
            neptune: ['Neptün', 'Neptün, güneş sistemimizin sekizinci ve en uzak gezegeni, ayrıca dördüncü en büyük gezegenidir. Atmosferindeki metan gazından kaynaklanan koyu mavi rengiyle bilinir. Neptün, Güneş\'in etrafındaki bir turunu 60.190 günde (164,8 yıl) tamamlar.']
        }
    };

    // ------------------------------------------------------------- French
    LANGS.fr = {
        dir: 'ltr',
        pageTitle: 'Notre système solaire',
        heading: 'Notre système solaire',
        subtitle: 'Cliquez sur une planète pour en savoir plus',
        datePrefix: 'Date : ',
        pause: '⏸ Pause',
        play: '▶ Lecture',
        slower: 'Plus lent',
        faster: 'Plus rapide',
        today: 'Aujourd\'hui',
        pickDate: 'Choisir une date :',
        names: 'Noms',
        viewNote: 'Vous regardez notre système solaire d\'en haut (au-dessus du côté nord du Soleil) : toutes les planètes tournent donc dans le sens inverse des aiguilles d\'une montre',
        speeds: ['1 jour par seconde', '1 semaine par seconde', '1 mois par seconde',
            '3 mois par seconde', '1 an par seconde'],
        months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin',
            'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
        footerTitle: 'En savoir plus sur le système solaire',
        footerBody: 'Notre système solaire compte huit planètes : Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus et Neptune. ' +
            'Pour plus d\'informations, cliquez ' + link(NASA_PLANETS, 'ici') +
            '<br><br>Source des données : ' + link(NASA, 'NASA'),
        author: 'Abdullah Ameen',
        bodies: {
            sun: ['Le Soleil', 'Le Soleil est une étoile située au centre de notre système solaire. Il se trouve à environ 150 millions de km de la Terre et c\'est la seule étoile de notre système solaire. Sans l\'énergie du Soleil, la vie sur Terre serait impossible. Les 8 planètes tournent toutes autour du Soleil.'],
            mercury: ['Mercure', 'Mercure est la planète la plus proche du Soleil et la plus petite de notre système solaire. Son diamètre est de 4 879 km. Ses températures extrêmes, très chaudes et très froides, rendent la survie des êtres vivants très difficile. Mercure fait le tour complet du Soleil en 88 jours.'],
            venus: ['Vénus', 'Vénus est la deuxième planète à partir du Soleil et la sixième plus grande. Son diamètre est de 12 104 km. C\'est une planète très sèche, sans aucune trace d\'eau. Sa surface est assez chaude pour faire fondre le plomb, et sa pression atmosphérique est 90 fois celle de la Terre. Vénus fait le tour complet du Soleil en 225 jours.'],
            earth: ['La Terre', 'La seule planète connue pour abriter la vie. On l\'appelle aussi notre planète natale. C\'est la troisième planète à partir du Soleil et la cinquième plus grande. Son diamètre est de 12 760 km. La Terre fait le tour complet du Soleil en 365,25 jours (1 an).'],
            moon: ['La Lune', 'La Lune est le seul satellite naturel de la Terre. Elle se trouve à environ 384 400 km de la Terre et son diamètre est de 3 474 km, soit environ un quart de celui de la Terre. La Lune fait le tour de la Terre en 27,3 jours et tourne une fois sur elle-même dans le même temps, c\'est pourquoi nous voyons toujours la même face. La gravité de la Lune provoque les marées.'],
            mars: ['Mars', 'Mars est la quatrième planète à partir du Soleil et la septième plus grande. Son diamètre est de 6 779 km, soit environ la moitié de celui de la Terre. Avec peu d\'oxygène, un air très froid et pas d\'eau liquide, aucune vie n\'y a été trouvée. Mars fait le tour complet du Soleil en 687 jours (1,88 an).'],
            jupiter: ['Jupiter', 'Jupiter est la cinquième planète à partir du Soleil et la plus grande de notre système solaire, avec une tempête géante. C\'est une géante gazeuse composée surtout d\'hydrogène et d\'hélium, sans surface solide. Jupiter fait le tour complet du Soleil en 4 333 jours (11,86 ans).'],
            saturn: ['Saturne', 'Saturne est la sixième planète à partir du Soleil et la deuxième plus grande de notre système solaire. Elle est célèbre pour ses anneaux spectaculaires. Comme Jupiter, elle est composée surtout d\'hydrogène et d\'hélium. Saturne fait le tour complet du Soleil en 10 759 jours (29,46 ans).'],
            uranus: ['Uranus', 'Uranus est la septième planète à partir du Soleil et la troisième plus grande de notre système solaire. Son diamètre est de 51 118 km. C\'est une géante de glace bleu-vert, composée de glaces et de méthane. Uranus fait le tour complet du Soleil en 30 687 jours (84 ans).'],
            neptune: ['Neptune', 'Neptune est la huitième planète et la plus éloignée de notre système solaire, ainsi que la quatrième plus grande. Elle est connue pour sa couleur bleu foncé, due au méthane de son atmosphère. Neptune fait le tour complet du Soleil en 60 190 jours (164,8 ans).']
        }
    };

    // ------------------------------------------------------------ Spanish
    LANGS.es = {
        dir: 'ltr',
        pageTitle: 'Nuestro sistema solar',
        heading: 'Nuestro sistema solar',
        subtitle: 'Haz clic en un planeta para leer más sobre él',
        datePrefix: 'Fecha: ',
        pause: '⏸ Pausa',
        play: '▶ Reproducir',
        slower: 'Más lento',
        faster: 'Más rápido',
        today: 'Hoy',
        pickDate: 'Elige una fecha:',
        names: 'Nombres',
        viewNote: 'Estás viendo nuestro sistema solar desde arriba (sobre el lado norte del Sol), por eso todos los planetas giran en sentido contrario a las agujas del reloj',
        speeds: ['1 día por segundo', '1 semana por segundo', '1 mes por segundo',
            '3 meses por segundo', '1 año por segundo'],
        months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
            'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
        footerTitle: 'Lee más sobre el sistema solar',
        footerBody: 'Nuestro sistema solar tiene ocho planetas: Mercurio, Venus, la Tierra, Marte, Júpiter, Saturno, Urano y Neptuno. ' +
            'Para más información haz clic ' + link(NASA_PLANETS, 'aquí') +
            '<br><br>Fuente de datos: ' + link(NASA, 'NASA'),
        author: 'Abdullah Ameen',
        bodies: {
            sun: ['El Sol', 'El Sol es una estrella situada en el centro de nuestro sistema solar. Está a unos 150 millones de km de la Tierra y es la única estrella de nuestro sistema solar. Sin la energía del Sol, la vida en la Tierra no sería posible. Los 8 planetas giran alrededor del Sol.'],
            mercury: ['Mercurio', 'Mercurio es el planeta más cercano al Sol y el más pequeño de nuestro sistema solar. Su diámetro es de 4.879 km. Sus temperaturas extremas, muy altas y muy bajas, hacen muy difícil la supervivencia de los seres vivos. Mercurio completa una órbita alrededor del Sol en 88 días.'],
            venus: ['Venus', 'Venus es el segundo planeta desde el Sol y el sexto más grande. Su diámetro es de 12.104 km. Es un planeta muy seco, sin rastro de agua. Su superficie es tan caliente que puede fundir el plomo, y su presión atmosférica es 90 veces la de la Tierra. Venus completa una órbita alrededor del Sol en 225 días.'],
            earth: ['La Tierra', 'El único planeta conocido con vida. También se le llama nuestro hogar. Es el tercer planeta desde el Sol y el quinto más grande. Su diámetro es de 12.760 km. La Tierra completa una órbita alrededor del Sol en 365,25 días (1 año).'],
            moon: ['La Luna', 'La Luna es el único satélite natural de la Tierra. Está a unos 384.400 km de la Tierra y su diámetro es de 3.474 km, aproximadamente una cuarta parte del de la Tierra. La Luna da una vuelta alrededor de la Tierra cada 27,3 días y gira una vez sobre su eje en el mismo tiempo, por eso siempre vemos la misma cara. La gravedad de la Luna causa las mareas.'],
            mars: ['Marte', 'Marte es el cuarto planeta desde el Sol y el séptimo más grande. Su diámetro es de 6.779 km, aproximadamente la mitad que la Tierra. Con poco oxígeno, aire muy frío y sin agua líquida, no se ha encontrado vida allí. Marte completa una órbita alrededor del Sol en 687 días (1,88 años).'],
            jupiter: ['Júpiter', 'Júpiter es el quinto planeta desde el Sol y el más grande de nuestro sistema solar, con una tormenta gigante. Es un gigante gaseoso formado principalmente por hidrógeno y helio, sin superficie sólida. Júpiter completa una órbita alrededor del Sol en 4.333 días (11,86 años).'],
            saturn: ['Saturno', 'Saturno es el sexto planeta desde el Sol y el segundo más grande de nuestro sistema solar. Es famoso por sus espectaculares anillos. Como Júpiter, está formado principalmente por hidrógeno y helio. Saturno completa una órbita alrededor del Sol en 10.759 días (29,46 años).'],
            uranus: ['Urano', 'Urano es el séptimo planeta desde el Sol y el tercero más grande de nuestro sistema solar. Su diámetro es de 51.118 km. Es un gigante de hielo de color azul verdoso, formado por hielos y gas metano. Urano completa una órbita alrededor del Sol en 30.687 días (84 años).'],
            neptune: ['Neptuno', 'Neptuno es el octavo planeta y el más lejano de nuestro sistema solar, y el cuarto más grande. Es conocido por su color azul intenso, causado por el gas metano de su atmósfera. Neptuno completa una órbita alrededor del Sol en 60.190 días (164,8 años).']
        }
    };

    // First visit: use the browser's language if we have it, otherwise English.
    // After that, the visitor's own choice from the menu is remembered.
    function browserLanguage() {
        const aliases = { prs: 'fa', pbu: 'ps', pst: 'ps' };   // Dari and Pashto variants
        const wanted = navigator.languages || [navigator.language || ''];
        for (const tag of wanted) {
            const base = String(tag).toLowerCase().split('-')[0];
            const code = aliases[base] || base;
            if (LANGS[code]) return code;
        }
        return 'en';
    }

    const STORE_KEY = 'solar-lang';
    let current = browserLanguage();
    try {
        const saved = localStorage.getItem(STORE_KEY);
        if (saved && LANGS[saved]) current = saved;
    } catch (e) { /* storage blocked: use the browser language */ }

    function apply(code) {
        if (!LANGS[code]) return;
        current = code;
        const t = LANGS[code];
        try { localStorage.setItem(STORE_KEY, code); } catch (e) { /* ignore */ }

        document.documentElement.lang = code;
        document.documentElement.dir = t.dir;
        document.title = t.pageTitle;

        // Plain text: <el data-i18n="key">
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = t[el.dataset.i18n];
        });
        // Text with links (our own strings above): <el data-i18n-html="key">
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            el.innerHTML = t[el.dataset.i18nHtml];
        });
        // Tooltips: <el data-i18n-title="key">
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            el.title = t[el.dataset.i18nTitle];
        });

        // Sun, planets and Moon: names and popup text
        Object.keys(t.bodies).forEach(key => {
            const el = document.querySelector(key === 'sun' ? '.sun' : '.planet.' + key);
            if (!el) return;
            el.setAttribute('data-name', t.bodies[key][0]);
            el.setAttribute('data-details', t.bodies[key][1]);
        });

        const picker = document.getElementById('lang-select');
        if (picker) picker.value = code;
        const popup = document.getElementById('popup');
        if (popup) popup.style.display = 'none';

        document.dispatchEvent(new CustomEvent('langchange', { detail: code }));
    }

    // Other files (js/i18n-learn.js) add their own text for each language here.
    // Groups that already exist (like `bodies` or `learn`) are merged, not replaced.
    function extend(code, more) {
        const target = LANGS[code];
        if (!target) return;
        Object.keys(more).forEach(key => {
            const v = more[key];
            if (v && typeof v === 'object' && !Array.isArray(v) && target[key] && typeof target[key] === 'object') {
                Object.assign(target[key], v);
            } else {
                target[key] = v;
            }
        });
    }

    window.SolarI18n = {
        get lang() { return current; },
        get t() { return LANGS[current]; },
        apply,
        extend
    };

    document.addEventListener('DOMContentLoaded', () => {
        const picker = document.getElementById('lang-select');
        if (picker) picker.addEventListener('change', () => apply(picker.value));
        apply(current);
    });
})();
