const THEME_STORAGE_KEY = 'racquet_theme';
const FONT_SCALE_STORAGE_KEY = 'racquet_font_scale';
const LANG_STORAGE_KEY = 'racquet_lang';

const I18N_DICT = {
  uk: {
    // Навігація та спільні елементи
    nav_home: 'Головна',
    nav_about: 'Про клуб',
    nav_services: 'Послуги',
    nav_kids: 'Дитячий теніс',
    nav_news: 'Новини',
    nav_prices: 'Ціни',
    nav_contacts: 'Контакти',
    theme_btn_text: 'Змінити тему',
    footer_copyright: '© 2026 Київський тенісний клуб "Racquet". Всі права захищені.',
    btn_details: 'Детальніше',
    btn_great: 'Супер!',
    btn_send: 'Надіслати',
    btn_next: 'Далі',
    btn_back: 'Назад',
    btn_confirm: 'Підтвердити',
    btn_cancel: 'Скасувати',
    btn_show_more: 'Показати більше',
    btn_hide: 'Приховати',
    btn_show_all: 'Показати всі',
    btn_collapse: 'Згорнути',

    // Динамічні JS-елементи
    club_schedule: 'Графік роботи клубу «Racquet»: щодня з 08:00 до 21:00 (без вихідних).',
    footer_date_prefix: 'Поточна дата',
    theme_to_dark: 'Увімкнути темну тему',
    theme_to_light: 'Увімкнути світлу тему',
    font_size_label: 'Розмір шрифту',

    // Помилки валідації та повідомлення про успіх
    err_fullname: 'ПІБ має містити щонайменше 3 символи',
    err_email: 'Введіть коректну пошту (має містити @ та домен)',
    err_phone: 'Введіть коректний номер телефону',
    err_date: 'Оберіть дату бронювання',
    err_select: 'Оберіть значення зі списку',
    err_wishes: 'Додаткові побажання мають містити мінімум 10 символів',
    err_login: 'Невірний логін або пароль',
    success_booking: 'Дякую! Ми вам перезвонимо для підтвердження броні!',
    success_sub: 'Дякую! Ми вам передзвонимо щодо деталей абонементу!',
    success_kids: 'Дякую! Ми вам перезвонимо для підтвердження заявки і обговорення деталей!',

    // Довідники та адмін-панель
    court_clay: 'Ґрунт',
    court_grass: 'Трава',
    court_hard: 'Хард',
    sub_standard: 'Стандарт (8 занять)',
    sub_unlimited: 'Безліміт',
    sub_kids: 'Дитячий абонемент',
    call_anytime: 'Будь-коли',
    call_evening: 'Ввечері',
    call_morning: 'Уранці',
    yes: 'Так',
    no: 'Ні',
    status_pending: 'Очікує',
    status_confirmed: 'Підтверджено',
    status_cancelled: 'Скасовано',
    slot_booked_suffix: ' (зайнято)',

    // Форми (лейбли та плейсхолдери)
    lbl_fullname: 'ПІБ',
    ph_fullname: "Ваше прізвище та ім'я",
    lbl_phone: 'Номер телефону',
    lbl_email: 'Пошта',
    lbl_court_type: 'Оберіть тип корту:',
    opt_court_default: 'Оберіть тип корту',
    lbl_need_trainer: 'Потрібен тренер?',
    hint_trainer: '*Під час уточнення броні питання буде обговорено детальніше',
    modal_rent_step2: 'Оренда корту — Крок 2',
    lbl_select_day: 'Оберіть день:',
    lbl_select_time: 'Оберіть час:',
    opt_time_default: 'Оберіть час',
    lbl_total_pay: 'Разом до сплати:',
    lbl_total_amount: '500 гривень',
    hint_pay_after: '*оплата після тренування',
    sub_modal_subtitle: 'Залиште заявку, і ми передзвонимо для вибору картки членства',
    lbl_select_sub: 'Оберіть абонемент',
    opt_sub_default: 'Оберіть картку членства',
    lbl_call_time: 'Коли зручно вам подзвонити?',
    btn_submit_request: 'Оформити заявку',
    cafe_modal_title: 'Затишне кафе Racquet Club',
    cafe_modal_desc: 'На території нашого клубу працює комфортне кафе, де ви можете відпочити після інтенсивного тренування, скуштувати корисні спортивні напої, свіжу каву або перекусити.',

    // index.html
    idx_page_title: 'Київський тенісний клуб "Racquet"',
    idx_hero_title: 'Київський тенісний клуб \n "Racquet"',
    idx_card_rent: 'Оренда корту',
    idx_card_camps: 'Збори команд',
    idx_court_1: '7 літніх ґрунтових кортів',
    idx_court_2: 'Зал з покриттям "Штучна трава"',
    idx_court_3: 'Зал з покриттям "Хард"',
    idx_about_title: 'Спортивний клуб',
    idx_about_desc: 'Ми не просто навчаємо грі, а формуємо любов і повагу до тенісу, роблячи тренування цікавими й результативними. У нашому клубі працюють досвідчені професійні тенісисти та майстри спорту, готові навчити навіть тих, хто вперше бере ракетку в руки.',
    idx_adv_title: 'Наші переваги:',
    idx_adv_1: 'Різноманітність покриттів: 3 типи кортів (ґрунтові, закриті та штучна трава).',
    idx_adv_2: 'Всесезонність: наявність критих кортів для комфортної гри у будь-яку пору року.',
    idx_adv_3: 'Зручне онлайн-бронювання: швидкий вибір корта та часу на сайті.',
    idx_adv_4: 'Професійні тренери: індивідуальні та групові програми.',
    idx_adv_5: 'Гнучка система тарифів: разові відвідування та вигідні абонементи.',
    idx_adv_6: 'Розвинена інфраструктура: прокат якісного інвентарю, роздягальні та зони відпочинку.',
    idx_trainers_title: 'Тренерський склад',
    tr_1_name: 'Вікторія Онашко',
    tr_1_desc: 'Старший тренер. Досвід тренерства — 6 років.',
    tr_2_name: 'Петро Коваль',
    tr_2_desc: 'Старший тренер.',
    tr_3_name: 'Віктор Васюк',
    tr_3_desc: 'Молодший тренер. Досвід тренерства — 1 рік.',
    tr_4_name: 'Андрій Малахов',
    tr_4_desc: 'Старший тренер. Досвід тренерства — 7 років.',
    tr_5_name: 'Ірина Коваленко',
    tr_5_desc: 'Організатор турнірів',
    tr_6_name: 'Аліна Вербова',
    tr_6_desc: 'Тренер для дитячої групи. Досвід у тренерстві дитячих груп.',
    idx_pricing_title: 'Ціни і абонементи',
    acc_prices_title: 'Ціни на послуги',
    acc_price_clay: 'Оренда ґрунтового корту — 500 грн/год',
    acc_price_hard: 'Оренда корту з покриттям "Хард" — 600 грн/год',
    acc_price_grass: "Оренда трав'яного корту — 700 грн/год",
    btn_rent_courts: 'Оренда кортів',
    acc_subs_title: 'Абонементи',
    acc_sub_std: 'Абонемент "Стандарт" (8 занять) — 3600 грн',
    acc_sub_unlim: 'Абонемент "Безліміт" на місяць — 7000 грн',
    btn_apply_sub: 'Оформлення абонементу',
    acc_disc_title: 'Знижки',
    acc_disc_1: 'Студентам та школярам — 15% у ранкові години (до 12:00).',
    acc_disc_2: 'Знижка 10% при оренді від 3-х годин поспіль.',
    acc_cont_phone: 'Рецепція: +38 (067) 000-00-00',
    acc_cont_addr: 'Адреса: м. Київ, вул. Спортивна, 10',
    srv_cafe: 'Зручне кафе',
    srv_trainer: 'Послуги тренера',

    // about.html
    abt_page_title: 'Про клуб — Тенісний клуб Racquet',
    abt_gallery_title: 'Фото кортів',
    abt_badge_summer: 'Літній корт',
    abt_badge_grass: 'Штучна трава',
    abt_badge_hard: 'Хард корт',
    abt_more_title: 'Детальніше про клуб',
    abt_card_heading: 'Київський тенісний клуб “Racquet”',
    abt_p1: 'Київський тенісний клуб — це сучасний спортивно-оздоровчий комплекс, створений для всіх шанувальників активного способу життя, якісного сервісу та великого тенісу. Наша мета — забезпечити ідеальні умови для тренувань як досвідченим спортсменам, так і початківцям будь-якого віку. Серцем клубу є професійні майданчики трьох типів: ґрунтові корти, покриття зі штучної трави та закриті хард-корти. Завдяки наявності критих приміщень із системами опалення та клімат-контролю, гра триває цілий рік за будь-якої погоди, а сучасне освітлення гарантує відмінну видимість у будь-який час доби.',
    abt_p2: 'У клубі працює досвідчена команда сертифікованих тренерів, яка пропонує індивідуальні та групові програми, а також дитячу тенісну секцію. Для максимального комфорту відвідувачів передбачено зручні роздягальні, затишну зону відпочинку, прокат якісного інвентарю та сервіс із обслуговування ракеток. Окрім тренувального процесу, ми регулярно організовуємо любительські турніри та формуємо дружню клубну спільноту. На нашому сайті ви можете миттєво ознайомитися з розкладом, обрати тренера та забронювати корт онлайн у кілька кліків.',
    abt_stat_1: 'Літніх ґрунтових кортів',
    abt_stat_2: 'Зимові корти з покриттям "штучна трава"',
    abt_stat_3: 'Зимні корти з покриттям "hard"',
    abt_rules_title: 'Правила',
    rule_tab_1: '1. Загальні положення',
    rule_tab_2: '2. Основні визначення',
    rule_tab_3: '3. Членство та бронювання',
    rule_tab_4: '4. Оплата послуг',
    rule_tab_5: '5. Правила поведінки',
    rule_tab_6: '6. Інші положення',
    rule_1_1: '<span class="rule-num">1.1.</span> Ці Правила регулюють порядок відвідування та користування послугами Київського тенісного клубу «Racquet» (далі, Клуб), що розташований за адресою: м. Київ, вул. Спортивна, 10.',
    rule_1_2: "<span class=\"rule-num\">1.2.</span> Правила обов'язкові для всіх відвідувачів Клубу: клієнтів, власників абонементів, глядачів, учасників турнірів і зборів команд.",
    rule_1_3: '<span class="rule-num">1.3.</span> Здійснюючи бронювання, купуючи абонемент або перебуваючи на території Клубу, відвідувач підтверджує, що ознайомився з Правилами та погоджується їх дотримуватися.',
    rule_1_4: '<span class="rule-num">1.4.</span> Клуб пропонує такі послуги: оренда кортів (ґрунтові, «Хард», «Штучна трава»), послуги тренера, дитячий теніс, прокат інвентарю, кафе.',
    rule_1_5: '<span class="rule-num">1.5.</span> Актуальна інформація про послуги, ціни та акції розміщена на офіційному сайті Клубу. Адміністрація має право змінювати Правила та ціни, оприлюднюючи зміни на сайті.',
    rule_2_1: '<strong>Клуб:</strong> Київський тенісний клуб «Racquet».',
    rule_2_2: '<strong>Адміністрація:</strong> працівники рецепції та керівництво Клубу, уповноважені контролювати дотримання Правил.',
    rule_2_3: '<strong>Відвідувач (клієнт):</strong> особа, яка перебуває на території Клубу або користується його послугами.',
    rule_2_4: '<strong>Корт:</strong> тенісний майданчик із ґрунтовим покриттям, покриттям «Хард» або «Штучна трава».',
    rule_2_5: '<strong>Оренда корту:</strong> послуга з надання корту на погодинній основі (1 година).',
    rule_2_6: '<strong>Бронювання:</strong> попереднє резервування корту на обраний день і час через сайт чи телефон рецепції.',
    rule_2_7: '<strong>Абонемент:</strong> пакет занять за фіксованою вартістю. Види: «Стандарт» (8 занять), «Безліміт» (на місяць), дитячий абонемент.',
    rule_2_8: '<strong>Тренер:</strong> працівник Клубу, який проводить індивідуальні чи групові тренування.',
    rule_2_9: "<strong>Інвентар:</strong> ракетки, м'ячі та інше спорядження, що надається Клубом у прокат.",
    rule_3_1_h: '<span class="rule-num">3.1.</span> Членам клубу пропонується:',
    rule_3_1_1: 'Разове відвідування.',
    rule_3_1_2: 'Абонементи з фіксованим часом.',
    rule_3_1_3: 'Абонементи на 30 і 50 годин.',
    rule_3_1_4: 'Індивідуальні заняття з тренером.',
    rule_3_1_5: '«Клуб любителів теніса».',
    rule_3_1_6: 'Дитячі групи різної вікової категорії і рівня підготовки.',
    rule_3_1_7: 'Дорослі групи.',
    rule_3_2_h: '<span class="rule-num">3.2.</span> Мінімальний час:',
    rule_3_2_1: 'Разове відвідування — 60 хвилин.',
    rule_3_2_2: 'Разове відвідування на літніх кортах — 55 хвилин.',
    rule_3_2_3: 'Абонементу — 30 годин.',
    rule_3_2_4: 'Індивідуальне заняття з тренером — 1 годину.',
    rule_3_2_5: 'Заняття з тренером в групах (дорослі/дитячі) — згідно з діючим розкладом.',
    rule_3_3_h: '<span class="rule-num">3.3.</span> Ігрова година згідно заявки (броні)',
    rule_3_3_p: 'Клуб надає ігровий час на підставі заявок (бронювання) Членів клубу з урахуванням розкладу роботи корту, проведення змагань, клубних заходів, проведення ремонтно-профілактичних робіт. Бронювання ігрового часу здійснюється через адміністратора Клубу. Бронювання може здійснюватися безпосередньо в Комплексі або за телефоном.',
    rule_3_4: '<span class="rule-num">3.4.</span> Клуб не несе відповідальності за збереження розкладу ігрового часу за Членом клубу після закінчення терміну дії абонемента, а також у разі порушення терміну оплати послуг.',
    rule_3_5: '<span class="rule-num">3.5.</span> Абонемент мають право купувати тільки Члени Клубу. Купівля абонементів тренерами заборонена.',
    rule_3_6: '<span class="rule-num">3.6.</span> Скасування ігрового часу може здійснюватися не пізніше ніж за 24 години до початку заняття та відпрацьовуватися протягом сезону на рівноцінному часі або, за бажанням, на дорожчому, з доплатою. Не скасоване вчасно заняття вважається таким, що відбулося, і оплачується за поточним тарифом.',
    rule_3_7: "<span class=\"rule-num\">3.7.</span> При проведенні змагань, Клубних заходів, технічних несправностях, що не дозволяють експлуатацію кортів, Клуб має право вносити зміни до розкладу. При цьому Клуб зобов'язується заздалегідь повідомити Члена клубу за телефоном про зміни в розкладі, а також надати можливість рівнозначно компенсувати пропущений ігровий час у зручний для Члена клубу час з урахуванням зайнятості кортів.",
    rule_3_8_h: '<span class="rule-num">3.8.</span> Компенсація (взаємно узгоджений рівноцінний ігровий час) для занять у Клубі надається також у випадках:',
    rule_3_8_1: 'коли Член клубу заздалегідь (не менше ніж за добу) повідомив адміністратора Клубу про неможливість відвідування заняття.',
    rule_3_8_2: 'несприятливих погодних умов для гри на відкритих кортах і неможливості надання закритого майданчика.',
    rule_4_1_h: '<span class="rule-num">4.1.</span> Вартість послуг визначається чинним прейскурантом, розміщеним на сайті:',
    rule_4_1_1: 'оренда ґрунтового корту: 500 грн/год;',
    rule_4_1_2: 'оренда корту «Хард»: 600 грн/год;',
    rule_4_1_3: 'оренда корту «Штучна трава»: 700 грн/год;',
    rule_4_1_4: 'абонемент «Стандарт» (8 занять): 3600 грн;',
    rule_4_1_5: 'абонемент «Безліміт» (на місяць): 7000 грн.',
    rule_4_2: '<span class="rule-num">4.2.</span> Оплата оренди корту здійснюється після тренування, якщо інше не передбачено умовами бронювання.',
    rule_4_3_h: '<span class="rule-num">4.3.</span> Знижки:',
    rule_4_3_1: 'студентам і школярам 15% у ранкові години (до 12:00);',
    rule_4_3_2: '10% при оренді корту від 3 годин поспіль.',
    rule_4_3_p: "Знижки за пунктом 4.3 не сумуються, якщо інше не визначено Адміністрацією. Для отримання знижки студентам і школярам потрібно пред'явити відповідний документ.",
    rule_4_4: "<span class=\"rule-num\">4.4.</span> Після подання заявки на абонемент адміністратор зв'язується з клієнтом за вказаним номером телефону для уточнення деталей і оформлення картки членства.",
    rule_4_5: '<span class="rule-num">4.5.</span> Вартість послуг тренера не входить у вартість оренди корту. Її уточнює адміністратор під час підтвердження бронювання.',
    rule_4_6: '<span class="rule-num">4.6.</span> Абонемент є іменним і не може бути переданий третім особам. Невикористані заняття за закінченням строку дії абонемента не переносяться й не відшкодовуються.',
    rule_4_7: '<span class="rule-num">4.7.</span> Оплата приймається в готівковій та безготівковій формі на рецепції Клубу.',
    rule_5_1: "<span class=\"rule-num\">5.1.</span> Відвідувачі зобов'язані поводитися ввічливо, поважати інших гравців, тренерів і персонал Клубу.",
    rule_5_2: '<span class="rule-num">5.2.</span> Грати на кортах дозволяється лише в спортивному одязі та спеціальному тенісному взутті, що відповідає типу покриття. Взуття з темною підошвою, що залишає сліди, на кортах із покриттям «Хард» і «Штучна трава» заборонене.',
    rule_5_3: '<span class="rule-num">5.3.</span> Користуватися кортом можна тільки в заброньований час. Приходити слід заздалегідь, щоб гра розпочалася вчасно. Час запізнення не компенсується продовженням гри.',
    rule_5_4: "<span class=\"rule-num\">5.4.</span> Після завершення гри відвідувач зобов'язаний залишити корт у належному стані: зібрати м'ячі та особисті речі.",
    rule_5_5_h: '<span class="rule-num">5.5.</span> Забороняється:',
    rule_5_5_1: 'заходити на корт без дозволу Адміністрації та поза часом бронювання;',
    rule_5_5_2: 'перебувати на корті з їжею, склянкою чи пляшками (окрім води в пластиковій пляшці);',
    rule_5_5_3: 'палити, вживати алкогольні напої та наркотичні речовини на території Клубу;',
    rule_5_5_4: 'вживати нецензурну лексику, поводитися агресивно, навмисно ламати чи кидати інвентар;',
    rule_5_5_5: 'проводити фото- та відеозйомку з комерційною метою без погодження з Адміністрацією;',
    rule_5_5_6: 'заходити з тваринами (окрім випадків, дозволених Адміністрацією).',
    rule_5_6: '<span class="rule-num">5.6.</span> Діти до 14 років допускаються на корти лише під наглядом тренера або одного з батьків. Відповідальність за безпеку дитини несуть батьки (законні представники).',
    rule_5_7: '<span class="rule-num">5.7.</span> Під час тренувань і ігор слід дотримуватися вказівок тренерів та адміністраторів, а також правил техніки безпеки.',
    rule_5_8: '<span class="rule-num">5.8.</span> За навмисне пошкодження майна, покриття чи інвентарю Клубу відвідувач відшкодовує завдану шкоду в повному обсязі.',
    rule_5_9: '<span class="rule-num">5.9.</span> Користуватися роздягальнями та зонами відпочинку слід охайно, дбаючи про чистоту. Не залишайте цінні речі без нагляду.',
    rule_6_1: '<span class="rule-num">6.1.</span> Клуб не несе відповідальності за втрату чи пошкодження особистих речей відвідувачів, залишених без нагляду.',
    rule_6_2: "<span class=\"rule-num\">6.2.</span> Кожен відвідувач самостійно відповідає за стан власного здоров'я. Перед початком занять рекомендується переконатися у відсутності медичних протипоказань.",
    rule_6_3: '<span class="rule-num">6.3.</span> Адміністрація має право скасувати або перенести бронювання, якщо корт неможливо використовувати через погодні умови (для ґрунтових кортів), технічні причини чи форс-мажорні обставини. У такому разі клієнту пропонується інший час або повертаються кошти.',
    rule_6_4: '<span class="rule-num">6.4.</span> Адміністрація має право відмовити у відвідуванні або припинити надання послуг особі, яка порушує Правила, без відшкодування вартості послуги.',
    rule_6_5: "<span class=\"rule-num\">6.5.</span> Персональні дані, які клієнт залишає під час бронювання чи оформлення абонемента (ПІБ, телефон, e-mail), використовуються лише для зв'язку та надання послуг і не передаються третім особам.",
    rule_6_6: '<span class="rule-num">6.6.</span> Скарги й пропозиції приймаються на рецепції за телефоном +38 (067) 000-00-00.',
    rule_6_7: '<span class="rule-num">6.7.</span> Питання, не врегульовані цими Правилами, вирішуються Адміністрацією відповідно до чинного законодавства України.',

    // kids_tennis.html
    kids_page_title: 'Дитячий теніс — Тенісний клуб Racquet',
    kids_hidden_title: 'Про програму дитячого тенісу',
    kids_p1: 'Великий теніс для дітей у Києві — це не просто спорт, а всебічний розвиток дитини з раннього віку. У <strong>Racquet</strong> ми проводимо професійні заняття з дитячого тенісу для дітей від 3 до 16 років, формуючи любов до спорту, дисципліну та впевненість у собі.',
    kids_p2: 'Наші програми «теніс для дітей Київ» розроблені з урахуванням віку, фізичної підготовки та рівня навичок дитини. Заняття проходять у безпечній та доброзичливій атмосфері під керівництвом досвідчених тренерів — Майстрів спорту та професійних спортсменів.',
    kids_benefits_title: 'Що отримує дитина,\nзаймаючись великим тенісом',
    kids_benefits_intro: 'У наших дитячих групах з тенісу діти зможуть:',
    kids_ben_1: 'освоїти базові та просунуті техніки ударів',
    kids_ben_2: 'розвинути швидкість реакції та координацію',
    kids_ben_3: 'вивчити тактику та стратегію гри',
    kids_ben_4: 'поліпшити фізичну форму та витривалість',
    kids_ben_5: 'підготуватися та брати участь у турнірах',
    kids_benefits_outro: "Дитячий теніс — це інвестиція у здоров'я, характер та майбутнє дитини.",
    kids_adv_title: 'Наші переваги',
    kids_adv_intro: 'Чому вибирають "Racquet" у Києві',
    kids_adv_1_t: 'Професійні тренери',
    kids_adv_1_d: 'Заняття проводять Майстри спорту та діючі спортсмени з досвідом роботи з дітьми.',
    kids_adv_2_t: 'Зручне розташування у Києві',
    kids_adv_2_d: 'Сучасні корти та комфортні умови для батьків та дітей.',
    kids_adv_3_t: 'Безпека та турбота',
    kids_adv_3_d: "Контроль навантаження, увага до здоров'я та психологічного комфорту дитини.",
    kids_adv_4_t: 'Реальні результати',
    kids_adv_4_d: 'Системне зростання, участь у змаганнях та помітний прогрес вже з перших місяців.',
    kids_faq_title: 'Поширені питання',
    kids_faq_1_q: 'З якого віку можна займатися тенісом?',
    kids_faq_1_a: 'Ми приймаємо дітей з 3 років до груп початкової підготовки.',
    kids_faq_2_q: 'Чи потрібний досвід занять тенісом?',
    kids_faq_2_a: 'Ні, у нас є групи для початківців та дітей без підготовки.',
    kids_faq_3_q: 'Скільки разів на тиждень проходять тренування?',
    kids_faq_3_a: 'Зазвичай 2–3 рази на тиждень, залежно від віку та рівня.',
    kids_faq_4_q: 'Чи можна записатися на пробне заняття?',
    kids_faq_4_a: 'Так, ви можете записатися на пробне тренування з тенісу для дітей у Києві.',
    kids_btn_enroll: 'Записатись',
    kids_modal_title: 'Заняття у дитячій групі',
    kids_modal_subtitle: 'Заповніть анкету і ми вам передзвонимо протягом дня',
    lbl_wishes: 'Додаткові побажання',
    ph_wishes: 'Вік дитини, зручні дні тощо',

    // news.html
    news_page_title: 'Новини — Тенісний клуб Racquet',
    news_hidden_title: 'Стрічка новин',
    news_1_date: '22 липня 2025 року',
    news_1_title: 'Любительський турнір з тенісу',
    news_1_p1: 'Запрошуємо гравців будь-якого рівня взяти участь у любительському турнірі з тенісу. На переможців чекають кубки, цінні призи та клубні абонементи.',
    news_1_p2: "Турнір відбудеться на відкритих ґрунтових кортах клубу. Реєстрація відкрита до 20 липня. Забезпечуємо учасників м'ячами та питною водою.",
    news_2_date: '4 квітня 2025 року',
    news_2_title: 'Оновлення хард-покриття',
    news_2_p1: 'Ми завершили планові роботи з оновлення хард-покриття на 2-му та 3-му кортах. Тепер гра стала ще комфортнішою та безпечнішою.',
    news_2_p2: "Було нанесено нове багатошарове акрилове покриття, що забезпечує ідеальний відскок м'яча та знижує навантаження на суглоби гравців.",
    news_3_date: '15 жовтня 2025 року',
    news_3_title: 'Набір у дитячі секції',
    news_3_p1: 'Відкрито набір у дитячі секції для вікових груп 5–8 та 9–12 років. Перше пробне тренування — безкоштовне!',
    news_3_p2: 'Заняття проходять за спеціальною програмою розвитку дитячого тенісу. Малі групи до 6 дітей дозволяють приділити увагу кожній дитині.',
    news_4_date: '12 серпня 2025 року',
    news_4_title: 'Майстер-клас від старшого тренера',
    news_4_p1: 'Наших гостей чекає 2-годинний інтенсив від старшого тренера клубу. Розберемо ключові комбінації, подачу та позиціонування на корті.',
    news_4_p2: 'Інтенсив підходить для гравців із середнім рівнем підготовки. Кількість місць обмежена (до 8 осіб).',
    news_5_date: '22 червня 2025 року',
    news_5_title: 'Тестування топових ракеток',
    news_5_p1: 'Завітайте до нашого магазину інвентарю та випробуйте топові моделі ракеток від Head та Wilson під час тренування абсолютно безкоштовно.',
    news_5_p2: 'Наші консультанти допоможуть підібрати вагу, баланс та струни під ваш стиль гри.',
    news_6_date: '18 грудня 2025 року',
    news_6_title: 'Нічний турнір з тенісу',
    news_6_p1: 'Особливий формат для любителів нічного спорту! Запрошуємо на товариський турнір із гарною музикою, освіжаючими напоями та грою до самого світанку.',
    news_6_p2: 'Старт турніру о 22:00. На вас чекає атмосферний вечір, професійний діджей та подарунки для кожного учасника.',
  },

  en: {
    // Navigation & Common
    nav_home: 'Home',
    nav_about: 'About Club',
    nav_services: 'Services',
    nav_kids: 'Kids Tennis',
    nav_news: 'News',
    nav_prices: 'Prices',
    nav_contacts: 'Contacts',
    theme_btn_text: 'Switch Theme',
    footer_copyright: '© 2026 Kyiv Tennis Club "Racquet". All rights reserved.',
    btn_details: 'Read more',
    btn_great: 'Great!',
    btn_send: 'Submit',
    btn_next: 'Next',
    btn_back: 'Back',
    btn_confirm: 'Confirm',
    btn_cancel: 'Cancel',
    btn_show_more: 'Show more',
    btn_hide: 'Hide',
    btn_show_all: 'Show all',
    btn_collapse: 'Collapse',

    // Dynamic JS Elements
    club_schedule: 'Racquet Club opening hours: daily from 08:00 to 21:00 (no days off).',
    footer_date_prefix: 'Current date',
    theme_to_dark: 'Enable dark theme',
    theme_to_light: 'Enable light theme',
    font_size_label: 'Font size',

    // Validation & Success Messages
    err_fullname: 'Full name must contain at least 3 characters',
    err_email: 'Enter a valid email address (must include @ and domain)',
    err_phone: 'Enter a valid phone number',
    err_date: 'Please select a booking date',
    err_select: 'Please select an option from the list',
    err_wishes: 'Additional wishes must be at least 10 characters long',
    err_login: 'Invalid username or password',
    success_booking: 'Thank you! We will call you back to confirm your booking!',
    success_sub: 'Thank you! We will call you back regarding membership details!',
    success_kids: 'Thank you! We will call you back to confirm your request and discuss details!',

    // Dictionaries & Admin Panel
    court_clay: 'Clay',
    court_grass: 'Grass',
    court_hard: 'Hard',
    sub_standard: 'Standard (8 sessions)',
    sub_unlimited: 'Unlimited',
    sub_kids: 'Kids Membership',
    call_anytime: 'Anytime',
    call_evening: 'In the evening',
    call_morning: 'In the morning',
    yes: 'Yes',
    no: 'No',
    status_pending: 'Pending',
    status_confirmed: 'Confirmed',
    status_cancelled: 'Cancelled',
    slot_booked_suffix: ' (booked)',

    // Forms (labels & placeholders)
    lbl_fullname: 'Full Name',
    ph_fullname: 'Your first and last name',
    lbl_phone: 'Phone Number',
    lbl_email: 'Email',
    lbl_court_type: 'Select court type:',
    opt_court_default: 'Select court type',
    lbl_need_trainer: 'Need a coach?',
    hint_trainer: '*Details will be discussed when confirming your booking',
    modal_rent_step2: 'Court Rental — Step 2',
    lbl_select_day: 'Select a day:',
    lbl_select_time: 'Select time:',
    opt_time_default: 'Select time',
    lbl_total_pay: 'Total to pay:',
    lbl_total_amount: '500 UAH',
    hint_pay_after: '*payment after the session',
    sub_modal_subtitle: 'Leave a request, and we will call you back to choose a membership card',
    lbl_select_sub: 'Choose membership',
    opt_sub_default: 'Select a membership card',
    lbl_call_time: 'When is it convenient to call you?',
    btn_submit_request: 'Submit Request',
    cafe_modal_title: 'Cozy Cafe at Racquet Club',
    cafe_modal_desc: 'Our club features a comfortable cafe where you can relax after an intense training session, enjoy healthy sports drinks, fresh coffee, or a light snack.',

    // index.html
    idx_page_title: 'Kyiv Tennis Club "Racquet"',
    idx_hero_title: 'Kyiv Tennis Club \n "Racquet"',
    idx_card_rent: 'Court Rental',
    idx_card_camps: 'Team Camps',
    idx_court_1: '7 Outdoor Clay Courts',
    idx_court_2: 'Indoor Artificial Grass Hall',
    idx_court_3: 'Indoor Hard Court Hall',
    idx_about_title: 'Sports Club',
    idx_about_desc: 'We do not just teach the game — we foster love and respect for tennis, making every training session engaging and effective. Our club employs experienced professional tennis players and Masters of Sports ready to coach even complete beginners.',
    idx_adv_title: 'Our Advantages:',
    idx_adv_1: 'Variety of surfaces: 3 court types (clay, indoor hard, and artificial grass).',
    idx_adv_2: 'All-season play: indoor courts for comfortable games in any weather.',
    idx_adv_3: 'Convenient online booking: quick selection of court and time on the website.',
    idx_adv_4: 'Professional coaches: individual and group training programs.',
    idx_adv_5: 'Flexible pricing: single visits and cost-effective memberships.',
    idx_adv_6: 'Developed infrastructure: quality equipment rental, locker rooms, and lounge areas.',
    idx_trainers_title: 'Coaching Staff',
    tr_1_name: 'Viktoriia Onashko',
    tr_1_desc: 'Senior Coach. Coaching experience — 6 years.',
    tr_2_name: 'Petro Koval',
    tr_2_desc: 'Senior Coach.',
    tr_3_name: 'Viktor Vasiuk',
    tr_3_desc: 'Junior Coach. Coaching experience — 1 year.',
    tr_4_name: 'Andrii Malakhov',
    tr_4_desc: 'Senior Coach. Coaching experience — 7 years.',
    tr_5_name: 'Iryna Kovalenko',
    tr_5_desc: 'Tournament Organizer',
    tr_6_name: 'Alina Verbova',
    tr_6_desc: 'Kids Group Coach. Experienced in coaching children groups.',
    idx_pricing_title: 'Prices & Memberships',
    acc_prices_title: 'Service Prices',
    acc_price_clay: 'Clay court rental — 500 UAH/hr',
    acc_price_hard: 'Hard court rental — 600 UAH/hr',
    acc_price_grass: 'Artificial grass court rental — 700 UAH/hr',
    btn_rent_courts: 'Rent Courts',
    acc_subs_title: 'Memberships',
    acc_sub_std: '"Standard" Membership (8 sessions) — 3600 UAH',
    acc_sub_unlim: '"Unlimited" Monthly Membership — 7000 UAH',
    btn_apply_sub: 'Apply for Membership',
    acc_disc_title: 'Discounts',
    acc_disc_1: 'Students and schoolchildren — 15% off in morning hours (before 12:00).',
    acc_disc_2: '10% discount when booking 3 or more consecutive hours.',
    acc_cont_phone: 'Reception: +38 (067) 000-00-00',
    acc_cont_addr: 'Address: 10 Sportyvna St, Kyiv',
    srv_cafe: 'Cozy Cafe',
    srv_trainer: 'Coaching Services',

    // about.html
    abt_page_title: 'About Club — Racquet Tennis Club',
    abt_gallery_title: 'Court Photos',
    abt_badge_summer: 'Summer Court',
    abt_badge_grass: 'Artificial Grass',
    abt_badge_hard: 'Hard Court',
    abt_more_title: 'More About the Club',
    abt_card_heading: 'Kyiv Tennis Club “Racquet”',
    abt_p1: 'Kyiv Tennis Club is a modern sports and wellness complex created for everyone who values an active lifestyle, quality service, and tennis. Our goal is to provide ideal training conditions for both experienced athletes and beginners of any age. At the heart of the club are professional courts of three types: clay courts, artificial grass surfaces, and indoor hard courts. Thanks to heated indoor facilities with climate control, play continues year-round in any weather, while modern lighting guarantees great visibility at any time of day.',
    abt_p2: 'Our club features an experienced team of certified coaches offering individual and group programs, as well as a kids tennis academy. For maximum visitor comfort, we provide modern locker rooms, a cozy lounge area, quality equipment rental, and racket stringing services. Beyond training, we regularly host amateur tournaments and build a friendly club community. On our website, you can easily check the schedule, choose a coach, and book a court online in just a few clicks.',
    abt_stat_1: 'Outdoor clay courts',
    abt_stat_2: 'Indoor artificial grass courts',
    abt_stat_3: 'Indoor hard courts',
    abt_rules_title: 'Club Rules',
    rule_tab_1: '1. General Provisions',
    rule_tab_2: '2. Key Definitions',
    rule_tab_3: '3. Membership & Booking',
    rule_tab_4: '4. Payment for Services',
    rule_tab_5: '5. Code of Conduct',
    rule_tab_6: '6. Other Provisions',
    rule_1_1: '<span class="rule-num">1.1.</span> These Rules govern the procedure for visiting and using the services of Kyiv Tennis Club "Racquet" (hereinafter, the Club), located at: 10 Sportyvna St, Kyiv.',
    rule_1_2: '<span class="rule-num">1.2.</span> The Rules are mandatory for all Club visitors: clients, membership holders, spectators, tournament participants, and team camps.',
    rule_1_3: '<span class="rule-num">1.3.</span> By making a booking, purchasing a membership, or entering the Club premises, the visitor confirms that they have read and agreed to comply with these Rules.',
    rule_1_4: '<span class="rule-num">1.4.</span> The Club offers the following services: court rental (clay, Hard, Artificial Grass), coaching services, kids tennis, equipment rental, and cafe.',
    rule_1_5: '<span class="rule-num">1.5.</span> Up-to-date information on services, prices, and promotions is published on the Club official website. The Administration reserves the right to amend the Rules and prices by posting updates on the website.',
    rule_2_1: '<strong>Club:</strong> Kyiv Tennis Club "Racquet".',
    rule_2_2: '<strong>Administration:</strong> reception staff and Club management authorized to monitor compliance with the Rules.',
    rule_2_3: '<strong>Visitor (Client):</strong> any person present on the Club premises or using its services.',
    rule_2_4: '<strong>Court:</strong> a tennis court with a clay, Hard, or Artificial Grass surface.',
    rule_2_5: '<strong>Court Rental:</strong> provision of a tennis court on an hourly basis (1 hour).',
    rule_2_6: '<strong>Booking:</strong> advance reservation of a court for a selected date and time via the website or reception phone.',
    rule_2_7: '<strong>Membership:</strong> a package of sessions at a fixed price. Types: "Standard" (8 sessions), "Unlimited" (monthly), and Kids Membership.',
    rule_2_8: '<strong>Coach:</strong> a Club specialist conducting individual or group training sessions.',
    rule_2_9: '<strong>Equipment:</strong> rackets, balls, and other gear provided by the Club for rent.',
    rule_3_1_h: '<span class="rule-num">3.1.</span> Club members are offered:',
    rule_3_1_1: 'Single visits.',
    rule_3_1_2: 'Fixed-time memberships.',
    rule_3_1_3: '30-hour and 50-hour memberships.',
    rule_3_1_4: 'Individual sessions with a coach.',
    rule_3_1_5: '"Tennis Lovers Club".',
    rule_3_1_6: 'Kids groups of various age categories and skill levels.',
    rule_3_1_7: 'Adult groups.',
    rule_3_2_h: '<span class="rule-num">3.2.</span> Minimum session duration:',
    rule_3_2_1: 'Single visit — 60 minutes.',
    rule_3_2_2: 'Single visit on outdoor summer courts — 55 minutes.',
    rule_3_2_3: 'Membership package — 30 hours.',
    rule_3_2_4: 'Individual coaching session — 1 hour.',
    rule_3_2_5: 'Group coaching sessions (adults/kids) — according to the current schedule.',
    rule_3_3_h: '<span class="rule-num">3.3.</span> Playing hour by request (booking)',
    rule_3_3_p: 'The Club provides playing time based on member booking requests, taking into account court schedules, competitions, club events, and maintenance work. Playing time is booked through the Club administrator directly at the Complex or by phone.',
    rule_3_4: '<span class="rule-num">3.4.</span> The Club is not responsible for retaining a member scheduled time slot after the membership expires or in case of overdue payment.',
    rule_3_5: '<span class="rule-num">3.5.</span> Only Club Members are entitled to purchase memberships. Purchase of memberships by coaches is prohibited.',
    rule_3_6: '<span class="rule-num">3.6.</span> Cancellation of playing time must be made at least 24 hours before the session starts and can be rescheduled during the season for an equivalent time slot (or a higher-rate slot with an extra fee). Sessions not cancelled on time are considered used and charged at the current rate.',
    rule_3_7: '<span class="rule-num">3.7.</span> During tournaments, Club events, or technical issues preventing court operation, the Club may adjust the schedule. The Club undertakes to notify the Member in advance by phone and offer an equivalent replacement slot at a convenient time.',
    rule_3_8_h: '<span class="rule-num">3.8.</span> Compensation (mutually agreed equivalent playing time) is also provided when:',
    rule_3_8_1: 'the Member notifies the Club administrator in advance (at least 24 hours ahead) of being unable to attend;',
    rule_3_8_2: 'adverse weather conditions prevent play on outdoor courts and no indoor court is available.',
    rule_4_1_h: '<span class="rule-num">4.1.</span> Service fees are determined by the current price list published on the website:',
    rule_4_1_1: 'clay court rental: 500 UAH/hr;',
    rule_4_1_2: 'Hard court rental: 600 UAH/hr;',
    rule_4_1_3: 'Artificial Grass court rental: 700 UAH/hr;',
    rule_4_1_4: '"Standard" membership (8 sessions): 3600 UAH;',
    rule_4_1_5: '"Unlimited" membership (monthly): 7000 UAH.',
    rule_4_2: '<span class="rule-num">4.2.</span> Payment for court rental is made after the session unless otherwise specified in the booking terms.',
    rule_4_3_h: '<span class="rule-num">4.3.</span> Discounts:',
    rule_4_3_1: '15% for students and schoolchildren during morning hours (before 12:00);',
    rule_4_3_2: '10% when booking a court for 3 or more consecutive hours.',
    rule_4_3_p: 'Discounts under clause 4.3 cannot be combined unless specified by the Administration. A valid student or school ID is required to receive the discount.',
    rule_4_4: '<span class="rule-num">4.4.</span> After submitting a membership request, the administrator contacts the client by phone to clarify details and issue the membership card.',
    rule_4_5: '<span class="rule-num">4.5.</span> Coaching fees are not included in the court rental price and are confirmed by the administrator upon booking.',
    rule_4_6: '<span class="rule-num">4.6.</span> Memberships are personal and non-transferable. Unused sessions after membership expiration are neither carried over nor refunded.',
    rule_4_7: '<span class="rule-num">4.7.</span> Payments are accepted in cash or by card at the Club reception.',
    rule_5_1: '<span class="rule-num">5.1.</span> Visitors must behave politely and respect other players, coaches, and Club staff.',
    rule_5_2: '<span class="rule-num">5.2.</span> Play on courts is permitted only in sportswear and specialized tennis shoes suitable for the surface. Dark-soled shoes that leave marks are prohibited on Hard and Artificial Grass courts.',
    rule_5_3: '<span class="rule-num">5.3.</span> Courts may only be used during the booked time. Please arrive in advance to start on time. Late arrival time is not compensated.',
    rule_5_4: '<span class="rule-num">5.4.</span> After finishing play, visitors must leave the court in proper order: collect all balls and personal belongings.',
    rule_5_5_h: '<span class="rule-num">5.5.</span> It is prohibited to:',
    rule_5_5_1: 'enter a court without Administration permission or outside booked hours;',
    rule_5_5_2: 'bring food, glasses, or bottles onto the court (except water in a plastic bottle);',
    rule_5_5_3: 'smoke, consume alcohol, or use prohibited substances on Club premises;',
    rule_5_5_4: 'use profanity, behave aggressively, or intentionally damage or throw equipment;',
    rule_5_5_5: 'conduct commercial photo or video shooting without Administration approval;',
    rule_5_5_6: 'bring animals onto the premises (unless authorized by the Administration).',
    rule_5_6: '<span class="rule-num">5.6.</span> Children under 14 are allowed on courts only under the supervision of a coach or parent. Parents (legal guardians) bear responsibility for their child safety.',
    rule_5_7: '<span class="rule-num">5.7.</span> During training and matches, visitors must follow instructions from coaches and administrators as well as safety rules.',
    rule_5_8: '<span class="rule-num">5.8.</span> Visitors must fully compensate for any intentional damage caused to Club property, court surfaces, or equipment.',
    rule_5_9: '<span class="rule-num">5.9.</span> Locker rooms and lounge areas must be kept clean and tidy. Do not leave valuables unattended.',
    rule_6_1: '<span class="rule-num">6.1.</span> The Club is not responsible for the loss or damage of personal items left unattended.',
    rule_6_2: '<span class="rule-num">6.2.</span> Each visitor is solely responsible for their own health condition and should ensure there are no medical contraindications before training.',
    rule_6_3: '<span class="rule-num">6.3.</span> The Administration reserves the right to cancel or reschedule a booking if a court cannot be used due to weather conditions (for clay courts), technical issues, or force majeure, offering an alternative time or refund.',
    rule_6_4: '<span class="rule-num">6.4.</span> The Administration may refuse entry or terminate services for any person violating these Rules without a refund.',
    rule_6_5: '<span class="rule-num">6.5.</span> Personal data provided during booking or membership registration (name, phone, email) is used solely for communication and service delivery and is not shared with third parties.',
    rule_6_6: '<span class="rule-num">6.6.</span> Feedback and suggestions are accepted at reception via +38 (067) 000-00-00.',
    rule_6_7: '<span class="rule-num">6.7.</span> Matters not covered by these Rules are resolved by the Administration in accordance with the current legislation of Ukraine.',

    // kids_tennis.html
    kids_page_title: 'Kids Tennis — Racquet Tennis Club',
    kids_hidden_title: 'About Kids Tennis Program',
    kids_p1: 'Tennis for kids in Kyiv is more than just a sport — it is comprehensive child development from an early age. At <strong>Racquet</strong>, we run professional kids tennis classes for ages 3 to 16, fostering love for sport, discipline, and self-confidence.',
    kids_p2: 'Our "Kids Tennis Kyiv" programs are tailored to each child age, physical readiness, and skill level. Sessions take place in a safe, welcoming environment led by experienced coaches — Masters of Sports and professional athletes.',
    kids_benefits_title: 'What Your Child Gains\nfrom Playing Tennis',
    kids_benefits_intro: 'In our kids tennis groups, children will:',
    kids_ben_1: 'master basic and advanced stroke techniques',
    kids_ben_2: 'develop reaction speed and coordination',
    kids_ben_3: 'learn game tactics and strategy',
    kids_ben_4: 'improve physical fitness and endurance',
    kids_ben_5: 'prepare for and compete in tournaments',
    kids_benefits_outro: 'Kids tennis is an investment in your child health, character, and future.',
    kids_adv_title: 'Our Advantages',
    kids_adv_intro: 'Why families choose "Racquet" in Kyiv',
    kids_adv_1_t: 'Professional Coaches',
    kids_adv_1_d: 'Classes are led by Masters of Sports and active athletes experienced in coaching children.',
    kids_adv_2_t: 'Convenient Location in Kyiv',
    kids_adv_2_d: 'Modern courts and comfortable facilities for both parents and children.',
    kids_adv_3_t: 'Safety & Care',
    kids_adv_3_d: 'Controlled workload with close attention to every child health and emotional comfort.',
    kids_adv_4_t: 'Real Results',
    kids_adv_4_d: 'Consistent growth, tournament participation, and visible progress within the first months.',
    kids_faq_title: 'Frequently Asked Questions',
    kids_faq_1_q: 'At what age can children start playing tennis?',
    kids_faq_1_a: 'We welcome children starting from age 3 into our beginner preparation groups.',
    kids_faq_2_q: 'Is prior tennis experience required?',
    kids_faq_2_a: 'No, we have dedicated groups for beginners and children with no prior training.',
    kids_faq_3_q: 'How many times a week are training sessions held?',
    kids_faq_3_a: 'Usually 2–3 times a week, depending on age and skill level.',
    kids_faq_4_q: 'Can we sign up for a trial session?',
    kids_faq_4_a: 'Yes, you can book a trial kids tennis session in Kyiv.',
    kids_btn_enroll: 'Sign Up',
    kids_modal_title: 'Kids Group Training',
    kids_modal_subtitle: 'Fill out the form and we will call you back within the day',
    lbl_wishes: 'Additional Wishes',
    ph_wishes: 'Child age, preferred days, etc.',

    // news.html
    news_page_title: 'News — Racquet Tennis Club',
    news_hidden_title: 'News Feed',
    news_1_date: 'July 22, 2025',
    news_1_title: 'Amateur Tennis Tournament',
    news_1_p1: 'We invite players of all levels to participate in our amateur tennis tournament. Trophies, valuable prizes, and club memberships await the winners.',
    news_1_p2: 'The tournament will take place on the club outdoor clay courts. Registration is open until July 20. Balls and drinking water are provided to all participants.',
    news_2_date: 'April 4, 2025',
    news_2_title: 'Hard Court Surface Renewal',
    news_2_p1: 'We have completed scheduled resurfacing works on Hard Courts #2 and #3. Play is now even more comfortable and safer.',
    news_2_p2: 'A new multi-layer acrylic coating has been applied to ensure ideal ball bounce and reduce joint strain for players.',
    news_3_date: 'October 15, 2025',
    news_3_title: 'Enrollment Open for Kids Sections',
    news_3_p1: 'Enrollment is now open for kids tennis groups aged 5–8 and 9–12. The first trial training session is free of charge!',
    news_3_p2: 'Classes follow a specialized youth tennis development curriculum. Small groups of up to 6 children ensure individual attention for every young player.',
    news_4_date: 'August 12, 2025',
    news_4_title: 'Masterclass by Senior Coach',
    news_4_p1: 'Our guests are invited to a 2-hour intensive session led by the club senior coach, covering key combinations, serve mechanics, and court positioning.',
    news_4_p2: 'The intensive is tailored for intermediate players. Spots are limited to 8 participants.',
    news_5_date: 'June 22, 2025',
    news_5_title: 'Top Rackets Demo Day',
    news_5_p1: 'Visit our pro shop and test top-tier racket models from Head and Wilson during your training session completely free of charge.',
    news_5_p2: 'Our specialists will help you select the optimal weight, balance, and strings for your playing style.',
    news_6_date: 'December 18, 2025',
    news_6_title: 'Night Tennis Tournament',
    news_6_p1: 'A special format for night sports enthusiasts! Join our friendly tournament with great music, refreshing drinks, and tennis until dawn.',
    news_6_p2: 'The tournament kicks off at 22:00. Expect an atmospheric evening, a live DJ set, and gifts for every participant.',
  },
};

const HTML_I18N_KEYS = new Set([
  'kids_p1',
  'rule_1_1', 'rule_1_2', 'rule_1_3', 'rule_1_4', 'rule_1_5',
  'rule_2_1', 'rule_2_2', 'rule_2_3', 'rule_2_4', 'rule_2_5', 'rule_2_6', 'rule_2_7', 'rule_2_8', 'rule_2_9',
  'rule_3_1_h', 'rule_3_2_h', 'rule_3_3_h', 'rule_3_4', 'rule_3_5', 'rule_3_6', 'rule_3_7', 'rule_3_8_h',
  'rule_4_1_h', 'rule_4_2', 'rule_4_3_h', 'rule_4_4', 'rule_4_5', 'rule_4_6', 'rule_4_7',
  'rule_5_1', 'rule_5_2', 'rule_5_3', 'rule_5_4', 'rule_5_5_h', 'rule_5_6', 'rule_5_7', 'rule_5_8', 'rule_5_9',
  'rule_6_1', 'rule_6_2', 'rule_6_3', 'rule_6_4', 'rule_6_5', 'rule_6_6', 'rule_6_7',
]);

function getCurrentLang() {
  return readStorage(LANG_STORAGE_KEY) === 'en' ? 'en' : 'uk';
}

function t(key) {
  const lang = getCurrentLang();
  return I18N_DICT[lang]?.[key] || I18N_DICT.uk[key] || key;
}

document.addEventListener('DOMContentLoaded', () => {
  applySavedTheme();
  initCarousels();
  initRulesTabs();
  initDynamicDomElements();
  initFormsValidation();
  initAdminDashboard();
  initThemeToggle();
  initFontSizeKeys();
  initLanguageToggle();
});

// ==========================================
// 0. МУЛЬТИЯЗИЧНІСТЬ (UA / EN)
// ==========================================
function applyLanguage(lang) {
  const activeLang = lang === 'en' ? 'en' : 'uk';
  document.documentElement.lang = activeLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translated = I18N_DICT[activeLang]?.[key];
    if (!translated) return;

    if (HTML_I18N_KEYS.has(key)) {
      el.innerHTML = translated;
    } else if (translated.includes('\n')) {
      el.innerHTML = translated.replace(/\n/g, '<br>');
    } else {
      el.textContent = translated;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translated = I18N_DICT[activeLang]?.[key];
    if (translated) {
      el.setAttribute('placeholder', translated);
    }
  });

  // Оновлення динамічного графіка роботи клубу
  const scheduleEl = document.querySelector('.club-schedule-info');
  if (scheduleEl) {
    scheduleEl.textContent = t('club_schedule');
  }

  // Оновлення дати у футері
  const footerDateEl = document.querySelector('.footer-date');
  if (footerDateEl) {
    const locale = activeLang === 'en' ? 'en-US' : 'uk-UA';
    const formattedDate = new Date().toLocaleDateString(locale, {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    footerDateEl.textContent = `${t('footer_date_prefix')}: ${formattedDate}`;
  }

  // Оновлення кнопки "Показати більше / Приховати"
  const toggleMoreBtn = document.getElementById('toggle-more-btn');
  const moreTextBlock = document.getElementById('club-more-text');
  if (toggleMoreBtn && moreTextBlock) {
    const isHidden = moreTextBlock.classList.contains('visually-hidden');
    toggleMoreBtn.textContent = isHidden ? t('btn_show_more') : t('btn_hide');
  }

  // Оновлення стану перемикача .lang-switcher
  document.querySelectorAll('.lang-switcher .lang-item').forEach((item) => {
    const itemLang = item.getAttribute('data-lang');
    const isActive = itemLang === activeLang;
    item.classList.toggle('active', isActive);
    const link = item.querySelector('a, span');
    if (link) {
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  });

  // Оновлення доступності кнопки теми
  updateThemeButton(document.body.classList.contains('dark-theme'));
}

function initLanguageToggle() {
  applyLanguage(getCurrentLang());

  document.querySelectorAll('.lang-switcher .lang-item').forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      const selectedLang = item.getAttribute('data-lang') === 'en' ? 'en' : 'uk';
      if (selectedLang === getCurrentLang()) return;
      writeStorage(LANG_STORAGE_KEY, selectedLang);
      applyLanguage(selectedLang);
      document.dispatchEvent(new CustomEvent('racquet:langchange'));
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === LANG_STORAGE_KEY) {
      applyLanguage(getCurrentLang());
      document.dispatchEvent(new CustomEvent('racquet:langchange'));
    }
  });
}

// ==========================================
// 1. КАРУСЕЛІ (Тренери, Послуги, Фото кортів)
// ==========================================
function initCarousels() {
  const trainersSection = document.querySelector('.trainers-section');
  if (trainersSection) {
    setupTrackCarousel({
      track: trainersSection.querySelector('.trainers-track'),
      prevBtn: trainersSection.querySelector('.prev-btn'),
      nextBtn: trainersSection.querySelector('.next-btn'),
    });
  }

  const servicesBlock = document.querySelector('.services-block');
  if (servicesBlock) {
    setupTrackCarousel({
      track: servicesBlock.querySelector('.services-track'),
      prevBtn: servicesBlock.querySelector('.prev-btn'),
      nextBtn: servicesBlock.querySelector('.next-btn'),
    });
  }

  const courtsSection = document.querySelector('.courts-gallery-section');
  if (courtsSection) {
    setupTrackCarousel({
      track: courtsSection.querySelector('.carousel-track'),
      prevBtn: courtsSection.querySelector('.carousel-arrow.prev'),
      nextBtn: courtsSection.querySelector('.carousel-arrow.next'),
      activeSlideClass: 'active',
    });
  }
}

function setupTrackCarousel({ track, prevBtn, nextBtn, activeSlideClass }) {
  if (!track || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.children);
  if (slides.length <= 1) return;

  let currentIndex = 0;

  function getStepWidth() {
    const firstSlide = slides[0];
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || 0);
    return firstSlide.getBoundingClientRect().width + gap;
  }

  function getVisibleCount() {
    const container = track.parentElement;
    if (!container) return 1;
    const step = getStepWidth();
    if (step <= 0) return 1;
    return Math.max(1, Math.round(container.getBoundingClientRect().width / step));
  }

  function updateCarousel() {
    const maxIndex = Math.max(0, slides.length - getVisibleCount());
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const offset = currentIndex * getStepWidth();
    track.style.transform = `translateX(-${offset}px)`;

    if (activeSlideClass) {
      slides.forEach((slide, idx) => {
        slide.classList.toggle(activeSlideClass, idx === currentIndex);
      });
    }

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex -= 1;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex += 1;
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}

// ==========================================
// 2. ВКЛАДКИ (Правила клубу на about.html)
// ==========================================
function initRulesTabs() {
  const tabButtons = document.querySelectorAll('.rules-tabs-nav .tab-link');
  const tabPanels = document.querySelectorAll('.rules-panels .tab-panel');
  if (!tabButtons.length || !tabPanels.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');

      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      tabPanels.forEach((panel) => {
        panel.classList.remove('active');
        panel.classList.add('visually-hidden');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.remove('visually-hidden');
        targetPanel.classList.add('active');
      }
    });
  });
}

// ==========================================
// 3. МАНІПУЛЯЦІЇ З DOM ТА ПОКАЗ/ПРИХОВУВАННЯ
// ==========================================
function initDynamicDomElements() {
  const mainEl = document.querySelector('main');
  if (mainEl && !document.querySelector('.club-schedule-info')) {
    const scheduleBanner = document.createElement('p');
    scheduleBanner.className = 'club-schedule-info';
    scheduleBanner.textContent = t('club_schedule');
    mainEl.appendChild(scheduleBanner);
  }

  const footerEl = document.querySelector('footer');
  if (footerEl && !document.querySelector('.footer-date')) {
    const dateParagraph = document.createElement('p');
    dateParagraph.className = 'footer-date';
    const locale = getCurrentLang() === 'en' ? 'en-US' : 'uk-UA';
    const formattedDate = new Date().toLocaleDateString(locale, {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    dateParagraph.textContent = `${t('footer_date_prefix')}: ${formattedDate}`;
    footerEl.appendChild(dateParagraph);
  }

  const toggleMoreBtn = document.getElementById('toggle-more-btn');
  const moreTextBlock = document.getElementById('club-more-text');
  if (toggleMoreBtn && moreTextBlock) {
    toggleMoreBtn.addEventListener('click', () => {
      const isHidden = moreTextBlock.classList.contains('visually-hidden');
      if (isHidden) {
        moreTextBlock.classList.remove('visually-hidden');
        toggleMoreBtn.textContent = t('btn_hide');
        toggleMoreBtn.setAttribute('aria-expanded', 'true');
      } else {
        moreTextBlock.classList.add('visually-hidden');
        toggleMoreBtn.textContent = t('btn_show_more');
        toggleMoreBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

// ==========================================
// 4. ВАЛІДАЦІЯ ФОРМ, СЛОТИ ТА LOCALSTORAGE
// ==========================================
function initFormsValidation() {
  let tempBookingStep1 = {};

  function showError(input, message) {
    clearError(input);
    input.classList.add('input-error');
    const errorSpan = document.createElement('span');
    errorSpan.className = 'field-error-text';
    errorSpan.textContent = message;
    input.insertAdjacentElement('afterend', errorSpan);
  }

  function clearError(input) {
    input.classList.remove('input-error');
    const nextEl = input.nextElementSibling;
    if (nextEl && nextEl.classList.contains('field-error-text')) {
      nextEl.remove();
    }
  }

  function clearFormErrors(form) {
    form.querySelectorAll('.input-error').forEach((el) => el.classList.remove('input-error'));
    form.querySelectorAll('.field-error-text').forEach((el) => el.remove());
  }

  function validateCommonFields(form) {
    let isValid = true;

    const fullnameInput = form.querySelector('input[name="fullname"]');
    if (fullnameInput) {
      if (fullnameInput.value.trim().length < 3) {
        showError(fullnameInput, t('err_fullname'));
        isValid = false;
      } else {
        clearError(fullnameInput);
      }
    }

    const emailInput = form.querySelector('input[name="email"]');
    if (emailInput) {
      const emailVal = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showError(emailInput, t('err_email'));
        isValid = false;
      } else {
        clearError(emailInput);
      }
    }

    const phoneInput = form.querySelector('input[name="phone"]');
    if (phoneInput) {
      const digitsOnly = phoneInput.value.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        showError(phoneInput, t('err_phone'));
        isValid = false;
      } else {
        clearError(phoneInput);
      }
    }

    return isValid;
  }

  function saveRequestToStorage(storageKey, requestObject) {
    const existing = JSON.parse(localStorage.getItem(storageKey)) || [];
    existing.push(requestObject);
    localStorage.setItem(storageKey, JSON.stringify(existing));
  }

  // --- Форма 1: Оренда корту (Крок 1) ---
  const bookingFormStep1 = document.getElementById('booking-form-step1');
  const bookingFormStep2 = document.getElementById('booking-form-step2');

  function updateAvailableTimeSlots() {
    if (!bookingFormStep2) return;
    const dateInput = bookingFormStep2.querySelector('input[name="booking_date"]');
    const timeSelect = bookingFormStep2.querySelector('select[name="booking_time"]');
    if (!dateInput || !timeSelect) return;

    const selectedDate = dateInput.value;
    const selectedCourt = tempBookingStep1.courtType;
    const allBookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];

    const bookedTimes = new Set(
      allBookings
        .filter(
          (item) =>
            item.status !== 'Скасовано' &&
            item.date === selectedDate &&
            (!selectedCourt || item.courtType === selectedCourt)
        )
        .map((item) => item.time)
    );

    Array.from(timeSelect.options).forEach((opt) => {
      if (!opt.value) return;
      const baseTime = opt.value;
      if (bookedTimes.has(baseTime)) {
        opt.disabled = true;
        opt.textContent = `${baseTime}${t('slot_booked_suffix')}`;
      } else {
        opt.disabled = false;
        opt.textContent = baseTime;
      }
    });

    if (timeSelect.value && bookedTimes.has(timeSelect.value)) {
      timeSelect.value = '';
    }
  }

  document.addEventListener('racquet:langchange', updateAvailableTimeSlots);

  if (bookingFormStep1) {
    bookingFormStep1.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(bookingFormStep1);

      let valid = validateCommonFields(bookingFormStep1);
      const courtSelect = bookingFormStep1.querySelector('select[name="court_type"]');
      if (courtSelect && !courtSelect.value) {
        showError(courtSelect, t('err_select'));
        valid = false;
      }

      if (!valid) return;

      const trainerCheckbox = bookingFormStep1.querySelector('input[name="need_trainer"]');
      tempBookingStep1 = {
        fullname: bookingFormStep1.querySelector('input[name="fullname"]').value.trim(),
        phone: bookingFormStep1.querySelector('input[name="phone"]').value.trim(),
        email: bookingFormStep1.querySelector('input[name="email"]').value.trim(),
        courtType: courtSelect.value,
        needTrainer: trainerCheckbox && trainerCheckbox.checked ? 'Так' : 'Ні',
      };

      const modal1 = document.getElementById('booking-modal-step1');
      const modal2 = document.getElementById('booking-modal-step2');
      if (modal1 && modal1.hidePopover) modal1.hidePopover();
      if (modal2 && modal2.showPopover) {
        updateAvailableTimeSlots();
        modal2.showPopover();
      }
    });
  }

  // --- Форма 2: Оренда корту (Крок 2) ---
  if (bookingFormStep2) {
    const dateInputStep2 = bookingFormStep2.querySelector('input[name="booking_date"]');
    if (dateInputStep2) {
      dateInputStep2.addEventListener('change', updateAvailableTimeSlots);
    }

    bookingFormStep2.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(bookingFormStep2);

      let valid = true;
      const dateInput = bookingFormStep2.querySelector('input[name="booking_date"]');
      const timeSelect = bookingFormStep2.querySelector('select[name="booking_time"]');

      if (dateInput && !dateInput.value) {
        showError(dateInput, t('err_date'));
        valid = false;
      }
      if (timeSelect && !timeSelect.value) {
        showError(timeSelect, t('err_select'));
        valid = false;
      }

      if (!valid) return;

      const bookingRecord = {
        id: Date.now(),
        ...tempBookingStep1,
        date: dateInput.value,
        time: timeSelect.value,
        status: 'Очікує',
      };
      saveRequestToStorage('racquet_bookings', bookingRecord);
      updateAvailableTimeSlots();

      if (bookingFormStep1) bookingFormStep1.reset();
      bookingFormStep2.reset();

      const modal2 = document.getElementById('booking-modal-step2');
      const modal3 = document.getElementById('booking-modal-step3');
      if (modal2 && modal2.hidePopover) modal2.hidePopover();
      if (modal3 && modal3.showPopover) modal3.showPopover();
    });
  }

  // --- Форма 3: Оформлення абонементу ---
  const subscriptionForm = document.getElementById('subscription-form');
  if (subscriptionForm) {
    subscriptionForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(subscriptionForm);

      let valid = validateCommonFields(subscriptionForm);
      const subSelect = subscriptionForm.querySelector('select[name="subscription_type"]');
      if (subSelect && !subSelect.value) {
        showError(subSelect, t('err_select'));
        valid = false;
      }

      if (!valid) return;

      const callTimeRadio = subscriptionForm.querySelector('input[name="call_time"]:checked');
      const subRecord = {
        id: Date.now(),
        fullname: subscriptionForm.querySelector('input[name="fullname"]').value.trim(),
        phone: subscriptionForm.querySelector('input[name="phone"]').value.trim(),
        email: subscriptionForm.querySelector('input[name="email"]').value.trim(),
        subType: subSelect.value,
        callTime: callTimeRadio ? callTimeRadio.value : 'anytime',
        status: 'Очікує',
      };
      saveRequestToStorage('racquet_subscriptions', subRecord);

      subscriptionForm.reset();

      const subModal1 = document.getElementById('subscription-modal-step1');
      const subModal2 = document.getElementById('subscription-modal-step2');
      if (subModal1 && subModal1.hidePopover) subModal1.hidePopover();
      if (subModal2 && subModal2.showPopover) subModal2.showPopover();
    });
  }

  // --- Форма 4: Дитячий теніс ---
  const kidsForm = document.getElementById('kids-tennis-form');
  if (kidsForm) {
    kidsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(kidsForm);

      let valid = validateCommonFields(kidsForm);
      const wishesInput = kidsForm.querySelector('input[name="wishes"]');
      if (wishesInput && wishesInput.value.trim().length < 10) {
        showError(wishesInput, t('err_wishes'));
        valid = false;
      }

      if (!valid) return;

      const kidsRecord = {
        id: Date.now(),
        fullname: kidsForm.querySelector('input[name="fullname"]').value.trim(),
        phone: kidsForm.querySelector('input[name="phone"]').value.trim(),
        email: kidsForm.querySelector('input[name="email"]').value.trim(),
        wishes: wishesInput.value.trim(),
        status: 'Очікує',
      };
      saveRequestToStorage('racquet_kids', kidsRecord);

      kidsForm.reset();

      const kidsModal1 = document.getElementById('kids-group-modal-step1');
      const kidsModal2 = document.getElementById('kids-group-modal-step2');
      if (kidsModal1 && kidsModal1.hidePopover) kidsModal1.hidePopover();
      if (kidsModal2 && kidsModal2.showPopover) kidsModal2.showPopover();
    });
  }

  // --- Форма 5: Вхід у адмін-панель ---
  const adminLoginForm = document.getElementById('admin-login-form');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(adminLoginForm);

      const loginInput = document.getElementById('admin-login');
      const passInput = document.getElementById('admin-password');
      const loginVal = loginInput ? loginInput.value.trim() : '';
      const passVal = passInput ? passInput.value.trim() : '';

      if (loginVal === 'admin' && passVal === 'admin123') {
        sessionStorage.setItem('racquet_admin_auth', 'true');
        window.location.href = 'admin_dashboard.html';
      } else {
        if (passInput) {
          showError(passInput, t('err_login'));
        }
      }
    });
  }
}

// ==========================================
// 5. АДМІН-ПАНЕЛЬ
// ==========================================
function initAdminDashboard() {
  const bookingsTbody = document.getElementById('bookings-tbody');
  const subsTbody = document.getElementById('subscriptions-tbody');
  const kidsTbody = document.getElementById('kids-tbody');

  if (!bookingsTbody && !subsTbody && !kidsTbody) return;

  if (sessionStorage.getItem('racquet_admin_auth') !== 'true') {
    window.location.href = 'admin_login.html';
    return;
  }

  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('racquet_admin_auth');
      window.location.href = 'admin_login.html';
    });
  }

  const courtMap = { clay: () => t('court_clay'), grass: () => t('court_grass'), hard: () => t('court_hard') };
  const subMap = {
    standard: () => t('sub_standard'),
    unlimited: () => t('sub_unlimited'),
    kids: () => t('sub_kids'),
  };
  const callTimeMap = {
    anytime: () => t('call_anytime'),
    evening: () => t('call_evening'),
    morning: () => t('call_morning'),
  };

  function translateStatus(rawStatus) {
    if (rawStatus === 'Підтверджено') return t('status_confirmed');
    if (rawStatus === 'Скасовано') return t('status_cancelled');
    return t('status_pending');
  }

  function getStatusClass(status) {
    if (status === 'Підтверджено') return 'status-confirmed';
    if (status === 'Скасовано') return 'status-cancelled';
    return 'status-pending';
  }

  function updateItemStatus(storageKey, id, newStatus) {
    const list = JSON.parse(localStorage.getItem(storageKey)) || [];
    const target = list.find((item) => item.id === id);
    if (target) {
      target.status = newStatus;
      localStorage.setItem(storageKey, JSON.stringify(list));
    }
  }

  function bindStaticRowsActions(tbody, storageKey) {
    if (!tbody) return;
    tbody.querySelectorAll('tr').forEach((row) => {
      const confirmBtn = row.querySelector('.btn-confirm');
      const cancelBtn = row.querySelector('.btn-cancel');
      const badge = row.querySelector('.status-badge');
      const rowId = Number(row.dataset.id);

      if (confirmBtn && badge) {
        confirmBtn.addEventListener('click', () => {
          badge.textContent = t('status_confirmed');
          badge.className = 'status-badge status-confirmed';
          if (rowId) updateItemStatus(storageKey, rowId, 'Підтверджено');
        });
      }

      if (cancelBtn && badge) {
        cancelBtn.addEventListener('click', () => {
          badge.textContent = t('status_cancelled');
          badge.className = 'status-badge status-cancelled';
          if (rowId) updateItemStatus(storageKey, rowId, 'Скасовано');
        });
      }
    });
  }

  function setupTableCollapse(tbody) {
    if (!tbody) return;
    const tableWrapper = tbody.closest('.table-wrapper') || tbody.closest('table');
    if (!tableWrapper) return;

    const existingBtn = tableWrapper.parentElement.querySelector(
      `.table-toggle-btn[data-target="${tbody.id}"]`
    );
    if (existingBtn) existingBtn.remove();

    const rows = Array.from(tbody.querySelectorAll('tr'));
    rows.forEach((r) => r.classList.remove('admin-row-hidden'));

    if (rows.length <= 3) return;

    let isExpanded = false;
    rows.slice(3).forEach((r) => r.classList.add('admin-row-hidden'));

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn-secondary btn-sm table-toggle-btn';
    toggleBtn.dataset.target = tbody.id;
    toggleBtn.textContent = `${t('btn_show_all')} (${rows.length})`;

    toggleBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      rows.slice(3).forEach((r) => {
        r.classList.toggle('admin-row-hidden', !isExpanded);
      });
      toggleBtn.textContent = isExpanded
        ? t('btn_collapse')
        : `${t('btn_show_all')} (${rows.length})`;
    });

    tableWrapper.insertAdjacentElement('afterend', toggleBtn);
  }

  if (bookingsTbody) {
    const bookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];
    bookings.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.id = item.id;
      const courtLabel = courtMap[item.courtType] ? courtMap[item.courtType]() : item.courtType;
      const trainerLabel = item.needTrainer === 'Так' ? t('yes') : t('no');
      row.innerHTML = `
        <td>${escapeHtml(item.fullname)}</td>
        <td>${escapeHtml(item.phone)}</td>
        <td>${escapeHtml(item.email)}</td>
        <td>${escapeHtml(courtLabel)}</td>
        <td>${escapeHtml(trainerLabel)}</td>
        <td>${escapeHtml(item.date)}</td>
        <td>${escapeHtml(item.time)}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${translateStatus(item.status)}</span></td>
        <td class="action-buttons">
          <button type="button" class="btn-confirm">${t('btn_confirm')}</button>
          <button type="button" class="btn-cancel">${t('btn_cancel')}</button>
        </td>
      `;
      bookingsTbody.prepend(row);
    });
    bindStaticRowsActions(bookingsTbody, 'racquet_bookings');
    setupTableCollapse(bookingsTbody);
  }

  if (subsTbody) {
    const subs = JSON.parse(localStorage.getItem('racquet_subscriptions')) || [];
    subs.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.id = item.id;
      const subLabel = subMap[item.subType] ? subMap[item.subType]() : item.subType;
      const callLabel = callTimeMap[item.callTime] ? callTimeMap[item.callTime]() : item.callTime;
      row.innerHTML = `
        <td>${escapeHtml(item.fullname)}</td>
        <td>${escapeHtml(item.phone)}</td>
        <td>${escapeHtml(item.email)}</td>
        <td>${escapeHtml(subLabel)}</td>
        <td>${escapeHtml(callLabel)}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${translateStatus(item.status)}</span></td>
        <td class="action-buttons">
          <button type="button" class="btn-confirm">${t('btn_confirm')}</button>
          <button type="button" class="btn-cancel">${t('btn_cancel')}</button>
        </td>
      `;
      subsTbody.prepend(row);
    });
    bindStaticRowsActions(subsTbody, 'racquet_subscriptions');
    setupTableCollapse(subsTbody);
  }

  if (kidsTbody) {
    const kids = JSON.parse(localStorage.getItem('racquet_kids')) || [];
    kids.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.id = item.id;
      row.innerHTML = `
        <td>${escapeHtml(item.fullname)}</td>
        <td>${escapeHtml(item.phone)}</td>
        <td>${escapeHtml(item.email)}</td>
        <td>${escapeHtml(item.wishes)}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${translateStatus(item.status)}</span></td>
        <td class="action-buttons">
          <button type="button" class="btn-confirm">${t('btn_confirm')}</button>
          <button type="button" class="btn-cancel">${t('btn_cancel')}</button>
        </td>
      `;
      kidsTbody.prepend(row);
    });
    bindStaticRowsActions(kidsTbody, 'racquet_kids');
    setupTableCollapse(kidsTbody);
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==========================================
// 6. ПЕРЕМИКАЧ ТЕМИ (DARK / LIGHT) З LOCALSTORAGE
// ==========================================
function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Ігноруємо помилку сховища у приватному режимі
  }
}

function updateThemeButton(isDark) {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', isDark ? t('theme_to_light') : t('theme_to_dark'));

  const icon = button.querySelector('.theme-toggle-icon');
  if (icon) {
    icon.textContent = isDark ? '☀' : '☾';
  }
}

function applySavedTheme() {
  const isDark = readStorage(THEME_STORAGE_KEY) === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  updateThemeButton(isDark);
}

function initThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    writeStorage(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    updateThemeButton(isDark);
  });

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      applySavedTheme();
    }
  });
}

// ==========================================
// 7. ЗМІНА РОЗМІРУ ШРИФТУ КЛАВІШАМИ ARROWUP / ARROWDOWN
// ==========================================
function initFontSizeKeys() {
  const MIN_SCALE = 0.85;
  const MAX_SCALE = 1.3;
  const STEP = 0.05;

  let currentScale = parseFloat(readStorage(FONT_SCALE_STORAGE_KEY)) || 1;
  currentScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, currentScale));

  const textSelectors =
    'p, li, a, span, label, input, select, textarea, button, td, th, h1, h2, h3, h4, small, time';
  const baseSizes = new WeakMap();

  function captureBaseSizes() {
    document.querySelectorAll(textSelectors).forEach((el) => {
      if (!baseSizes.has(el)) {
        const computed = parseFloat(window.getComputedStyle(el).fontSize);
        if (computed > 0) {
          baseSizes.set(el, computed);
        }
      }
    });
  }

  function applyScale(scale) {
    captureBaseSizes();
    document.querySelectorAll(textSelectors).forEach((el) => {
      const base = baseSizes.get(el);
      if (base) {
        el.style.fontSize = `${(base * scale).toFixed(2)}px`;
      }
    });
  }

  function showScaleIndicator(scale) {
    let badge = document.getElementById('font-scale-badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'font-scale-badge';
      badge.style.cssText =
        'position:fixed;bottom:16px;right:16px;z-index:9999;padding:6px 12px;' +
        'border-radius:8px;background:rgba(30,27,46,0.9);color:#fff;font-size:13px;' +
        'pointer-events:none;transition:opacity 0.25s ease;';
      document.body.appendChild(badge);
    }
    badge.textContent = `${t('font_size_label')}: ${Math.round(scale * 100)}%`;
    badge.style.opacity = '1';
    clearTimeout(badge._hideTimer);
    badge._hideTimer = setTimeout(() => {
      badge.style.opacity = '0';
    }, 1200);
  }

  if (currentScale !== 1) {
    applyScale(currentScale);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;

    event.preventDefault();

    if (event.key === 'ArrowUp') {
      currentScale = Math.min(MAX_SCALE, +(currentScale + STEP).toFixed(2));
    } else {
      currentScale = Math.max(MIN_SCALE, +(currentScale - STEP).toFixed(2));
    }

    writeStorage(FONT_SCALE_STORAGE_KEY, String(currentScale));
    applyScale(currentScale);
    showScaleIndicator(currentScale);
  });
}
