// Text for the learning features (Moon phase, seasons, facts, age & weight,
// true scale, quiz, worksheet) and the extra bodies (Pluto, Ceres, Halley),
// in every language. Loaded right after js/i18n.js.
//
// Quiz answers are body keys: mercury, venus, earth, mars, jupiter, saturn,
// uranus, neptune, pluto. The same questions are used on the worksheet.
(function () {
    const QUIZ_ANSWERS = ['jupiter', 'mercury', 'saturn', 'mars', 'venus',
        'neptune', 'earth', 'uranus', 'pluto', 'earth'];
    const add = (code, learn, bodies) => {
        learn.quizAnswers = QUIZ_ANSWERS;
        window.SolarI18n.extend(code, { learn, bodies });
    };

    // ------------------------------------------------------------- Pashto
    add('ps', {
        moonPhases: ['نوې سپوږمۍ', 'مخ پر زیاتېدو هلال', 'لومړۍ ربع', 'مخ پر زیاتېدو سپوږمۍ',
            'بشپړه سپوږمۍ', 'مخ پر کمېدو سپوږمۍ', 'وروستۍ ربع', 'مخ پر کمېدو هلال'],
        lit: 'روښانه', nextFull: 'راتلونکې بشپړه سپوږمۍ', nextNew: 'راتلونکې نوې سپوږمۍ',
        north: 'شمال', south: 'جنوب', seasons: ['پسرلی', 'دوبی', 'منی', 'ژمی'],
        btnAge: '⚖️ ستاسو عمر او وزن', btnScale: '📏 ریښتینې اندازه', btnQuiz: '❓ ازموینه', btnWorksheet: '📄 د ښوونکي پاڼه',
        facts: { diameter: 'قطر', distSun: 'له لمر څخه واټن', distEarth: 'له ځمکې څخه واټن', day: 'د یوې ورځې اوږدوالی',
            orbit: 'یو بشپړ مدار', moons: 'سپوږمۍ', temp: 'منځنۍ تودوخه', gravity: 'جاذبه (ځمکه = 1)' },
        units: { km: 'کیلومتره', mkm: 'ملیونه کیلومتره', hours: 'ساعته', days: 'ورځې', years: 'کاله' },
        age: { title: 'په نورو نړیو کې ستاسو عمر او وزن', birthday: 'د زیږېدو نېټه:', weight: 'وزن (کیلوګرام):',
            body: 'نړۍ', age: 'ستاسو عمر', weightCol: 'ستاسو وزن', kg: 'کیلوګرامه',
            hint: 'عمر د هماغې نړۍ په کلونو حساب شوی؛ وزن دا ښيي چې هلته به ځان څومره دروند احساس کړئ.' },
        scale: { title: 'ریښتینې اندازې او واټنونه', sizes: 'ریښتینې اندازې', distances: 'ریښتیني واټنونه',
            sizesNote: 'که لمر دومره لوی وای، ځمکه به همدومره کوچنۍ وه. لمر د ځمکې په پرتله 109 ځله پلن دی.',
            distNote: 'سیارې له لمر څخه په خپل ریښتیني واټن کې. د شمسی نظام ډېره برخه تشه ده!',
            zoomNote: 'دننۍ سیارې، 10 ځله لویې ښودل شوې' },
        quiz: { title: 'د شمسی نظام ازموینه', next: 'بله پوښتنه', correct: 'سم دی! 🎉', wrong: 'سم نه دی. سم ځواب:',
            score: 'نمرې', again: 'بیا پیل کړئ', done: 'ازموینه پای ته ورسېده!' },
        questions: ['زموږ په شمسی نظام کې ترټولو لویه سیاره کومه ده؟', 'کومه سیاره لمر ته ترټولو نږدې ده؟',
            'کومه سیاره د خپلو ښکلو حلقو له امله مشهوره ده؟', 'کومې سیارې ته «سره سیاره» وايي؟',
            'کومه سیاره ترټولو ګرمه ده؟', 'کومه سیاره له لمر څخه ترټولو لرې ده؟',
            'په کومه سیاره کې ژوند پېژندل شوی دی؟', 'کومه سیاره په خپل اړخ پرته ګرځي؟',
            'له نیپتون څخه هاخوا کومه کوچنۍ سیاره ده؟', 'سپوږمۍ د کومې سیارې شاوخوا ګرځي؟'],
        ws: { title: 'د شمسی نظام کاري پاڼه', name: 'نوم:', date: 'نېټه:',
            intro: 'لاندې پوښتنو ته ځواب ورکړئ. د مرستې لپاره د شمسی نظام اپلیکیشن وکاروئ.',
            order: 'سیارې له لمر څخه په ترتیب سره ولیکئ:', print: '🖨️ چاپ', answers: 'ځوابونه وښایاست', back: '← بېرته اپلیکیشن ته' }
    }, {
        pluto: ['پلوټو', 'پلوټو له نیپتون څخه هاخوا د کویپر په کمربند کې یوه کوچنۍ سیاره ده. تر 2006 کال پورې به ورته نهمه سیاره ویل کېده. قطر یې 2,376 کیلومتره دی چې زموږ له سپوږمۍ هم کوچنی دی. د پلوټو مدار ډېر بیضوي او کوږ دی، او په 248 کلونو کې د لمر شاوخوا یو بشپړ مدار تکمیلوي. پلوټو 5 پېژندل شوې سپوږمۍ لري چې ترټولو لویه یې شارون ده.'],
        ceres: ['سیرېس', 'سیرېس د مریخ او مشتري ترمنځ د سیارکونو په کمربند کې ترټولو لوی جسم دی، او د شمسی نظام په دننني برخه کې یوازینۍ کوچنۍ سیاره ده. قطر یې شاوخوا 940 کیلومتره دی. سیرېس په 4.6 کلونو کې د لمر شاوخوا یو مدار تکمیلوي. دلته یې ځای تقریبي ښودل شوی.'],
        halley: ['د هالي لکۍ وال ستوری', 'د هالي لکۍ وال ستوری د یخ او دوړو یوه ګولۍ ده چې تقریباً هر 76 کاله وروسته لمر ته نږدې کیږي. کله چې لمر ته نږدې شي، یخ یې په ګاز بدلیږي او یوه اوږده ځلانده لکۍ جوړوي چې تل د لمر په مخالف لوري وي. وروستی ځل په 1986 کې له ځمکې څخه ولیدل شو او په 2061 کې به بېرته راشي. دا د سیارو په خلاف لوري ګرځي.']
    });

    // --------------------------------------------------------------- Dari
    add('fa', {
        moonPhases: ['ماه نو', 'هلال رو به افزایش', 'تربیع اول', 'ماه رو به افزایش',
            'ماه کامل (بدر)', 'ماه رو به کاهش', 'تربیع آخر', 'هلال رو به کاهش'],
        lit: 'روشن', nextFull: 'ماه کامل بعدی', nextNew: 'ماه نو بعدی',
        north: 'شمال', south: 'جنوب', seasons: ['بهار', 'تابستان', 'خزان', 'زمستان'],
        btnAge: '⚖️ سن و وزن شما', btnScale: '📏 اندازه واقعی', btnQuiz: '❓ آزمون', btnWorksheet: '📄 ورقه کار معلم',
        facts: { diameter: 'قطر', distSun: 'فاصله از آفتاب', distEarth: 'فاصله از زمین', day: 'طول یک روز',
            orbit: 'یک دور کامل', moons: 'قمرها', temp: 'درجه حرارت اوسط', gravity: 'جاذبه (زمین = 1)' },
        units: { km: 'کیلومتر', mkm: 'میلیون کیلومتر', hours: 'ساعت', days: 'روز', years: 'سال' },
        age: { title: 'سن و وزن شما در جهان‌های دیگر', birthday: 'تاریخ تولد:', weight: 'وزن (کیلوگرام):',
            body: 'جهان', age: 'سن شما', weightCol: 'وزن شما', kg: 'کیلوگرام',
            hint: 'سن به سال‌های همان جهان حساب شده؛ وزن نشان می‌دهد آنجا خود را چقدر سنگین احساس می‌کنید.' },
        scale: { title: 'اندازه‌ها و فاصله‌های واقعی', sizes: 'اندازه‌های واقعی', distances: 'فاصله‌های واقعی',
            sizesNote: 'اگر آفتاب این‌قدر بزرگ می‌بود، زمین همین‌قدر کوچک می‌بود. قطر آفتاب 109 برابر زمین است.',
            distNote: 'سیاره‌ها در فاصله واقعی‌شان از آفتاب. بیشتر منظومه شمسی خالی است!',
            zoomNote: 'سیاره‌های داخلی، 10 برابر بزرگ‌نمایی شده' },
        quiz: { title: 'آزمون منظومه شمسی', next: 'سؤال بعدی', correct: 'درست است! 🎉', wrong: 'درست نیست. جواب درست:',
            score: 'نمره', again: 'دوباره شروع کنید', done: 'آزمون تمام شد!' },
        questions: ['بزرگ‌ترین سیاره منظومه شمسی ما کدام است؟', 'کدام سیاره نزدیک‌ترین سیاره به آفتاب است؟',
            'کدام سیاره به خاطر حلقه‌های زیبایش مشهور است؟', 'به کدام سیاره «سیاره سرخ» می‌گویند؟',
            'گرم‌ترین سیاره کدام است؟', 'کدام سیاره دورترین سیاره از آفتاب است؟',
            'زندگی در کدام سیاره شناخته شده است؟', 'کدام سیاره به پهلو خوابیده می‌چرخد؟',
            'کدام سیاره کوتوله در آن سوی نپتون است؟', 'ماه به دور کدام سیاره می‌چرخد؟'],
        ws: { title: 'ورقه کار منظومه شمسی', name: 'نام:', date: 'تاریخ:',
            intro: 'به سؤال‌های زیر جواب دهید. برای کمک از برنامه منظومه شمسی استفاده کنید.',
            order: 'سیاره‌ها را به ترتیب از آفتاب بنویسید:', print: '🖨️ چاپ', answers: 'نمایش جواب‌ها', back: '← بازگشت به برنامه' }
    }, {
        pluto: ['پلوتو', 'پلوتو یک سیاره کوتوله در کمربند کویپر، آن سوی نپتون است. تا سال 2006 آن را سیاره نهم می‌نامیدند. قطر آن 2,376 کیلومتر است که از ماه ما هم کوچک‌تر است. مدار پلوتو بسیار بیضوی و کج است و در 248 سال یک دور کامل به دور آفتاب می‌زند. پلوتو 5 قمر شناخته‌شده دارد که بزرگ‌ترین آن‌ها شارون است.'],
        ceres: ['سرس', 'سرس بزرگ‌ترین جرم در کمربند سیارک‌ها میان مریخ و مشتری و تنها سیاره کوتوله در بخش داخلی منظومه شمسی است. قطر آن حدود 940 کیلومتر است. سرس در 4.6 سال یک دور به دور آفتاب می‌زند. موقعیت آن در اینجا تقریبی است.'],
        halley: ['ستاره دنباله‌دار هالی', 'ستاره دنباله‌دار هالی گلوله‌ای از یخ و گرد و خاک است که تقریباً هر 76 سال یک بار به آفتاب نزدیک می‌شود. وقتی به آفتاب نزدیک می‌شود، یخ آن به گاز تبدیل شده و دنباله درخشان و درازی می‌سازد که همیشه به سمت مخالف آفتاب است. آخرین بار در سال 1986 از زمین دیده شد و در سال 2061 دوباره برمی‌گردد. این ستاره دنباله‌دار در جهت مخالف سیاره‌ها می‌چرخد.']
    });

    // ------------------------------------------------------------ English
    add('en', {
        moonPhases: ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous',
            'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'],
        lit: 'lit', nextFull: 'Next full moon', nextNew: 'Next new moon',
        north: 'North', south: 'South', seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
        btnAge: ' Your age & weight', btnScale: ' True scale', btnQuiz: ' Quiz', btnWorksheet: ' Teacher worksheet',
        facts: { diameter: 'Diameter', distSun: 'Distance from the Sun', distEarth: 'Distance from Earth', day: 'Length of a day',
            orbit: 'One full orbit', moons: 'Moons', temp: 'Average temperature', gravity: 'Gravity (Earth = 1)' },
        units: { km: 'km', mkm: 'million km', hours: 'hours', days: 'days', years: 'years' },
        age: { title: 'Your age and weight on other worlds', birthday: 'Birthday:', weight: 'Weight (kg):',
            body: 'World', age: 'Your age', weightCol: 'Your weight', kg: 'kg',
            hint: 'Age is counted in that world\'s years; weight shows how heavy you would feel there.' },
        scale: { title: 'Real sizes and distances', sizes: 'Real sizes', distances: 'Real distances',
            sizesNote: 'If the Sun were this big, Earth would be this small. The Sun is 109 times wider than Earth.',
            distNote: 'The planets at their real distances from the Sun. Most of the solar system is empty space!',
            zoomNote: 'Inner planets, zoomed in 10×' },
        quiz: { title: 'Solar System Quiz', next: 'Next question', correct: 'Correct! 🎉', wrong: 'Not quite. The answer is:',
            score: 'Score', again: 'Play again', done: 'Quiz complete!' },
        questions: ['Which is the largest planet in our solar system?', 'Which planet is closest to the Sun?',
            'Which planet is famous for its beautiful rings?', 'Which planet is called the "Red Planet"?',
            'Which is the hottest planet?', 'Which planet is farthest from the Sun?',
            'On which planet is life known to exist?', 'Which planet spins tipped over on its side?',
            'Which dwarf planet lies beyond Neptune?', 'Which planet does the Moon go around?'],
        ws: { title: 'Solar System Worksheet', name: 'Name:', date: 'Date:',
            intro: 'Answer the questions below. Use the Solar System app to help you.',
            order: 'Write the planets in order from the Sun:', print: '🖨️ Print', answers: 'Show answers', back: '← Back to the app' }
    }, {
        pluto: ['Pluto', 'Pluto is a dwarf planet in the Kuiper Belt, beyond Neptune. Until 2006 it was called the ninth planet. Its diameter is 2,376 km, smaller than our Moon. Pluto\'s orbit is very oval and tilted, and it takes 248 years to go around the Sun once. It has 5 known moons; the largest is Charon.'],
        ceres: ['Ceres', 'Ceres is the largest object in the asteroid belt between Mars and Jupiter, and the only dwarf planet in the inner solar system. Its diameter is about 940 km. Ceres takes 4.6 years to orbit the Sun once. Its position here is approximate.'],
        halley: ['Halley\'s Comet', 'Halley\'s Comet is a ball of ice and dust that comes close to the Sun about every 76 years. Near the Sun its ice turns into gas and forms a long glowing tail that always points away from the Sun. It was last seen from Earth in 1986 and will return in 2061. It travels around the Sun in the opposite direction to the planets.']
    });

    // ------------------------------------------------------------- Arabic
    add('ar', {
        moonPhases: ['محاق (قمر جديد)', 'هلال متزايد', 'تربيع أول', 'أحدب متزايد',
            'بدر', 'أحدب متناقص', 'تربيع ثانٍ', 'هلال متناقص'],
        lit: 'مضاء', nextFull: 'البدر القادم', nextNew: 'المحاق القادم',
        north: 'الشمال', south: 'الجنوب', seasons: ['الربيع', 'الصيف', 'الخريف', 'الشتاء'],
        btnAge: '⚖️ عمرك ووزنك', btnScale: '📏 الحجم الحقيقي', btnQuiz: '❓ اختبار', btnWorksheet: '📄 ورقة عمل للمعلم',
        facts: { diameter: 'القطر', distSun: 'البعد عن الشمس', distEarth: 'البعد عن الأرض', day: 'طول اليوم',
            orbit: 'دورة كاملة', moons: 'الأقمار', temp: 'متوسط درجة الحرارة', gravity: 'الجاذبية (الأرض = 1)' },
        units: { km: 'كم', mkm: 'مليون كم', hours: 'ساعة', days: 'يومًا', years: 'سنة' },
        age: { title: 'عمرك ووزنك على العوالم الأخرى', birthday: 'تاريخ الميلاد:', weight: 'الوزن (كغ):',
            body: 'العالم', age: 'عمرك', weightCol: 'وزنك', kg: 'كغ',
            hint: 'العمر محسوب بسنوات ذلك العالم، والوزن يبيّن مدى ثقلك هناك.' },
        scale: { title: 'الأحجام والمسافات الحقيقية', sizes: 'الأحجام الحقيقية', distances: 'المسافات الحقيقية',
            sizesNote: 'لو كانت الشمس بهذا الحجم، لكانت الأرض بهذا الصغر. قطر الشمس أكبر من قطر الأرض بـ 109 مرات.',
            distNote: 'الكواكب على أبعادها الحقيقية من الشمس. معظم النظام الشمسي فراغ!',
            zoomNote: 'الكواكب الداخلية مكبّرة 10 مرات' },
        quiz: { title: 'اختبار النظام الشمسي', next: 'السؤال التالي', correct: 'إجابة صحيحة! 🎉', wrong: 'ليست صحيحة. الإجابة هي:',
            score: 'النتيجة', again: 'العب مرة أخرى', done: 'انتهى الاختبار!' },
        questions: ['ما أكبر كوكب في نظامنا الشمسي؟', 'أي كوكب هو الأقرب إلى الشمس؟',
            'أي كوكب يشتهر بحلقاته الجميلة؟', 'أي كوكب يُسمّى «الكوكب الأحمر»؟',
            'ما أشد الكواكب حرارة؟', 'أي كوكب هو الأبعد عن الشمس؟',
            'على أي كوكب توجد حياة معروفة؟', 'أي كوكب يدور وهو مائل على جانبه؟',
            'ما الكوكب القزم الذي يقع بعد نبتون؟', 'حول أي كوكب يدور القمر؟'],
        ws: { title: 'ورقة عمل النظام الشمسي', name: 'الاسم:', date: 'التاريخ:',
            intro: 'أجب عن الأسئلة التالية. استعن بتطبيق النظام الشمسي.',
            order: 'اكتب الكواكب بالترتيب ابتداءً من الشمس:', print: '🖨️ طباعة', answers: 'إظهار الإجابات', back: '← العودة إلى التطبيق' }
    }, {
        pluto: ['بلوتو', 'بلوتو كوكب قزم في حزام كايبر، بعد نبتون. كان يُعدّ الكوكب التاسع حتى عام 2006. يبلغ قطره 2,376 كيلومترًا، أي أصغر من قمرنا. مداره بيضوي ومائل جدًا، ويُكمل دورة حول الشمس في 248 سنة. لبلوتو 5 أقمار معروفة أكبرها شارون.'],
        ceres: ['سيريس', 'سيريس أكبر جسم في حزام الكويكبات بين المريخ والمشتري، والكوكب القزم الوحيد في الجزء الداخلي من النظام الشمسي. يبلغ قطره نحو 940 كيلومترًا، ويُكمل دورة حول الشمس في 4.6 سنة. موقعه هنا تقريبي.'],
        halley: ['مذنب هالي', 'مذنب هالي كرة من الجليد والغبار تقترب من الشمس مرة كل 76 سنة تقريبًا. عندما يقترب من الشمس يتحول جليده إلى غاز ويكوّن ذيلًا طويلًا لامعًا يشير دائمًا بعيدًا عن الشمس. شوهد آخر مرة من الأرض عام 1986 وسيعود عام 2061. يدور حول الشمس في اتجاه معاكس لاتجاه الكواكب.']
    });

    // --------------------------------------------------------------- Urdu
    add('ur', {
        moonPhases: ['نیا چاند', 'بڑھتا ہلال', 'پہلی چوتھائی', 'بڑھتا ہوا چاند',
            'پورا چاند', 'گھٹتا ہوا چاند', 'آخری چوتھائی', 'گھٹتا ہلال'],
        lit: 'روشن', nextFull: 'اگلا پورا چاند', nextNew: 'اگلا نیا چاند',
        north: 'شمال', south: 'جنوب', seasons: ['بہار', 'گرمی', 'خزاں', 'سردی'],
        btnAge: '⚖️ آپ کی عمر اور وزن', btnScale: '📏 اصل پیمانہ', btnQuiz: '❓ کوئز', btnWorksheet: '📄 استاد کے لیے ورک شیٹ',
        facts: { diameter: 'قطر', distSun: 'سورج سے فاصلہ', distEarth: 'زمین سے فاصلہ', day: 'ایک دن کی لمبائی',
            orbit: 'ایک مکمل چکر', moons: 'چاند', temp: 'اوسط درجۂ حرارت', gravity: 'کششِ ثقل (زمین = 1)' },
        units: { km: 'کلومیٹر', mkm: 'ملین کلومیٹر', hours: 'گھنٹے', days: 'دن', years: 'سال' },
        age: { title: 'دوسری دنیاؤں پر آپ کی عمر اور وزن', birthday: 'تاریخِ پیدائش:', weight: 'وزن (کلوگرام):',
            body: 'دنیا', age: 'آپ کی عمر', weightCol: 'آپ کا وزن', kg: 'کلوگرام',
            hint: 'عمر اسی دنیا کے سالوں میں ہے؛ وزن بتاتا ہے کہ آپ وہاں کتنا بھاری محسوس کریں گے۔' },
        scale: { title: 'اصل جسامت اور فاصلے', sizes: 'اصل جسامت', distances: 'اصل فاصلے',
            sizesNote: 'اگر سورج اتنا بڑا ہوتا تو زمین اتنی چھوٹی ہوتی۔ سورج زمین سے 109 گنا چوڑا ہے۔',
            distNote: 'سیارے سورج سے اپنے اصل فاصلوں پر۔ نظامِ شمسی کا زیادہ تر حصہ خالی ہے!',
            zoomNote: 'اندرونی سیارے، 10 گنا بڑا کر کے' },
        quiz: { title: 'نظامِ شمسی کوئز', next: 'اگلا سوال', correct: 'درست! 🎉', wrong: 'درست نہیں۔ صحیح جواب:',
            score: 'اسکور', again: 'دوبارہ کھیلیں', done: 'کوئز مکمل!' },
        questions: ['ہمارے نظامِ شمسی کا سب سے بڑا سیارہ کون سا ہے؟', 'کون سا سیارہ سورج کے سب سے قریب ہے؟',
            'کون سا سیارہ اپنے خوبصورت حلقوں کی وجہ سے مشہور ہے؟', 'کس سیارے کو «سرخ سیارہ» کہا جاتا ہے؟',
            'سب سے گرم سیارہ کون سا ہے؟', 'کون سا سیارہ سورج سے سب سے دور ہے؟',
            'کس سیارے پر زندگی موجود ہے؟', 'کون سا سیارہ اپنے پہلو کے بل گھومتا ہے؟',
            'نیپچون سے آگے کون سا بونا سیارہ ہے؟', 'چاند کس سیارے کے گرد گھومتا ہے؟'],
        ws: { title: 'نظامِ شمسی ورک شیٹ', name: 'نام:', date: 'تاریخ:',
            intro: 'نیچے دیے گئے سوالات کے جواب دیں۔ مدد کے لیے نظامِ شمسی ایپ استعمال کریں۔',
            order: 'سیاروں کو سورج سے ترتیب وار لکھیں:', print: '🖨️ پرنٹ', answers: 'جوابات دکھائیں', back: '← ایپ پر واپس' }
    }, {
        pluto: ['پلوٹو', 'پلوٹو نیپچون سے آگے کائپر بیلٹ میں ایک بونا سیارہ ہے۔ 2006 تک اسے نواں سیارہ کہا جاتا تھا۔ اس کا قطر 2,376 کلومیٹر ہے، جو ہمارے چاند سے بھی چھوٹا ہے۔ اس کا مدار بہت بیضوی اور جھکا ہوا ہے، اور یہ 248 سال میں سورج کے گرد ایک چکر پورا کرتا ہے۔ پلوٹو کے 5 معلوم چاند ہیں جن میں سب سے بڑا شیرون ہے۔'],
        ceres: ['سیریس', 'سیریس مریخ اور مشتری کے درمیان سیارچوں کی پٹی کا سب سے بڑا جسم اور اندرونی نظامِ شمسی کا واحد بونا سیارہ ہے۔ اس کا قطر تقریباً 940 کلومیٹر ہے اور یہ 4.6 سال میں سورج کے گرد ایک چکر لگاتا ہے۔ یہاں اس کا مقام تقریبی ہے۔'],
        halley: ['ہیلی کا دمدار ستارہ', 'ہیلی کا دمدار ستارہ برف اور گرد کا ایک گولا ہے جو تقریباً ہر 76 سال بعد سورج کے قریب آتا ہے۔ سورج کے قریب آنے پر اس کی برف گیس بن جاتی ہے اور ایک لمبی چمکدار دُم بناتی ہے جو ہمیشہ سورج سے دور کی طرف ہوتی ہے۔ یہ آخری بار 1986 میں زمین سے دیکھا گیا اور 2061 میں واپس آئے گا۔ یہ سیاروں کی مخالف سمت میں سورج کے گرد گھومتا ہے۔']
    });

    // ------------------------------------------------------------ Turkish
    add('tr', {
        moonPhases: ['Yeni ay', 'Büyüyen hilal', 'İlk dördün', 'Büyüyen şişkin ay',
            'Dolunay', 'Küçülen şişkin ay', 'Son dördün', 'Küçülen hilal'],
        lit: 'aydınlık', nextFull: 'Sonraki dolunay', nextNew: 'Sonraki yeni ay',
        north: 'Kuzey', south: 'Güney', seasons: ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'],
        btnAge: '⚖️ Yaşınız ve kilonuz', btnScale: '📏 Gerçek ölçek', btnQuiz: '❓ Bilgi yarışması', btnWorksheet: '📄 Öğretmen çalışma kâğıdı',
        facts: { diameter: 'Çap', distSun: 'Güneş\'e uzaklık', distEarth: 'Dünya\'ya uzaklık', day: 'Bir günün uzunluğu',
            orbit: 'Bir tam tur', moons: 'Uydular', temp: 'Ortalama sıcaklık', gravity: 'Yer çekimi (Dünya = 1)' },
        units: { km: 'km', mkm: 'milyon km', hours: 'saat', days: 'gün', years: 'yıl' },
        age: { title: 'Diğer dünyalarda yaşınız ve kilonuz', birthday: 'Doğum tarihi:', weight: 'Kilo (kg):',
            body: 'Dünya', age: 'Yaşınız', weightCol: 'Kilonuz', kg: 'kg',
            hint: 'Yaş o dünyanın yıllarıyla hesaplanır; kilo orada kendinizi ne kadar ağır hissedeceğinizi gösterir.' },
        scale: { title: 'Gerçek boyutlar ve uzaklıklar', sizes: 'Gerçek boyutlar', distances: 'Gerçek uzaklıklar',
            sizesNote: 'Güneş bu kadar büyük olsaydı, Dünya bu kadar küçük olurdu. Güneş, Dünya\'dan 109 kat daha geniştir.',
            distNote: 'Gezegenler Güneş\'e gerçek uzaklıklarında. Güneş sisteminin büyük kısmı boşluktur!',
            zoomNote: 'İç gezegenler, 10 kat yakınlaştırılmış' },
        quiz: { title: 'Güneş Sistemi Bilgi Yarışması', next: 'Sonraki soru', correct: 'Doğru! 🎉', wrong: 'Pek değil. Doğru cevap:',
            score: 'Puan', again: 'Tekrar oyna', done: 'Yarışma bitti!' },
        questions: ['Güneş sistemimizin en büyük gezegeni hangisidir?', 'Güneş\'e en yakın gezegen hangisidir?',
            'Hangi gezegen güzel halkalarıyla ünlüdür?', 'Hangi gezegene "Kızıl Gezegen" denir?',
            'En sıcak gezegen hangisidir?', 'Güneş\'ten en uzak gezegen hangisidir?',
            'Hangi gezegende yaşam olduğu bilinmektedir?', 'Hangi gezegen yan yatmış hâlde döner?',
            'Neptün\'ün ötesindeki cüce gezegen hangisidir?', 'Ay hangi gezegenin etrafında döner?'],
        ws: { title: 'Güneş Sistemi Çalışma Kâğıdı', name: 'Ad:', date: 'Tarih:',
            intro: 'Aşağıdaki soruları cevaplayın. Yardım için Güneş Sistemi uygulamasını kullanın.',
            order: 'Gezegenleri Güneş\'ten başlayarak sırayla yazın:', print: '🖨️ Yazdır', answers: 'Cevapları göster', back: '← Uygulamaya dön' }
    }, {
        pluto: ['Plüton', 'Plüton, Neptün\'ün ötesinde Kuiper Kuşağı\'nda bulunan bir cüce gezegendir. 2006 yılına kadar dokuzuncu gezegen olarak biliniyordu. Çapı 2.376 km\'dir; yani Ay\'ımızdan bile küçüktür. Yörüngesi çok basık ve eğiktir; Güneş\'in etrafındaki bir turunu 248 yılda tamamlar. Plüton\'un bilinen 5 uydusu vardır; en büyüğü Charon\'dur.'],
        ceres: ['Ceres', 'Ceres, Mars ile Jüpiter arasındaki asteroit kuşağının en büyük cismi ve iç güneş sistemindeki tek cüce gezegendir. Çapı yaklaşık 940 km\'dir. Güneş\'in etrafındaki bir turunu 4,6 yılda tamamlar. Buradaki konumu yaklaşıktır.'],
        halley: ['Halley Kuyruklu Yıldızı', 'Halley Kuyruklu Yıldızı, yaklaşık her 76 yılda bir Güneş\'e yaklaşan bir buz ve toz topudur. Güneş\'e yaklaştığında buzu gaza dönüşür ve her zaman Güneş\'in ters yönünü gösteren uzun, parlak bir kuyruk oluşturur. Dünya\'dan en son 1986\'da görüldü ve 2061\'de geri dönecek. Güneş\'in etrafında gezegenlerin tersi yönünde döner.']
    });

    // ------------------------------------------------------------- French
    add('fr', {
        moonPhases: ['Nouvelle lune', 'Premier croissant', 'Premier quartier', 'Gibbeuse croissante',
            'Pleine lune', 'Gibbeuse décroissante', 'Dernier quartier', 'Dernier croissant'],
        lit: 'éclairée', nextFull: 'Prochaine pleine lune', nextNew: 'Prochaine nouvelle lune',
        north: 'Nord', south: 'Sud', seasons: ['Printemps', 'Été', 'Automne', 'Hiver'],
        btnAge: '⚖️ Votre âge et votre poids', btnScale: '📏 Vraie échelle', btnQuiz: '❓ Quiz', btnWorksheet: '📄 Fiche pour l\'enseignant',
        facts: { diameter: 'Diamètre', distSun: 'Distance au Soleil', distEarth: 'Distance à la Terre', day: 'Durée d\'une journée',
            orbit: 'Une orbite complète', moons: 'Lunes', temp: 'Température moyenne', gravity: 'Gravité (Terre = 1)' },
        units: { km: 'km', mkm: 'millions de km', hours: 'heures', days: 'jours', years: 'ans' },
        age: { title: 'Votre âge et votre poids sur d\'autres mondes', birthday: 'Date de naissance :', weight: 'Poids (kg) :',
            body: 'Monde', age: 'Votre âge', weightCol: 'Votre poids', kg: 'kg',
            hint: 'L\'âge est compté en années de ce monde ; le poids indique à quel point vous vous sentiriez lourd.' },
        scale: { title: 'Tailles et distances réelles', sizes: 'Tailles réelles', distances: 'Distances réelles',
            sizesNote: 'Si le Soleil était aussi grand, la Terre serait aussi petite. Le Soleil est 109 fois plus large que la Terre.',
            distNote: 'Les planètes à leur vraie distance du Soleil. Le système solaire est surtout du vide !',
            zoomNote: 'Planètes intérieures, zoom ×10' },
        quiz: { title: 'Quiz du système solaire', next: 'Question suivante', correct: 'Bravo ! 🎉', wrong: 'Pas tout à fait. La réponse est :',
            score: 'Score', again: 'Rejouer', done: 'Quiz terminé !' },
        questions: ['Quelle est la plus grande planète de notre système solaire ?', 'Quelle planète est la plus proche du Soleil ?',
            'Quelle planète est célèbre pour ses magnifiques anneaux ?', 'Quelle planète appelle-t-on la « planète rouge » ?',
            'Quelle est la planète la plus chaude ?', 'Quelle planète est la plus éloignée du Soleil ?',
            'Sur quelle planète la vie est-elle connue ?', 'Quelle planète tourne couchée sur le côté ?',
            'Quelle planète naine se trouve au-delà de Neptune ?', 'Autour de quelle planète tourne la Lune ?'],
        ws: { title: 'Fiche d\'activité : le système solaire', name: 'Nom :', date: 'Date :',
            intro: 'Réponds aux questions ci-dessous. Aide-toi de l\'application du système solaire.',
            order: 'Écris les planètes dans l\'ordre à partir du Soleil :', print: '🖨️ Imprimer', answers: 'Afficher les réponses', back: '← Retour à l\'application' }
    }, {
        pluto: ['Pluton', 'Pluton est une planète naine de la ceinture de Kuiper, au-delà de Neptune. Jusqu\'en 2006, on l\'appelait la neuvième planète. Son diamètre est de 2 376 km, plus petit que notre Lune. Son orbite est très ovale et inclinée ; Pluton fait le tour du Soleil en 248 ans. Elle a 5 lunes connues, dont la plus grande est Charon.'],
        ceres: ['Cérès', 'Cérès est le plus grand objet de la ceinture d\'astéroïdes entre Mars et Jupiter, et la seule planète naine du système solaire intérieur. Son diamètre est d\'environ 940 km. Cérès fait le tour du Soleil en 4,6 ans. Sa position ici est approximative.'],
        halley: ['La comète de Halley', 'La comète de Halley est une boule de glace et de poussière qui s\'approche du Soleil environ tous les 76 ans. Près du Soleil, sa glace se transforme en gaz et forme une longue queue brillante, toujours dirigée à l\'opposé du Soleil. Elle a été vue de la Terre pour la dernière fois en 1986 et reviendra en 2061. Elle tourne autour du Soleil dans le sens inverse des planètes.']
    });

    // ------------------------------------------------------------ Spanish
    add('es', {
        moonPhases: ['Luna nueva', 'Luna creciente', 'Cuarto creciente', 'Gibosa creciente',
            'Luna llena', 'Gibosa menguante', 'Cuarto menguante', 'Luna menguante'],
        lit: 'iluminada', nextFull: 'Próxima luna llena', nextNew: 'Próxima luna nueva',
        north: 'Norte', south: 'Sur', seasons: ['Primavera', 'Verano', 'Otoño', 'Invierno'],
        btnAge: '⚖️ Tu edad y tu peso', btnScale: '📏 Escala real', btnQuiz: '❓ Cuestionario', btnWorksheet: '📄 Ficha para el docente',
        facts: { diameter: 'Diámetro', distSun: 'Distancia al Sol', distEarth: 'Distancia a la Tierra', day: 'Duración de un día',
            orbit: 'Una órbita completa', moons: 'Lunas', temp: 'Temperatura media', gravity: 'Gravedad (Tierra = 1)' },
        units: { km: 'km', mkm: 'millones de km', hours: 'horas', days: 'días', years: 'años' },
        age: { title: 'Tu edad y tu peso en otros mundos', birthday: 'Fecha de nacimiento:', weight: 'Peso (kg):',
            body: 'Mundo', age: 'Tu edad', weightCol: 'Tu peso', kg: 'kg',
            hint: 'La edad se cuenta en años de ese mundo; el peso muestra cuánto pesarías allí.' },
        scale: { title: 'Tamaños y distancias reales', sizes: 'Tamaños reales', distances: 'Distancias reales',
            sizesNote: 'Si el Sol fuera así de grande, la Tierra sería así de pequeña. El Sol es 109 veces más ancho que la Tierra.',
            distNote: 'Los planetas a su distancia real del Sol. ¡La mayor parte del sistema solar es espacio vacío!',
            zoomNote: 'Planetas interiores, ampliados ×10' },
        quiz: { title: 'Cuestionario del sistema solar', next: 'Siguiente pregunta', correct: '¡Correcto! 🎉', wrong: 'No exactamente. La respuesta es:',
            score: 'Puntuación', again: 'Jugar otra vez', done: '¡Cuestionario terminado!' },
        questions: ['¿Cuál es el planeta más grande de nuestro sistema solar?', '¿Qué planeta está más cerca del Sol?',
            '¿Qué planeta es famoso por sus hermosos anillos?', '¿A qué planeta se le llama el «planeta rojo»?',
            '¿Cuál es el planeta más caliente?', '¿Qué planeta está más lejos del Sol?',
            '¿En qué planeta se sabe que existe vida?', '¿Qué planeta gira acostado de lado?',
            '¿Qué planeta enano está más allá de Neptuno?', '¿Alrededor de qué planeta gira la Luna?'],
        ws: { title: 'Ficha del sistema solar', name: 'Nombre:', date: 'Fecha:',
            intro: 'Responde a las preguntas. Usa la aplicación del sistema solar como ayuda.',
            order: 'Escribe los planetas en orden desde el Sol:', print: '🖨️ Imprimir', answers: 'Mostrar respuestas', back: '← Volver a la aplicación' }
    }, {
        pluto: ['Plutón', 'Plutón es un planeta enano del cinturón de Kuiper, más allá de Neptuno. Hasta 2006 se le llamaba el noveno planeta. Su diámetro es de 2.376 km, más pequeño que nuestra Luna. Su órbita es muy ovalada e inclinada, y tarda 248 años en dar una vuelta al Sol. Tiene 5 lunas conocidas; la mayor es Caronte.'],
        ceres: ['Ceres', 'Ceres es el objeto más grande del cinturón de asteroides, entre Marte y Júpiter, y el único planeta enano del sistema solar interior. Su diámetro es de unos 940 km. Ceres tarda 4,6 años en dar una vuelta al Sol. Aquí su posición es aproximada.'],
        halley: ['El cometa Halley', 'El cometa Halley es una bola de hielo y polvo que se acerca al Sol aproximadamente cada 76 años. Cerca del Sol, su hielo se convierte en gas y forma una larga cola brillante que siempre apunta en dirección contraria al Sol. Se vio desde la Tierra por última vez en 1986 y volverá en 2061. Gira alrededor del Sol en sentido contrario al de los planetas.']
    });
})();

// ---------------------------------------------------------------------------
// Second set of tools: tonight's sky, eclipses, compare, seasons, share,
// read aloud. Merged into each language's `learn` text above.
(function () {
    const more = (code, learn) => window.SolarI18n.extend(code, { learn });

    more('ps', {
        btnSky: '🔭 د نن شپې اسمان', btnEclipse: '🌘 کسوف او خسوف', btnCompare: '🆚 سیارې پرتله کړئ',
        btnSeasons: '🌍 موسمونه', btnShare: '🔗 شریکول', listen: '🔊 واورئ', stopListen: '⏹ ودرول',
        sky: { title: 'د نن شپې اسمان', note: 'د اپلیکیشن د ښودل شوې نېټې لپاره، د افغانستان په څېر منځنیو شمالي عرض البلدونو څخه.',
            hidden: 'نه لیدل کیږي (لمر ته ډېره نږدې ده)', evening: 'له لمر لوېدو وروسته، په لوېدیځ کې',
            eveningNight: 'له ماښام څخه تر نیمې شپې وروسته', allNight: 'ټوله شپه', nightMorning: 'له نیمې شپې څخه تر سهار پورې',
            morning: 'له لمر راختو مخکې، په ختیځ کې', telescope: 'دوربین ته اړتیا لري' },
        eclipse: { title: 'کسوف (لمر نیونه) او خسوف (سپوږمۍ نیونه)', nextSolar: 'راتلونکي کسوفونه (لمر نیونې)', nextLunar: 'راتلونکي خسوفونه (سپوږمۍ نیونې)',
            total: 'بشپړه', annular: 'کړۍ ډوله', partial: 'نیمګړې',
            solarHow: 'کسوف (لمر نیونه) هغه وخت پېښیږي چې سپوږمۍ د لمر او ځمکې ترمنځ راشي او سیوری یې په ځمکه ولوېږي (یوازې د نوې سپوږمۍ پر مهال).',
            lunarHow: 'خسوف (سپوږمۍ نیونه) هغه وخت پېښیږي چې ځمکه د لمر او سپوږمۍ ترمنځ راشي او د ځمکې سیوری په سپوږمۍ ولوېږي (یوازې د بشپړې سپوږمۍ پر مهال).',
            note: 'هر کسوف یا خسوف یوازې د ځمکې له ځینو برخو لیدل کیږي.' },
        compare: { title: 'دوې نړۍ پرتله کړئ' },
        seasonsInfo: { title: 'ولې موسمونه لرو؟',
            text: 'د ځمکې محور 23.4 درجې کوږ دی. په جون کې شمالي نیمه کره لمر ته کږه وي: په شمال کې دوبی او په جنوب کې ژمی دی. په دسمبر کې برعکس وي. موسمونه د ځمکې او لمر د واټن له امله نه دي، بلکې د همدې کوږوالي له امله دي.' },
        share: { title: 'دا اپلیکیشن شریک کړئ', text: 'کوډ سکین کړئ یا لینک شریک کړئ', copy: 'لینک کاپي کړئ', copied: 'کاپي شو!', shareBtn: 'شریکول' }
    });

    more('fa', {
        btnSky: '🔭 آسمان امشب', btnEclipse: '🌘 کسوف و خسوف', btnCompare: '🆚 مقایسه سیاره‌ها',
        btnSeasons: '🌍 فصل‌ها', btnShare: '🔗 اشتراک', listen: '🔊 بشنوید', stopListen: '⏹ توقف',
        sky: { title: 'آسمان امشب', note: 'برای تاریخی که برنامه نشان می‌دهد، از عرض‌های جغرافیایی میانه شمالی مانند افغانستان.',
            hidden: 'دیده نمی‌شود (بسیار نزدیک به آفتاب)', evening: 'بعد از غروب آفتاب، در غرب',
            eveningNight: 'از شام تا بعد از نیمه‌شب', allNight: 'تمام شب', nightMorning: 'از نیمه‌شب تا صبح',
            morning: 'پیش از طلوع آفتاب، در شرق', telescope: 'به دوربین نجومی نیاز دارد' },
        eclipse: { title: 'کسوف و خسوف', nextSolar: 'کسوف‌های بعدی (گرفتن آفتاب)', nextLunar: 'خسوف‌های بعدی (گرفتن ماه)',
            total: 'کامل', annular: 'حلقوی', partial: 'جزئی',
            solarHow: 'کسوف وقتی رخ می‌دهد که ماه میان آفتاب و زمین قرار بگیرد و سایه‌اش روی زمین بیفتد (فقط هنگام ماه نو).',
            lunarHow: 'خسوف وقتی رخ می‌دهد که زمین میان آفتاب و ماه قرار بگیرد و سایه زمین روی ماه بیفتد (فقط هنگام ماه کامل).',
            note: 'هر گرفتگی فقط از بخش‌هایی از زمین دیده می‌شود.' },
        compare: { title: 'دو جهان را مقایسه کنید' },
        seasonsInfo: { title: 'چرا فصل‌ها داریم؟',
            text: 'محور زمین 23.4 درجه کج است. در ماه جون نیم‌کره شمالی به سمت آفتاب خم است: در شمال تابستان و در جنوب زمستان است. در دسمبر برعکس است. فصل‌ها به خاطر فاصله زمین از آفتاب نیستند، بلکه به خاطر همین کجی‌اند.' },
        share: { title: 'این برنامه را به اشتراک بگذارید', text: 'کد را اسکن کنید یا لینک را بفرستید', copy: 'کاپی لینک', copied: 'کاپی شد!', shareBtn: 'اشتراک' }
    });

    more('en', {
        btnSky: "Tonight's sky", btnEclipse: 'Eclipses', btnCompare: 'Compare planets',
        btnSeasons: 'Seasons', btnShare: 'Share', listen: '🔊 Listen', stopListen: '⏹ Stop',
        sky: { title: "Tonight's sky", note: 'For the date shown in the app, seen from mid-northern latitudes such as Afghanistan.',
            hidden: 'Not visible (too close to the Sun)', evening: 'After sunset, in the west',
            eveningNight: 'From evening until after midnight', allNight: 'All night long', nightMorning: 'From midnight until dawn',
            morning: 'Before sunrise, in the east', telescope: 'Needs a telescope' },
        eclipse: { title: 'Eclipses', nextSolar: 'Next solar eclipses', nextLunar: 'Next lunar eclipses',
            total: 'Total', annular: 'Annular (ring)', partial: 'Partial',
            solarHow: 'A solar eclipse happens when the Moon passes between the Sun and Earth and its shadow falls on Earth (only at new moon).',
            lunarHow: "A lunar eclipse happens when Earth passes between the Sun and the Moon and Earth's shadow falls on the Moon (only at full moon).",
            note: 'Each eclipse can be seen only from some parts of Earth.' },
        compare: { title: 'Compare two worlds' },
        seasonsInfo: { title: 'Why do we have seasons?',
            text: "Earth's axis is tilted 23.4°. In June the northern half leans toward the Sun: it is summer in the north and winter in the south. In December it is the other way round. Seasons are caused by this tilt, not by Earth's distance from the Sun." },
        share: { title: 'Share this app', text: 'Scan the code or share the link', copy: 'Copy link', copied: 'Copied!', shareBtn: 'Share' }
    });

    more('ar', {
        btnSky: '🔭 سماء الليلة', btnEclipse: '🌘 الكسوف والخسوف', btnCompare: '🆚 قارن الكواكب',
        btnSeasons: '🌍 الفصول', btnShare: '🔗 مشاركة', listen: '🔊 استمع', stopListen: '⏹ إيقاف',
        sky: { title: 'سماء الليلة', note: 'للتاريخ المعروض في التطبيق، من خطوط العرض الشمالية المتوسطة مثل أفغانستان.',
            hidden: 'غير مرئي (قريب جدًا من الشمس)', evening: 'بعد الغروب، في الغرب',
            eveningNight: 'من المساء حتى ما بعد منتصف الليل', allNight: 'طوال الليل', nightMorning: 'من منتصف الليل حتى الفجر',
            morning: 'قبل الشروق، في الشرق', telescope: 'يحتاج إلى تلسكوب' },
        eclipse: { title: 'الكسوف والخسوف', nextSolar: 'كسوفات الشمس القادمة', nextLunar: 'خسوفات القمر القادمة',
            total: 'كلي', annular: 'حلقي', partial: 'جزئي',
            solarHow: 'يحدث كسوف الشمس عندما يمر القمر بين الشمس والأرض فيقع ظله على الأرض (عند المحاق فقط).',
            lunarHow: 'يحدث خسوف القمر عندما تمر الأرض بين الشمس والقمر فيقع ظل الأرض على القمر (عند البدر فقط).',
            note: 'لا يُرى كل كسوف أو خسوف إلا من بعض أجزاء الأرض.' },
        compare: { title: 'قارن بين عالمين' },
        seasonsInfo: { title: 'لماذا توجد الفصول؟',
            text: 'محور الأرض مائل بمقدار 23.4 درجة. في يونيو يميل نصف الكرة الشمالي نحو الشمس، فيكون الصيف في الشمال والشتاء في الجنوب، وفي ديسمبر يحدث العكس. تنتج الفصول عن هذا الميل، لا عن بُعد الأرض عن الشمس.' },
        share: { title: 'شارك هذا التطبيق', text: 'امسح الرمز أو شارك الرابط', copy: 'نسخ الرابط', copied: 'تم النسخ!', shareBtn: 'مشاركة' }
    });

    more('ur', {
        btnSky: '🔭 آج رات کا آسمان', btnEclipse: '🌘 سورج اور چاند گرہن', btnCompare: '🆚 سیاروں کا موازنہ',
        btnSeasons: '🌍 موسم', btnShare: '🔗 شیئر کریں', listen: '🔊 سنیں', stopListen: '⏹ روکیں',
        sky: { title: 'آج رات کا آسمان', note: 'ایپ میں دکھائی گئی تاریخ کے لیے، افغانستان جیسے درمیانی شمالی عرض بلد سے۔',
            hidden: 'نظر نہیں آتا (سورج کے بہت قریب)', evening: 'غروبِ آفتاب کے بعد، مغرب میں',
            eveningNight: 'شام سے آدھی رات کے بعد تک', allNight: 'پوری رات', nightMorning: 'آدھی رات سے صبح تک',
            morning: 'طلوعِ آفتاب سے پہلے، مشرق میں', telescope: 'دوربین کی ضرورت ہے' },
        eclipse: { title: 'سورج اور چاند گرہن', nextSolar: 'اگلے سورج گرہن', nextLunar: 'اگلے چاند گرہن',
            total: 'مکمل', annular: 'کنگن نما', partial: 'جزوی',
            solarHow: 'سورج گرہن تب ہوتا ہے جب چاند سورج اور زمین کے درمیان آ جاتا ہے اور اس کا سایہ زمین پر پڑتا ہے (صرف نئے چاند پر)۔',
            lunarHow: 'چاند گرہن تب ہوتا ہے جب زمین سورج اور چاند کے درمیان آ جاتی ہے اور زمین کا سایہ چاند پر پڑتا ہے (صرف پورے چاند پر)۔',
            note: 'ہر گرہن زمین کے صرف کچھ حصوں سے نظر آتا ہے۔' },
        compare: { title: 'دو دنیاؤں کا موازنہ کریں' },
        seasonsInfo: { title: 'موسم کیوں بدلتے ہیں؟',
            text: 'زمین کا محور 23.4 درجے جھکا ہوا ہے۔ جون میں شمالی نصف کرہ سورج کی طرف جھکا ہوتا ہے: شمال میں گرمی اور جنوب میں سردی ہوتی ہے۔ دسمبر میں اس کے برعکس ہوتا ہے۔ موسم اسی جھکاؤ کی وجہ سے ہیں، زمین کے سورج سے فاصلے کی وجہ سے نہیں۔' },
        share: { title: 'یہ ایپ شیئر کریں', text: 'کوڈ اسکین کریں یا لنک شیئر کریں', copy: 'لنک کاپی کریں', copied: 'کاپی ہو گیا!', shareBtn: 'شیئر کریں' }
    });

    more('tr', {
        btnSky: '🔭 Bu gecenin gökyüzü', btnEclipse: '🌘 Tutulmalar', btnCompare: '🆚 Gezegenleri karşılaştır',
        btnSeasons: '🌍 Mevsimler', btnShare: '🔗 Paylaş', listen: '🔊 Dinle', stopListen: '⏹ Durdur',
        sky: { title: 'Bu gecenin gökyüzü', note: 'Uygulamada gösterilen tarih için, Afganistan gibi orta kuzey enlemlerinden.',
            hidden: 'Görünmez (Güneş\'e çok yakın)', evening: 'Gün batımından sonra, batıda',
            eveningNight: 'Akşamdan gece yarısından sonrasına kadar', allNight: 'Bütün gece', nightMorning: 'Gece yarısından şafağa kadar',
            morning: 'Gün doğumundan önce, doğuda', telescope: 'Teleskop gerekir' },
        eclipse: { title: 'Tutulmalar', nextSolar: 'Sonraki Güneş tutulmaları', nextLunar: 'Sonraki Ay tutulmaları',
            total: 'Tam', annular: 'Halkalı', partial: 'Parçalı',
            solarHow: 'Güneş tutulması, Ay Güneş ile Dünya arasına girdiğinde ve gölgesi Dünya\'ya düştüğünde olur (yalnızca yeni ayda).',
            lunarHow: 'Ay tutulması, Dünya Güneş ile Ay arasına girdiğinde ve Dünya\'nın gölgesi Ay\'a düştüğünde olur (yalnızca dolunayda).',
            note: 'Her tutulma Dünya\'nın yalnızca bazı yerlerinden görülür.' },
        compare: { title: 'İki dünyayı karşılaştırın' },
        seasonsInfo: { title: 'Neden mevsimler var?',
            text: 'Dünya\'nın ekseni 23,4 derece eğiktir. Haziranda kuzey yarım küre Güneş\'e doğru eğilir: kuzeyde yaz, güneyde kış olur. Aralıkta tersi olur. Mevsimler bu eğiklikten kaynaklanır, Dünya\'nın Güneş\'e uzaklığından değil.' },
        share: { title: 'Bu uygulamayı paylaşın', text: 'Kodu tarayın veya bağlantıyı paylaşın', copy: 'Bağlantıyı kopyala', copied: 'Kopyalandı!', shareBtn: 'Paylaş' }
    });

    more('fr', {
        btnSky: '🔭 Le ciel ce soir', btnEclipse: '🌘 Éclipses', btnCompare: '🆚 Comparer les planètes',
        btnSeasons: '🌍 Saisons', btnShare: '🔗 Partager', listen: '🔊 Écouter', stopListen: '⏹ Arrêter',
        sky: { title: 'Le ciel ce soir', note: 'Pour la date affichée dans l\'application, vu depuis les latitudes moyennes de l\'hémisphère nord, comme l\'Afghanistan.',
            hidden: 'Invisible (trop près du Soleil)', evening: 'Après le coucher du soleil, à l\'ouest',
            eveningNight: 'Du soir jusqu\'après minuit', allNight: 'Toute la nuit', nightMorning: 'De minuit jusqu\'à l\'aube',
            morning: 'Avant le lever du soleil, à l\'est', telescope: 'Télescope nécessaire' },
        eclipse: { title: 'Éclipses', nextSolar: 'Prochaines éclipses de Soleil', nextLunar: 'Prochaines éclipses de Lune',
            total: 'Totale', annular: 'Annulaire', partial: 'Partielle',
            solarHow: 'Une éclipse de Soleil se produit quand la Lune passe entre le Soleil et la Terre et que son ombre tombe sur la Terre (seulement à la nouvelle lune).',
            lunarHow: 'Une éclipse de Lune se produit quand la Terre passe entre le Soleil et la Lune et que l\'ombre de la Terre tombe sur la Lune (seulement à la pleine lune).',
            note: 'Chaque éclipse n\'est visible que depuis certaines régions de la Terre.' },
        compare: { title: 'Comparer deux mondes' },
        seasonsInfo: { title: 'Pourquoi y a-t-il des saisons ?',
            text: 'L\'axe de la Terre est incliné de 23,4°. En juin, l\'hémisphère nord penche vers le Soleil : c\'est l\'été au nord et l\'hiver au sud. En décembre, c\'est l\'inverse. Les saisons viennent de cette inclinaison, pas de la distance entre la Terre et le Soleil.' },
        share: { title: 'Partager cette application', text: 'Scannez le code ou partagez le lien', copy: 'Copier le lien', copied: 'Copié !', shareBtn: 'Partager' }
    });

    more('es', {
        btnSky: '🔭 El cielo esta noche', btnEclipse: '🌘 Eclipses', btnCompare: '🆚 Comparar planetas',
        btnSeasons: '🌍 Estaciones', btnShare: '🔗 Compartir', listen: '🔊 Escuchar', stopListen: '⏹ Detener',
        sky: { title: 'El cielo esta noche', note: 'Para la fecha mostrada en la aplicación, vista desde latitudes medias del norte, como Afganistán.',
            hidden: 'No visible (demasiado cerca del Sol)', evening: 'Después de la puesta del sol, en el oeste',
            eveningNight: 'Desde el anochecer hasta pasada la medianoche', allNight: 'Toda la noche', nightMorning: 'Desde la medianoche hasta el amanecer',
            morning: 'Antes del amanecer, en el este', telescope: 'Necesita un telescopio' },
        eclipse: { title: 'Eclipses', nextSolar: 'Próximos eclipses de Sol', nextLunar: 'Próximos eclipses de Luna',
            total: 'Total', annular: 'Anular', partial: 'Parcial',
            solarHow: 'Un eclipse de Sol ocurre cuando la Luna pasa entre el Sol y la Tierra y su sombra cae sobre la Tierra (solo en luna nueva).',
            lunarHow: 'Un eclipse de Luna ocurre cuando la Tierra pasa entre el Sol y la Luna y la sombra de la Tierra cae sobre la Luna (solo en luna llena).',
            note: 'Cada eclipse solo se ve desde algunas partes de la Tierra.' },
        compare: { title: 'Compara dos mundos' },
        seasonsInfo: { title: '¿Por qué hay estaciones?',
            text: 'El eje de la Tierra está inclinado 23,4°. En junio, el hemisferio norte se inclina hacia el Sol: es verano en el norte e invierno en el sur. En diciembre ocurre lo contrario. Las estaciones se deben a esta inclinación, no a la distancia entre la Tierra y el Sol.' },
        share: { title: 'Comparte esta aplicación', text: 'Escanea el código o comparte el enlace', copy: 'Copiar enlace', copied: '¡Copiado!', shareBtn: 'Compartir' }
    });
})();

// ---------------------------------------------------------------------------
// "Use my location" in Tonight's sky. {time} {alt} {dir} {lat} {lon} are filled in.
(function () {
    const loc = (code, skyLoc) => window.SolarI18n.extend(code, { learn: { skyLoc } });
    loc('ps', { use: '📍 زما ځای وکاروئ', locating: 'ستاسو ځای موندل کیږي…', denied: 'ستاسو ځای ونه موندل شو؛ عمومي ځوابونه ښودل کیږي.',
        best: 'غوره وخت شاوخوا {time}: {alt}° لوړ، د {dir} په لوري', notTonight: 'نن شپه ستاسو له ځای څخه نه لیدل کیږي',
        noNight: 'نن شپه دلته اسمان تیاره نه کیږي', forget: 'زما ځای هېر کړئ',
        note: 'ستاسو د ځای لپاره ({lat}°، {lon}°). ستاسو ځای یوازې په همدې وسیله کې پاتې کیږي. په اوږده لاس نیول شوی موټی شاوخوا 10° دی.',
        dirs: ['شمال', 'شمال ختیځ', 'ختیځ', 'جنوب ختیځ', 'جنوب', 'جنوب لوېدیځ', 'لوېدیځ', 'شمال لوېدیځ'] });
    loc('fa', { use: '📍 استفاده از موقعیت من', locating: 'در حال یافتن موقعیت شما…', denied: 'موقعیت شما در دسترس نیست؛ جواب‌های عمومی نشان داده می‌شود.',
        best: 'بهترین زمان حدود {time}: {alt}° بالای افق، به سمت {dir}', notTonight: 'امشب از موقعیت شما دیده نمی‌شود',
        noNight: 'امشب آسمان اینجا تاریک نمی‌شود', forget: 'موقعیت مرا فراموش کن',
        note: 'برای موقعیت شما ({lat}°، {lon}°). موقعیت شما فقط روی همین دستگاه می‌ماند. مشت بسته با دست دراز حدود 10° است.',
        dirs: ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'] });
    loc('en', { use: '📍 Use my location', locating: 'Finding your location…', denied: 'Location not available, so the general answers are shown.',
        best: 'Best around {time}: {alt}° high, toward the {dir}', notTonight: 'Not visible from your location tonight',
        noNight: 'The sky does not get dark here tonight', forget: 'Forget my location',
        note: 'For your location ({lat}°, {lon}°). Your location stays on this device. A fist held at arm\'s length covers about 10°.',
        dirs: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'] });
    loc('ar', { use: '📍 استخدم موقعي', locating: 'جارٍ تحديد موقعك…', denied: 'الموقع غير متاح، لذا تُعرض الإجابات العامة.',
        best: 'أفضل وقت نحو {time}: على ارتفاع {alt}°، باتجاه {dir}', notTonight: 'غير مرئي من موقعك الليلة',
        noNight: 'السماء لا تُظلم هنا الليلة', forget: 'انسَ موقعي',
        note: 'لموقعك ({lat}°، {lon}°). يبقى موقعك على هذا الجهاز فقط. قبضة اليد الممدودة تغطي نحو 10°.',
        dirs: ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'] });
    loc('ur', { use: '📍 میرا مقام استعمال کریں', locating: 'آپ کا مقام تلاش کیا جا رہا ہے…', denied: 'مقام دستیاب نہیں، اس لیے عمومی جوابات دکھائے جا رہے ہیں۔',
        best: 'بہترین وقت تقریباً {time}: {alt}° بلندی پر، {dir} کی طرف', notTonight: 'آج رات آپ کے مقام سے نظر نہیں آتا',
        noNight: 'آج رات یہاں آسمان تاریک نہیں ہوتا', forget: 'میرا مقام بھول جائیں',
        note: 'آپ کے مقام کے لیے ({lat}°، {lon}°)۔ آپ کا مقام صرف اسی ڈیوائس پر رہتا ہے۔ بازو پھیلا کر بند مٹھی تقریباً 10° ہوتی ہے۔',
        dirs: ['شمال', 'شمال مشرق', 'مشرق', 'جنوب مشرق', 'جنوب', 'جنوب مغرب', 'مغرب', 'شمال مغرب'] });
    loc('tr', { use: '📍 Konumumu kullan', locating: 'Konumunuz bulunuyor…', denied: 'Konum alınamadı, genel cevaplar gösteriliyor.',
        best: 'En iyi saat yaklaşık {time}: {alt}° yükseklikte, {dir} yönünde', notTonight: 'Bu gece konumunuzdan görünmüyor',
        noNight: 'Bu gece burada gökyüzü kararmıyor', forget: 'Konumumu unut',
        note: 'Konumunuz için ({lat}°, {lon}°). Konumunuz yalnızca bu cihazda kalır. Kol mesafesinde tutulan bir yumruk yaklaşık 10°\'dir.',
        dirs: ['kuzey', 'kuzeydoğu', 'doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı'] });
    loc('fr', { use: '📍 Utiliser ma position', locating: 'Recherche de votre position…', denied: 'Position indisponible : les réponses générales sont affichées.',
        best: 'Meilleur moment vers {time} : {alt}° de hauteur, direction {dir}', notTonight: 'Invisible depuis votre position ce soir',
        noNight: 'Le ciel ne devient pas noir ici cette nuit', forget: 'Oublier ma position',
        note: 'Pour votre position ({lat}°, {lon}°). Votre position reste sur cet appareil. Un poing tendu à bout de bras couvre environ 10°.',
        dirs: ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'] });
    loc('es', { use: '📍 Usar mi ubicación', locating: 'Buscando tu ubicación…', denied: 'Ubicación no disponible; se muestran las respuestas generales.',
        best: 'Mejor hacia las {time}: {alt}° de altura, hacia el {dir}', notTonight: 'No visible desde tu ubicación esta noche',
        noNight: 'El cielo no se oscurece aquí esta noche', forget: 'Olvidar mi ubicación',
        note: 'Para tu ubicación ({lat}°, {lon}°). Tu ubicación se queda en este dispositivo. Un puño con el brazo extendido cubre unos 10°.',
        dirs: ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'] });
})();

// "Explore" button that holds the learning tools on phones
(function () {
    const E = { ps: 'وپلټئ', fa: 'کاوش کنید', en: 'Explore', ar: 'استكشف', ur: 'دریافت کریں', tr: 'Keşfet', fr: 'Explorer', es: 'Explorar' };
    Object.keys(E).forEach(code => window.SolarI18n.extend(code, { learn: { btnExplore: E[code] } }));
})();

// Feedback form (opens the visitor's email app with the message filled in)
(function () {
    const fb = (code, btn, f) => window.SolarI18n.extend(code, { learn: { fbBtn: btn, fb: f } });
    fb('ps', 'نظر راولېږئ', { title: 'خپل نظر موږ ته راولېږئ',
        intro: 'کومه تېروتنه مو ولیده، نوې مفکوره لرئ، یا غواړئ ښه ژباړه وړاندیز کړئ؟ ستاسو نظر ته سترګې په لار یو.',
        name: 'ستاسو نوم (اختیاري)', type: 'موضوع', types: ['مفکوره یا وړاندیز', 'یو شی کار نه کوي', 'د ژباړې سمون', 'نور'],
        message: 'ستاسو پیغام', placeholder: 'خپل پیغام دلته ولیکئ…', send: 'برېښنالیک ولېږئ',
        note: 'دا ستاسو د برېښنالیک اپلیکیشن پرانیزي او پیغام مو د لېږلو لپاره چمتو وي.',
        or: 'یا مستقیم دې پتې ته ولیکئ:', copy: 'کاپي', copied: 'کاپي شو!', empty: 'مهرباني وکړئ لومړی پیغام ولیکئ.' });
    fb('fa', 'ارسال نظر', { title: 'نظر خود را برای ما بفرستید',
        intro: 'اشتباهی دیدید، ایده‌ای دارید یا می‌خواهید ترجمه بهتری پیشنهاد کنید؟ خوشحال می‌شویم از شما بشنویم.',
        name: 'نام شما (اختیاری)', type: 'موضوع', types: ['ایده یا پیشنهاد', 'چیزی کار نمی‌کند', 'اصلاح ترجمه', 'دیگر'],
        message: 'پیام شما', placeholder: 'پیام خود را اینجا بنویسید…', send: 'ارسال ایمیل',
        note: 'این کار برنامه ایمیل شما را با پیام آماده ارسال باز می‌کند.',
        or: 'یا مستقیم به این آدرس بنویسید:', copy: 'کاپی', copied: 'کاپی شد!', empty: 'لطفاً اول پیام خود را بنویسید.' });
    fb('en', 'Send Feedback', { title: 'Send us your feedback',
        intro: 'Found a mistake, have an idea, or want to suggest a better translation? We would love to hear from you.',
        name: 'Your name (optional)', type: 'Topic', types: ['Idea or suggestion', 'Something is not working', 'Translation fix', 'Other'],
        message: 'Your message', placeholder: 'Write your message here…', send: 'Send email',
        note: 'This opens your email app with your message ready to send.',
        or: 'Or write directly to:', copy: 'Copy', copied: 'Copied!', empty: 'Please write a message first.' });
    fb('ar', 'أرسل ملاحظاتك', { title: 'أرسل لنا ملاحظاتك',
        intro: 'هل وجدت خطأً، أو لديك فكرة، أو تريد اقتراح ترجمة أفضل؟ يسعدنا أن نسمع منك.',
        name: 'اسمك (اختياري)', type: 'الموضوع', types: ['فكرة أو اقتراح', 'شيء لا يعمل', 'تصحيح ترجمة', 'أخرى'],
        message: 'رسالتك', placeholder: 'اكتب رسالتك هنا…', send: 'إرسال بريد إلكتروني',
        note: 'سيفتح هذا تطبيق البريد لديك ورسالتك جاهزة للإرسال.',
        or: 'أو راسلنا مباشرة على:', copy: 'نسخ', copied: 'تم النسخ!', empty: 'يرجى كتابة رسالة أولًا.' });
    fb('ur', 'رائے بھیجیں', { title: 'اپنی رائے ہمیں بھیجیں',
        intro: 'کوئی غلطی نظر آئی، کوئی خیال ہے، یا بہتر ترجمہ تجویز کرنا چاہتے ہیں؟ ہمیں آپ سے سن کر خوشی ہوگی۔',
        name: 'آپ کا نام (اختیاری)', type: 'موضوع', types: ['خیال یا تجویز', 'کچھ کام نہیں کر رہا', 'ترجمے کی درستی', 'دیگر'],
        message: 'آپ کا پیغام', placeholder: 'اپنا پیغام یہاں لکھیں…', send: 'ای میل بھیجیں',
        note: 'اس سے آپ کی ای میل ایپ کھل جائے گی اور آپ کا پیغام بھیجنے کے لیے تیار ہوگا۔',
        or: 'یا براہِ راست اس پتے پر لکھیں:', copy: 'کاپی', copied: 'کاپی ہو گیا!', empty: 'براہِ کرم پہلے پیغام لکھیں۔' });
    fb('tr', 'Geri bildirim gönder', { title: 'Bize geri bildirim gönderin',
        intro: 'Bir hata mı buldunuz, bir fikriniz mi var ya da daha iyi bir çeviri mi önermek istiyorsunuz? Sizden haber almaktan memnuniyet duyarız.',
        name: 'Adınız (isteğe bağlı)', type: 'Konu', types: ['Fikir veya öneri', 'Bir şey çalışmıyor', 'Çeviri düzeltmesi', 'Diğer'],
        message: 'Mesajınız', placeholder: 'Mesajınızı buraya yazın…', send: 'E-posta gönder',
        note: 'Bu, mesajınız gönderilmeye hazır şekilde e-posta uygulamanızı açar.',
        or: 'Ya da doğrudan şu adrese yazın:', copy: 'Kopyala', copied: 'Kopyalandı!', empty: 'Lütfen önce bir mesaj yazın.' });
    fb('fr', 'Envoyer un avis', { title: 'Envoyez-nous votre avis',
        intro: 'Vous avez trouvé une erreur, vous avez une idée ou vous voulez proposer une meilleure traduction ? Nous serions ravis de vous lire.',
        name: 'Votre nom (facultatif)', type: 'Sujet', types: ['Idée ou suggestion', 'Quelque chose ne fonctionne pas', 'Correction de traduction', 'Autre'],
        message: 'Votre message', placeholder: 'Écrivez votre message ici…', send: 'Envoyer l\'e-mail',
        note: 'Cela ouvre votre application de messagerie avec votre message prêt à être envoyé.',
        or: 'Ou écrivez directement à :', copy: 'Copier', copied: 'Copié !', empty: 'Veuillez d\'abord écrire un message.' });
    fb('es', 'Enviar comentarios', { title: 'Envíanos tus comentarios',
        intro: '¿Encontraste un error, tienes una idea o quieres sugerir una mejor traducción? Nos encantará saber de ti.',
        name: 'Tu nombre (opcional)', type: 'Tema', types: ['Idea o sugerencia', 'Algo no funciona', 'Corrección de traducción', 'Otro'],
        message: 'Tu mensaje', placeholder: 'Escribe tu mensaje aquí…', send: 'Enviar correo',
        note: 'Esto abre tu aplicación de correo con tu mensaje listo para enviar.',
        or: 'O escribe directamente a:', copy: 'Copiar', copied: '¡Copiado!', empty: 'Por favor, escribe un mensaje primero.' });
})();
