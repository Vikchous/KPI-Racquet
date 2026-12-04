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
    admin_greeting: 'Адміністратор:',
    btn_logout: 'Вийти',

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
    success_booking: 'Форма успішно надіслана! Дякую! Ми вам перезвонимо для підтвердження броні!',
    success_sub: 'Форма успішно надіслана! Дякую! Ми вам передзвонимо щодо деталей абонементу!',
    success_kids: 'Форма успішно надіслана! Дякую! Ми вам перезвонимо для підтвердження заявки і обговорення деталей!',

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

    // Форми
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
    admin_greeting: 'Admin:',
    btn_logout: 'Log out',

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
    success_booking: 'Form submitted successfully! Thank you! We will call you back to confirm your booking!',
    success_sub: 'Form submitted successfully! Thank you! We will call you back regarding membership details!',
    success_kids: 'Form submitted successfully! Thank you! We will call you back to confirm your request and discuss details!',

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

    // Forms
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
  initElementsManipulation();
  initFooterDate();
  initAccordionMore();
  initRulesTabs();
  initFormsValidation();
  initAdminAuth();
  initAdminDashboard();
  initNewsManagement();
  initThemeToggle();
  initNavHover();
  initFontSizeKeys();
  initCarousels();
  initBurgerAutoClose();
  initLanguageToggle();
});

/**
- Мультимовність (UA / EN)
 */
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

  const scheduleParagraph = document.querySelector('.club-schedule-info');
  if (scheduleParagraph) {
    scheduleParagraph.textContent = t('club_schedule');
  }

  const dateParagraph = document.querySelector('.footer-date');
  if (dateParagraph) {
    const locale = activeLang === 'en' ? 'en-US' : 'uk-UA';
    const formattedDate = new Date().toLocaleDateString(locale, {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    dateParagraph.textContent = `${t('footer_date_prefix')}: ${formattedDate}`;
  }

  const toggleBtn = document.getElementById('toggle-more-btn');
  const moreTextBlock = document.getElementById('club-more-text');
  if (toggleBtn && moreTextBlock) {
    const isHidden = moreTextBlock.classList.contains('visually-hidden');
    toggleBtn.textContent = isHidden ? t('btn_show_more') : t('btn_hide');
  }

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
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === LANG_STORAGE_KEY) {
      applyLanguage(getCurrentLang());
    }
  });
}

/**
- Маніпуляція елементами
 */
function initElementsManipulation() {
  const cardsWithShadow = document.querySelectorAll(
    '.trainer-card, .faq-item, .faq-card, .faq-bubble, .question-card'
  );
  cardsWithShadow.forEach((card) => {
    card.style.boxShadow = '0 8px 20px rgba(30, 30, 36, 0.12)';
    card.style.transition = 'box-shadow 0.25s ease';
  });

  const headings = document.querySelectorAll('h1, h2, h3');
  headings.forEach((heading) => {
    if (heading.textContent.trim() === 'Поширені питання') {
      heading.style.textAlign = 'center';
    }
  });

  const mainContainer = document.querySelector('main');
  const isAdminPage =
    window.location.pathname.includes('admin_login') ||
    window.location.pathname.includes('admin_dashboard');

  if (mainContainer && !isAdminPage) {
    const scheduleParagraph = document.createElement('p');
    scheduleParagraph.className = 'club-schedule-info';
    scheduleParagraph.textContent = t('club_schedule');

    scheduleParagraph.style.backgroundColor = '#F5EBDF';
    scheduleParagraph.style.color = '#1E1E24';
    scheduleParagraph.style.padding = '14px 20px';
    scheduleParagraph.style.margin = '24px auto';
    scheduleParagraph.style.maxWidth = '1200px';
    scheduleParagraph.style.borderRadius = '8px';
    scheduleParagraph.style.textAlign = 'center';
    scheduleParagraph.style.fontWeight = '700';

    mainContainer.append(scheduleParagraph);
  }
}

/**
- Автоматичне виведення поточної дати у <footer>
 */
function initFooterDate() {
  const footer = document.querySelector('footer');
  if (!footer) return;

  const locale = getCurrentLang() === 'en' ? 'en-US' : 'uk-UA';
  const formattedDate = new Date().toLocaleDateString(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const dateParagraph = document.createElement('p');
  dateParagraph.className = 'footer-date';
  dateParagraph.textContent = `${t('footer_date_prefix')}: ${formattedDate}`;
  dateParagraph.style.textAlign = 'center';
  dateParagraph.style.marginTop = '8px';
  dateParagraph.style.color = '#555555';
  dateParagraph.style.fontSize = '14px';

  footer.append(dateParagraph);
}

/**
- Кнопка «Показати більше» / «Приховати» на about.html
 */
function initAccordionMore() {
  const toggleBtn = document.getElementById('toggle-more-btn');
  const moreTextBlock = document.getElementById('club-more-text');

  if (!toggleBtn || !moreTextBlock) return;

  toggleBtn.style.display = 'block';
  toggleBtn.style.width = 'fit-content';
  toggleBtn.style.marginLeft = 'auto';

  toggleBtn.addEventListener('click', () => {
    const isHidden = moreTextBlock.classList.toggle('visually-hidden');
    toggleBtn.textContent = isHidden ? t('btn_show_more') : t('btn_hide');
    toggleBtn.setAttribute('aria-expanded', String(!isHidden));
  });
}

/**
- Перемикання вкладок у розділі «Правила» на about.html
 */
function initRulesTabs() {
  const tabButtons = document.querySelectorAll('.rules-tabs-nav .tab-link');
  const tabPanels = document.querySelectorAll('.rules-panels .tab-panel');

  if (!tabButtons.length || !tabPanels.length) return;

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetPanelId = button.getAttribute('aria-controls');

      tabButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      tabPanels.forEach((panel) => {
        if (panel.id === targetPanelId) {
          panel.classList.add('active');
          panel.classList.remove('visually-hidden');
        } else {
          panel.classList.remove('active');
          panel.classList.add('visually-hidden');
        }
      });
    });
  });
}

/**
 * Авторизація та захист адмін-панелі
 */
const ADMIN_AUTH_KEY = 'racquet_admin_auth';
const ADMIN_USER_KEY = 'racquet_admin_user';
const ADMIN_LOGIN = 'admin';
const ADMIN_PASS = 'admin123';

function initAdminAuth() {
  // 1. Обробка форми входу на admin_login.html
  const loginForm = document.getElementById('admin-login-form');
  if (loginForm) {
    if (sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true') {
      window.location.href = 'admin_dashboard.html';
      return;
    }

    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const loginInput = loginForm.querySelector('input[name="login"]');
      const passInput = loginForm.querySelector('input[name="password"]');
      const errorBox = document.getElementById('admin-login-error');

      if (errorBox) errorBox.textContent = '';
      if (loginInput) loginInput.classList.remove('input-error');
      if (passInput) passInput.classList.remove('input-error');

      const enteredLogin = loginInput ? loginInput.value.trim() : '';
      const enteredPass = passInput ? passInput.value.trim() : '';

      if (enteredLogin === ADMIN_LOGIN && enteredPass === ADMIN_PASS) {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
        sessionStorage.setItem(ADMIN_USER_KEY, enteredLogin);
        window.location.href = 'admin_dashboard.html';
      } else {
        if (loginInput) loginInput.classList.add('input-error');
        if (passInput) passInput.classList.add('input-error');
        if (errorBox) {
          errorBox.textContent =
            getCurrentLang() === 'en'
              ? 'Invalid login or password!'
              : 'Невірний логін або пароль!';
        }
      }
    });
  }

  // 2. Захист сторінки admin_dashboard.html
  const isDashboard =
    window.location.pathname.includes('admin_dashboard') ||
    document.getElementById('bookings-table-body');

  if (isDashboard && sessionStorage.getItem(ADMIN_AUTH_KEY) !== 'true') {
    window.location.href = 'admin_login.html';
    return;
  }

  // 3. Відображення імені адміністратора
  const usernameDisplay = document.getElementById('admin-username-display');
  if (usernameDisplay) {
    const savedUser = sessionStorage.getItem(ADMIN_USER_KEY) || ADMIN_LOGIN;
    usernameDisplay.textContent = savedUser;
  }

  // 4. Кнопка «Вийти»
  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
      sessionStorage.removeItem(ADMIN_USER_KEY);
      window.location.href = 'admin_login.html';
    });
  }
}

/**
- Валідація форм, блокування зайнятого часу та збереження заявок у LocalStorage
 */
function initFormsValidation() {
  function saveRequestToStorage(storageKey, requestObject) {
    const existing = JSON.parse(localStorage.getItem(storageKey)) || [];
    existing.push(requestObject);
    localStorage.setItem(storageKey, JSON.stringify(existing));
  }

  function showError(input, message) {
    clearError(input);
    input.classList.add('input-error');
    const errorSpan = document.createElement('span');
    errorSpan.className = 'error-text';
    errorSpan.textContent = message;
    errorSpan.style.color = '#d93025';
    errorSpan.style.fontSize = '13px';
    errorSpan.style.display = 'block';
    errorSpan.style.marginTop = '4px';
    input.parentElement.appendChild(errorSpan);
  }

  function clearError(input) {
    input.classList.remove('input-error');
    const oldError = input.parentElement.querySelector('.error-text');
    if (oldError) oldError.remove();
  }

  // Знімаємо червону рамку, як тільки користувач починає виправляти поле
  document.querySelectorAll('form input, form select, form textarea').forEach((field) => {
    const eventName = field.tagName === 'SELECT' || field.type === 'date' ? 'change' : 'input';
    field.addEventListener(eventName, () => {
      if (field.classList.contains('input-error')) {
        clearError(field);
      }
    });
  });

  function validateCommonFields(form) {
    let isValid = true;

    const fullname = form.querySelector('input[name="fullname"]');
    if (fullname) {
      clearError(fullname);
      if (fullname.value.trim().length < 3) {
        showError(fullname, t('err_fullname'));
        isValid = false;
      }
    }

    const email = form.querySelector('input[name="email"]');
    if (email) {
      clearError(email);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showError(email, t('err_email'));
        isValid = false;
      }
    }

    const phone = form.querySelector('input[name="phone"]');
    if (phone) {
      clearError(phone);
      if (phone.value.trim().length < 10) {
        showError(phone, t('err_phone'));
        isValid = false;
      }
    }

    const dateInput = form.querySelector('input[type="date"][required]');
    if (dateInput) {
      clearError(dateInput);
      if (!dateInput.value) {
        showError(dateInput, t('err_date'));
        isValid = false;
      }
    }

    const selects = form.querySelectorAll('select[required]');
    selects.forEach((select) => {
      clearError(select);
      if (!select.value) {
        showError(select, t('err_select'));
        isValid = false;
      }
    });

    const wishes = form.querySelector('input[name="wishes"], textarea[name="wishes"]');
    if (wishes) {
      clearError(wishes);
      if (wishes.value.trim().length < 10) {
        showError(wishes, t('err_wishes'));
        isValid = false;
      }
    }

    return isValid;
  }

  // 1. Форма «Оренда корту» (Крок 1 + Крок 2)
  const bookingForm1 = document.getElementById('booking-form-step1');
  const bookingForm2 = document.getElementById('booking-form-step2');

  if (bookingForm1 && bookingForm2) {
    const courtSelect = bookingForm1.querySelector('select[name="court_type"]');
    const dateInput = bookingForm1.querySelector('input[name="booking_date"]');
    const timeSelect = bookingForm1.querySelector('select[name="booking_time"]');

    const courtLabelMap = {
      clay: 'Ґрунт',
      grass: 'Трава',
      hard: 'Хард',
    };

    function updateAvailableTimeSlots() {
      if (!timeSelect) return;

      const selectedDateRaw = dateInput ? dateInput.value : '';
      const selectedDateFormatted = selectedDateRaw
        ? selectedDateRaw.split('-').reverse().join('.')
        : '';
      const selectedCourtLabel = courtSelect ? courtLabelMap[courtSelect.value] : '';

      const existingBookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];

      const bookedTimes = existingBookings
        .filter((item) => {
          if (item.status === 'Скасовано') return false;
          if (!selectedDateFormatted) return false;
          const matchesDate = item.datetime && item.datetime.startsWith(selectedDateFormatted);
          const matchesCourt = !selectedCourtLabel || item.court === selectedCourtLabel;
          return matchesDate && matchesCourt;
        })
        .map((item) => {
          const parts = item.datetime.split(', ');
          return parts[1] ? parts[1].trim() : '';
        });

      Array.from(timeSelect.options).forEach((option) => {
        if (!option.value) return;
        const isTaken = bookedTimes.includes(option.value);
        option.hidden = isTaken;
        option.disabled = isTaken;
      });

      if (bookedTimes.includes(timeSelect.value)) {
        timeSelect.value = '';
      }
    }

    if (dateInput) {
      dateInput.addEventListener('change', updateAvailableTimeSlots);
    }
    if (courtSelect) {
      courtSelect.addEventListener('change', updateAvailableTimeSlots);
    }

    window.addEventListener('storage', (event) => {
      if (event.key === 'racquet_bookings') {
        updateAvailableTimeSlots();
      }
    });

    updateAvailableTimeSlots();

    bookingForm1.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(bookingForm1)) {
        document.getElementById('booking-modal-step2').showPopover();
      }
    });

    bookingForm2.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(bookingForm2)) {
        const data1 = Object.fromEntries(new FormData(bookingForm1).entries());
        const data2 = Object.fromEntries(new FormData(bookingForm2).entries());
        const fullBookingData = {
          ...data1,
          need_trainer: bookingForm1.querySelector('input[name="need_trainer"]').checked,
          ...data2,
        };

        console.log('=== Дані форми «Оренда корту» ===');
        console.table(fullBookingData);

        const formattedBookingDate = fullBookingData.booking_date.split('-').reverse().join('.');

        saveRequestToStorage('racquet_bookings', {
          id: '#' + (103 + (JSON.parse(localStorage.getItem('racquet_bookings'))?.length || 0)),
          client: fullBookingData.fullname,
          phone: fullBookingData.phone,
          court: courtLabelMap[fullBookingData.court_type] || 'Хард',
          datetime: `${formattedBookingDate}, ${fullBookingData.booking_time}`,
          trainer: fullBookingData.need_trainer ? 'Так' : 'Ні',
          status: 'Очікує',
        });

        bookingForm1.reset();
        bookingForm2.reset();
        updateAvailableTimeSlots();

        document.getElementById('booking-modal-step2').hidePopover();
        document.getElementById('booking-modal-step1').hidePopover();
        const modal3 = document.getElementById('booking-modal-step3');
        modal3.querySelector('.success-message').textContent = t('success_booking');
        modal3.showPopover();
      }
    });
  }

  // 2. Форма «Оформлення абонементу»
  const subForm = document.getElementById('subscription-form');
  if (subForm) {
    subForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(subForm)) {
        const subData = Object.fromEntries(new FormData(subForm).entries());

        console.log('=== Дані форми «Оформлення абонементу» ===');
        console.table(subData);

        const subNames = {
          standard: 'Стандарт (8 занять)',
          unlimited: 'Безліміт',
          kids: 'Дитячий абонемент',
        };
        const callNames = {
          anytime: 'Будь-коли',
          evening: 'Ввечері',
          morning: 'Уранці',
        };

        saveRequestToStorage('racquet_subscriptions', {
          id: '#' + (303 + (JSON.parse(localStorage.getItem('racquet_subscriptions'))?.length || 0)),
          client: subData.fullname,
          phone: subData.phone,
          email: subData.email,
          type: subNames[subData.subscription_type] || subData.subscription_type,
          callTime: callNames[subData.call_time] || subData.call_time,
          status: 'Очікує',
        });

        subForm.reset();
        document.getElementById('subscription-modal-step1').hidePopover();
        const step2 = document.getElementById('subscription-modal-step2');
        step2.querySelector('.success-message').textContent = t('success_sub');
        step2.showPopover();
      }
    });
  }

  // 3. Форма «Заняття у дитячій групі» (kids_tennis.html)
  const kidsForm = document.getElementById('kids-tennis-form');
  if (kidsForm) {
    kidsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(kidsForm)) {
        const kidsData = Object.fromEntries(new FormData(kidsForm).entries());

        console.log('=== Дані форми «Заняття у дитячій групі» ===');
        console.table(kidsData);

        saveRequestToStorage('racquet_kids', {
          id: '#' + (203 + (JSON.parse(localStorage.getItem('racquet_kids'))?.length || 0)),
          parent: kidsData.fullname,
          phone: kidsData.phone,
          email: kidsData.email,
          wishes: kidsData.wishes,
          status: 'Очікує',
        });

        kidsForm.reset();

        document.getElementById('kids-group-modal-step1').hidePopover();
        const step2 = document.getElementById('kids-group-modal-step2');
        step2.querySelector('.success-message').textContent = t('success_kids');
        step2.showPopover();
      }
    });
  }
}

/**
- Вивід заявок у таблицях адмін-панелі (admin_dashboard.html)
- із сортуванням від новіших до старіших та згортанням довгих списків
 */
function initAdminDashboard() {
  const formatDateTime = (dt) => {
    if (!dt) return '';
    return dt.replace(/(\d{4})-(\d{2})-(\d{2})/, '$3.$2.$1');
  };

  const getStatusClass = (status) => {
    if (status === 'Підтверджено') return 'status-confirmed';
    if (status === 'Скасовано') return 'status-cancelled';
    return 'status-pending';
  };

  function renderSortedAndCollapsibleTable(tbody, items, storageKey, buildRowCells, maxVisible = 3) {
    if (!tbody) return;

    items.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.storageKey = storageKey;
      row.dataset.itemId = item.id;
      row.innerHTML = buildRowCells(item);
      tbody.prepend(row);
    });

    const allRows = Array.from(tbody.querySelectorAll('tr'));
    if (allRows.length <= maxVisible) return;

    let isCollapsed = true;

    const applyVisibility = () => {
      allRows.forEach((row, index) => {
        row.style.display = isCollapsed && index >= maxVisible ? 'none' : '';
      });
    };

    applyVisibility();

    const tableWrapper = tbody.closest('.table-responsive');
    if (tableWrapper) {
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'btn-secondary btn-sm table-toggle-btn';
      toggleBtn.textContent = `${t('btn_show_all')} (${allRows.length})`;
      toggleBtn.style.display = 'block';
      toggleBtn.style.margin = '12px auto 0';

      toggleBtn.addEventListener('click', () => {
        isCollapsed = !isCollapsed;
        applyVisibility();
        toggleBtn.textContent = isCollapsed
          ? `${t('btn_show_all')} (${allRows.length})`
          : t('btn_collapse');
      });

      tableWrapper.insertAdjacentElement('afterend', toggleBtn);
    }
  }

  const bookingsBody = document.getElementById('bookings-table-body');
  if (bookingsBody) {
    const bookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];
    renderSortedAndCollapsibleTable(
      bookingsBody,
      bookings,
      'racquet_bookings',
      (item) => `
        <td>${item.id}</td>
        <td>${item.client}</td>
        <td>${item.phone}</td>
        <td>${item.court}</td>
        <td>${formatDateTime(item.datetime)}</td>
        <td>${item.trainer}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${item.status}</span></td>
        <td>
          <button type="button" class="btn-primary-purple btn-sm">${t('btn_confirm')}</button>
          <button type="button" class="btn-danger btn-sm">${t('btn_cancel')}</button>
        </td>
      `
    );
  }

  const kidsBody = document.getElementById('kids-table-body');
  if (kidsBody) {
    const kidsRequests = JSON.parse(localStorage.getItem('racquet_kids')) || [];
    renderSortedAndCollapsibleTable(
      kidsBody,
      kidsRequests,
      'racquet_kids',
      (item) => `
        <td>${item.id}</td>
        <td>${item.parent}</td>
        <td>${item.phone}</td>
        <td>${item.email}</td>
        <td>${item.wishes}</td>
        <td>—</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${item.status}</span></td>
        <td>
          <button type="button" class="btn-primary-purple btn-sm">${t('btn_confirm')}</button>
          <button type="button" class="btn-danger btn-sm">${t('btn_cancel')}</button>
        </td>
      `
    );
  }

  const subsBody = document.getElementById('subscriptions-table-body');
  if (subsBody) {
    const subs = JSON.parse(localStorage.getItem('racquet_subscriptions')) || [];
    renderSortedAndCollapsibleTable(
      subsBody,
      subs,
      'racquet_subscriptions',
      (item) => `
        <td>${item.id}</td>
        <td>${item.client}</td>
        <td>${item.phone}</td>
        <td>${item.email}</td>
        <td>${item.type}</td>
        <td>${item.callTime}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${item.status}</span></td>
        <td>
          <button type="button" class="btn-primary-purple btn-sm">${t('btn_confirm')}</button>
          <button type="button" class="btn-danger btn-sm">${t('btn_cancel')}</button>
        </td>
      `
    );
  }

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn || !btn.closest('.admin-table')) return;

    const text = btn.textContent.trim();
    if (text === 'Підтвердити' || text === 'Скасувати' || text === 'Confirm' || text === 'Cancel') {
      const row = btn.closest('tr');
      const badge = row?.querySelector('.status-badge');
      const isConfirm = text === 'Підтвердити' || text === 'Confirm';
      const newStatus = isConfirm ? 'Підтверджено' : 'Скасовано';

      if (badge) {
        badge.textContent = newStatus;
        badge.className = isConfirm
          ? 'status-badge status-confirmed'
          : 'status-badge status-cancelled';
      }

      const { storageKey, itemId } = row.dataset;
      if (storageKey && itemId) {
        const list = JSON.parse(localStorage.getItem(storageKey)) || [];
        const updatedList = list.map((entry) =>
          entry.id === itemId ? { ...entry, status: newStatus } : entry
        );
        localStorage.setItem(storageKey, JSON.stringify(updatedList));
      }
    }
  });
}

const THEME_STORAGE_KEY = 'racquet_theme';
const FONT_SCALE_STORAGE_KEY = 'racquet_font_scale';

applySavedTheme();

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
    console.warn('LocalStorage недоступний:', error);
  }
}

function applySavedTheme() {
  const isDark = readStorage(THEME_STORAGE_KEY) === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  updateThemeButton(isDark);
}

function updateThemeButton(isDark) {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.setAttribute('aria-pressed', String(isDark));
  button.title = isDark ? t('theme_to_light') : t('theme_to_dark');

  const icon = button.querySelector('.theme-toggle-icon');
  if (icon) icon.textContent = isDark ? '☀' : '☾';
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
    if (event.key === THEME_STORAGE_KEY) applySavedTheme();
  });
}

function initNavHover() {
  const navLinks = document.querySelectorAll('.main-nav a');

  navLinks.forEach((link) => {
    const addHighlight = () => link.classList.add('nav-hover');
    const removeHighlight = () => link.classList.remove('nav-hover');

    link.addEventListener('mouseenter', addHighlight);
    link.addEventListener('mouseleave', removeHighlight);
    link.addEventListener('focus', addHighlight);
    link.addEventListener('blur', removeHighlight);
  });
}

function initFontSizeKeys() {
  const minScale = 0.8;
  const maxScale = 1.5;
  const step = 0.1;
  const textSelector = [
    'main h1', 'main h2', 'main h3', 'main h4', 'main p', 'main li', 'main a',
    'main span', 'main label', 'main summary', 'main th', 'main td', 'main button',
    '.modal-window h2', '.modal-window h3', '.modal-window p', '.modal-window label',
    '.modal-window button', 'footer p', 'footer a',
  ].join(', ');

  let currentScale = parseFloat(readStorage(FONT_SCALE_STORAGE_KEY)) || 1;
  let hideIndicatorTimer = null;

  const indicator = document.createElement('div');
  indicator.className = 'font-size-indicator';
  indicator.setAttribute('role', 'status');
  indicator.setAttribute('aria-live', 'polite');
  document.body.append(indicator);

  function applyScale() {
    document.querySelectorAll(textSelector).forEach((element) => {
      if (!element.dataset.baseFontSize) {
        element.dataset.baseFontSize = parseFloat(getComputedStyle(element).fontSize);
      }
      if (currentScale === 1) {
        element.style.removeProperty('font-size');
      } else {
        const newSize = (element.dataset.baseFontSize * currentScale).toFixed(1);
        element.style.setProperty('font-size', `${newSize}px`, 'important');
      }
    });
  }

  function showIndicator() {
    indicator.textContent = `${t('font_size_label')}: ${Math.round(currentScale * 100)}%`;
    indicator.classList.add('visible');
    clearTimeout(hideIndicatorTimer);
    hideIndicatorTimer = setTimeout(() => indicator.classList.remove('visible'), 1500);
  }

  if (currentScale !== 1) applyScale();

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

    const target = event.target;
    if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]')) {
      return;
    }

    event.preventDefault();

    const direction = event.key === 'ArrowUp' ? 1 : -1;
    const nextScale = Math.round((currentScale + direction * step) * 10) / 10;
    currentScale = Math.min(maxScale, Math.max(minScale, nextScale));

    applyScale();
    writeStorage(FONT_SCALE_STORAGE_KEY, String(currentScale));
    showIndicator();
  });
}

function initCarousels() {
  const arrowButtons = document.querySelectorAll('.carousel-btn, .carousel-arrow');

  arrowButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const scope = button.closest('.services-block, section');
      if (!scope) return;

      const track = scope.querySelector('.trainers-track, .services-track, .carousel-track');
      if (!track || !track.firstElementChild) return;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = track.firstElementChild.getBoundingClientRect().width + gap;
      const isPrev = button.classList.contains('prev-btn') || button.classList.contains('prev');
      const isAtStart = track.scrollLeft <= 2;
      const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;

      if (!isPrev && isAtEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (isPrev && isAtStart) {
        track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: isPrev ? -step : step, behavior: 'smooth' });
      }
    });
  });
}

function initBurgerAutoClose() {
  const navToggle = document.getElementById('nav-toggle');
  if (!navToggle) return;

  document.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.checked = false;
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') navToggle.checked = false;
  });

  document.addEventListener('click', (event) => {
    if (!navToggle.checked) return;
    if (event.target.closest('.main-nav, .burger, .nav-toggle')) return;
    navToggle.checked = false;
  });
}

/**
 * Управління новинами: публікація та видалення в адмін-панелі + вивід на news.html
 */
const NEWS_STORAGE_KEY = 'racquet_custom_news';
const HIDDEN_STATIC_NEWS_KEY = 'racquet_hidden_static_news';

function initNewsManagement() {
  const staticNewsMeta = [
    { id: '1', title: 'Любительський турнір з тенісу', date: '2025-07-22', image: 'images/news1.jpg' },
    { id: '2', title: 'Оновлення хард-покриття', date: '2025-04-04', image: 'images/news2.jpg' },
    { id: '3', title: 'Набір у дитячі секції', date: '2025-10-15', image: 'images/news3.jpg' },
    { id: '4', title: 'Майстер-клас від старшого тренера', date: '2025-08-12', image: 'images/news4.jpg' },
    { id: '5', title: 'Тестування топових ракеток', date: '2025-06-22', image: 'images/news5.jpg' },
    { id: '6', title: 'Нічний турнір з тенісу', date: '2025-12-18', image: 'images/news6.jpg' },
  ];

  function getCustomNews() {
    try {
      return JSON.parse(localStorage.getItem(NEWS_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCustomNews(list) {
    localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(list));
  }

  function getHiddenStaticIds() {
    try {
      return JSON.parse(localStorage.getItem(HIDDEN_STATIC_NEWS_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveHiddenStaticIds(ids) {
    localStorage.setItem(HIDDEN_STATIC_NEWS_KEY, JSON.stringify(ids));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatNewsDate(isoDate) {
    if (!isoDate) return '';
    const dateObj = new Date(isoDate + 'T00:00:00');
    if (Number.isNaN(dateObj.getTime())) return isoDate;
    const lang = getCurrentLang();
    if (lang === 'en') {
      return dateObj.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    }
    return dateObj.toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  // Стиснення завантаженого зображення перед збереженням у localStorage
  function compressImageToDataUrl(file) {
    return new Promise((resolve) => {
      if (!file) {
        resolve('images/news1.jpg');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxWidth = 800;
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.onerror = () => resolve('images/news1.jpg');
        img.src = e.target.result;
      };
      reader.onerror = () => resolve('images/news1.jpg');
      reader.readAsDataURL(file);
    });
  }

  // 1. Рендер на сторінці новин (news.html)
  const newsGrid = document.querySelector('.news-grid');
  if (newsGrid) {
    const hiddenIds = getHiddenStaticIds();
    hiddenIds.forEach((staticId) => {
      const btn = newsGrid.querySelector(`[popovertarget="news-modal-${staticId}"]`);
      const card = btn?.closest('.news-card');
      if (card) card.remove();
      const modal = document.getElementById(`news-modal-${staticId}`);
      if (modal) modal.remove();
    });

    const customNews = getCustomNews();
    // Виводимо нові новини на початку стрічки
    [...customNews].reverse().forEach((item) => {
      const modalId = `news-modal-custom-${item.id}`;
      const formattedDate = formatNewsDate(item.date);

      const article = document.createElement('article');
      article.className = 'news-card';
      article.dataset.customNewsId = item.id;
      article.innerHTML = `
        <div class="news-thumb">
          <img src="${item.image}" alt="${escapeHtml(item.title)}">
        </div>
        <div class="news-content">
          <time datetime="${escapeHtml(item.date)}" class="news-date">${escapeHtml(formattedDate)}</time>
          <h3>${escapeHtml(item.title)}</h3>
          <p class="news-excerpt">${escapeHtml(item.excerpt)}</p>
          <button type="button" class="btn-news-more" popovertarget="${modalId}" data-i18n="btn_details">${t('btn_details')}</button>
        </div>
      `;
      newsGrid.prepend(article);

      const paragraphsHtml = escapeHtml(item.fullText)
        .split(/\n+/)
        .filter(Boolean)
        .map((p) => `<p>${p}</p>`)
        .join('');

      const modal = document.createElement('div');
      modal.id = modalId;
      modal.setAttribute('popover', '');
      modal.className = 'modal-window news-modal-window';
      modal.innerHTML = `
        <button type="button" class="modal-close-btn" popovertarget="${modalId}" popovertargetaction="hide" aria-label="Закрити вікно">&times;</button>
        <div class="news-modal-content">
          <time datetime="${escapeHtml(item.date)}" class="news-date">${escapeHtml(formattedDate)}</time>
          <h2>${escapeHtml(item.title)}</h2>
          <p><img src="${item.image}" alt="${escapeHtml(item.title)}"></p>
          <div class="news-full-body">
            ${paragraphsHtml}
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    });
  }

  // 2. Таблиця та форма новин в адмін-панелі (admin_dashboard.html)
  const adminNewsTableBody = document.getElementById('admin-news-table-body');
  const adminNewsForm = document.getElementById('admin-news-form');

  function renderAdminNewsTable() {
    if (!adminNewsTableBody) return;
    adminNewsTableBody.innerHTML = '';

    const customNews = getCustomNews();
    const hiddenStatic = getHiddenStaticIds();

    // Спочатку нові додані новини
    [...customNews].reverse().forEach((item) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img src="${item.image}" alt="" style="width: 64px; height: 44px; object-fit: cover; border-radius: 4px;"></td>
        <td>${escapeHtml(item.title)}</td>
        <td>${escapeHtml(formatNewsDate(item.date))}</td>
        <td>
          <button type="button" class="btn-danger btn-sm" data-delete-custom-news="${item.id}">Видалити</button>
        </td>
      `;
      adminNewsTableBody.appendChild(tr);
    });

    // Потім базові новини сайту (які ще не видалені)
    staticNewsMeta
      .filter((item) => !hiddenStatic.includes(item.id))
      .forEach((item) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><img src="${item.image}" alt="" style="width: 64px; height: 44px; object-fit: cover; border-radius: 4px;"></td>
          <td>${escapeHtml(item.title)}</td>
          <td>${escapeHtml(formatNewsDate(item.date))}</td>
          <td>
            <button type="button" class="btn-danger btn-sm" data-delete-static-news="${item.id}">Видалити</button>
          </td>
        `;
        adminNewsTableBody.appendChild(tr);
      });
  }

  if (adminNewsTableBody) {
    renderAdminNewsTable();

    adminNewsTableBody.addEventListener('click', (event) => {
      const customBtn = event.target.closest('[data-delete-custom-news]');
      if (customBtn) {
        const idToDelete = customBtn.getAttribute('data-delete-custom-news');
        const updated = getCustomNews().filter((item) => item.id !== idToDelete);
        saveCustomNews(updated);
        renderAdminNewsTable();
        return;
      }

      const staticBtn = event.target.closest('[data-delete-static-news]');
      if (staticBtn) {
        const staticId = staticBtn.getAttribute('data-delete-static-news');
        const hidden = getHiddenStaticIds();
        if (!hidden.includes(staticId)) {
          hidden.push(staticId);
          saveHiddenStaticIds(hidden);
        }
        renderAdminNewsTable();
      }
    });
  }

  if (adminNewsForm) {
    const dateInput = adminNewsForm.querySelector('#news-date');
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().slice(0, 10);
    }

    adminNewsForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const statusEl = document.getElementById('admin-news-status');
      const titleInput = adminNewsForm.querySelector('#news-title');
      const dateInputEl = adminNewsForm.querySelector('#news-date');
      const excerptInput = adminNewsForm.querySelector('#news-excerpt');
      const fullTextInput = adminNewsForm.querySelector('#news-full');
      const fileInput = adminNewsForm.querySelector('#news-image');

      const requiredFields = [titleInput, dateInputEl, excerptInput, fullTextInput];
      let hasEmpty = false;

      requiredFields.forEach((field) => {
        if (!field) return;
        field.classList.remove('input-error');
        if (!field.value.trim()) {
          field.classList.add('input-error');
          hasEmpty = true;
        }
      });

      if (hasEmpty) {
        if (statusEl) {
          statusEl.style.color = '#d93025';
          statusEl.textContent = 'Будь ласка, заповніть заголовок, дату, анонс та повний текст.';
        }
        return;
      }

      const title = titleInput.value.trim();
      const date = dateInputEl.value;
      const excerpt = excerptInput.value.trim();
      const fullText = fullTextInput.value.trim();
      const file = fileInput?.files?.[0] || null;

      try {
        const imageDataUrl = await compressImageToDataUrl(file);
        const list = getCustomNews();
        list.push({
          id: String(Date.now()),
          title,
          date,
          image: imageDataUrl,
          excerpt,
          fullText,
        });
        saveCustomNews(list);

        adminNewsForm.reset();
        if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
        renderAdminNewsTable();

        if (statusEl) {
          statusEl.style.color = '#1e7e34';
          statusEl.textContent = 'Новину успішно опубліковано на сайті!';
        }
      } catch (err) {
        if (statusEl) {
          statusEl.style.color = '#d93025';
          statusEl.textContent = 'Не вдалося зберегти новину (спробуйте менше зображення).';
        }
      }
    });
  }
}
