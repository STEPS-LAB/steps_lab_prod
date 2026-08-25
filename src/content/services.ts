import type { AiBoundary, ApproachStep, Service, SpeedReason, StackItem } from '@/content/types'

export const services: Service[] = [
  {
    slug: 'web-development',
    order: 1,
    title: { uk: 'Сайти для бізнесу', en: 'Websites for business' },
    tagline: {
      uk: 'Сайт, який швидко відкривається, зрозумілий людині й приводить клієнтів із пошуку',
      en: 'A site that opens fast, makes sense to a human, and brings customers from search',
    },
    summary: {
      uk: 'Сайт компанії, сторінка продукту або лендинг під рекламу. Робимо так, щоб відвідувач не чекав завантаження, одразу розумів, що ви пропонуєте, і мав очевидний спосіб залишити заявку.',
      en: 'A company site, a product page, or a landing page for ads. We make sure the visitor never waits for it to load, immediately understands what you offer, and has an obvious way to get in touch.',
    },
    priceFrom: '$2 400',
    timeline: { uk: '2–4 тижні', en: '2–4 weeks' },
    deliverables: {
      uk: [
        'Сайт, що однаково зручний на телефоні, планшеті й компʼютері',
        'Швидке завантаження навіть на слабкому мобільному інтернеті — перевіряємо на справжніх телефонах',
        'Сторінки, які правильно розуміє Google: заголовки, карта сайту, мовні версії',
        'Зрозумілий шлях до заявки на кожній сторінці, а не тільки на «Контактах»',
        'Сайт і всі доступи лишаються вашими, з інструкцією для наступного підрядника',
      ],
      en: [
        'A site that works equally well on a phone, a tablet and a computer',
        'Fast loading even on a weak mobile connection — verified on real phones',
        'Pages Google reads correctly: headings, sitemap, language versions',
        'A clear route to an enquiry on every page, not only on "Contacts"',
        'The site and all credentials stay yours, with a handover guide for whoever comes next',
      ],
    },
    goodFor: {
      uk: [
        'Компаніям, чий сайт зробили давно і його вже соромно показувати',
        'Тим, хто платить за рекламу, але заявок з неї мало',
        'Бізнесам, які виходять на новий ринок або іншу мову',
      ],
      en: [
        'Companies whose site was built long ago and is now embarrassing to show',
        'Anyone paying for ads but getting few enquiries from them',
        'Businesses entering a new market or a new language',
      ],
    },
    process: [
      {
        title: { uk: 'Розбір і структура', en: 'Review and structure' },
        text: {
          uk: 'Дивимось, що є зараз, звідки приходять люди і де вони зупиняються. На виході — список сторінок, де для кожної зрозуміло, навіщо вона потрібна.',
          en: 'We look at what exists now, where people come from and where they stop. The output is a list of pages where each one has a clear reason to exist.',
        },
      },
      {
        title: { uk: 'Дизайн', en: 'Design' },
        text: {
          uk: 'Показуємо, як усе виглядатиме, до того як писати код. Правки на цьому етапі безкоштовні й швидкі.',
          en: 'We show you how everything will look before any code is written. Changes at this stage are quick and free.',
        },
      },
      {
        title: { uk: 'Розробка', en: 'Build' },
        text: {
          uk: 'Кожні кілька днів надсилаємо посилання, де ви клікаєте по справжньому сайту. Не звіт «готово на 60%», а сайт, який можна відкрити.',
          en: 'Every few days we send a link where you click through the real site. Not a "60% done" report — a site you can open.',
        },
      },
      {
        title: { uk: 'Запуск і передача', en: 'Launch and handover' },
        text: {
          uk: 'Переносимо старі адреси, щоб не втратити позиції в пошуку, віддаємо доступи й інструкцію. Місяць підтримки вже в ціні.',
          en: 'We carry over old addresses so search rankings survive, hand over the credentials and a guide. One month of support is included.',
        },
      },
    ],
    seo: {
      title: { uk: 'Розробка сайтів для бізнесу', en: 'Website development for business' },
      description: {
        uk: 'Сайти компаній, сторінки продуктів і лендинги: швидке завантаження на мобільному, зрозумілий шлях до заявки, правильна робота з пошуком. Від $2 400, 2–4 тижні.',
        en: 'Company sites, product pages and landings: fast on mobile, a clear route to an enquiry, and search handled properly. From $2,400, 2–4 weeks.',
      },
    },
  },
  {
    slug: 'web-apps',
    order: 2,
    title: { uk: 'Внутрішні системи для команди', en: 'Internal systems for your team' },
    tagline: {
      uk: 'Коли робота тримається на таблицях, чатах і памʼяті одного співробітника',
      en: 'When the work runs on spreadsheets, chats and one person’s memory',
    },
    summary: {
      uk: 'Система, у якій щодня працює ваша команда: замовлення, склад, клієнти, заявки. Замість десятка таблиць і листування — одне місце, де видно, хто що зробив і що відбувається зараз.',
      en: 'The system your team works in every day: orders, stock, customers, enquiries. Instead of a dozen spreadsheets and email threads — one place where you can see who did what and what is happening now.',
    },
    priceFrom: '$4 800',
    timeline: { uk: '4–8 тижнів', en: '4–8 weeks' },
    deliverables: {
      uk: [
        'Розділення прав: кожен співробітник бачить те, що йому потрібно, і не бачить зайвого',
        'Історія змін — завжди видно, хто і коли щось виправив, і можна повернути як було',
        'Звʼязок із програмами, якими ви вже користуєтесь: облік, CRM, пошта',
        'Захищений вхід із захистом від підбору пароля',
        'Інструкція для вашого адміністратора звичайною мовою',
      ],
      en: [
        'Separated permissions: each person sees what they need and nothing extra',
        'A change history — you always see who changed what and when, and you can roll it back',
        'A link-up with the tools you already use: accounting, CRM, email',
        'A protected login with defence against password guessing',
        'A guide for your administrator, written in plain language',
      ],
    },
    goodFor: {
      uk: [
        'Командам, які досі живуть у таблицях і чатах',
        'Бізнесам, чиї процеси не вкладаються в готові програми',
        'Компаніям, які не хочуть тримати свої дані в чужому сервісі',
      ],
      en: [
        'Teams still living in spreadsheets and chat threads',
        'Businesses whose processes do not fit any off-the-shelf tool',
        'Companies that would rather not keep their data in someone else’s service',
      ],
    },
    process: [
      {
        title: { uk: 'Дивимось, як працює команда', en: 'We watch how the team works' },
        text: {
          uk: 'Сідаємо поруч із тими, хто робить цю роботу руками. Автоматизуємо те, що відбувається насправді, а не те, що написано в регламенті.',
          en: 'We sit with the people who do the work by hand, and automate what actually happens rather than what the procedure says.',
        },
      },
      {
        title: { uk: 'Домовляємось про права доступу', en: 'We agree who sees what' },
        text: {
          uk: 'Хто що бачить і хто що може змінювати — вирішуємо до початку розробки. Додавати це потім у рази дорожче.',
          en: 'Who sees what and who can change what is decided before development starts. Adding it later costs several times more.',
        },
      },
      {
        title: { uk: 'Віддаємо частинами', en: 'We deliver in pieces' },
        text: {
          uk: 'Щотижня ваша команда отримує робочу частину системи і може почати нею користуватись, не чекаючи всього.',
          en: 'Every week your team gets a working part of the system and can start using it without waiting for the rest.',
        },
      },
      {
        title: { uk: 'Переходимо зі старого', en: 'We move you off the old way' },
        text: {
          uk: 'Переносимо дані, навчаємо команду і якийсь час працюємо паралельно зі старим способом, щоб нічого не загубилось.',
          en: 'We migrate the data, train the team, and run alongside the old way for a while so nothing gets lost.',
        },
      },
    ],
    seo: {
      title: {
        uk: 'Внутрішні системи та адмін-панелі для бізнесу',
        en: 'Internal systems and admin panels for business',
      },
      description: {
        uk: 'Система під ваші процеси замість десятка таблиць: права доступу, історія змін, звʼязок з обліком і CRM, перенесення даних і навчання команди.',
        en: 'A system built around your processes instead of a dozen spreadsheets: permissions, change history, links to accounting and CRM, data migration and team training.',
      },
    },
  },
  {
    slug: 'performance-seo',
    order: 3,
    title: { uk: 'Прискорення сайту', en: 'Making a site faster' },
    tagline: {
      uk: 'Коли сайт є, але він повільний і його не видно в пошуку',
      en: 'When the site exists but it is slow and invisible in search',
    },
    summary: {
      uk: 'Не переробляємо все з нуля, а знаходимо і виправляємо конкретні причини, чому сайт довго відкривається і чому Google показує його нижче за конкурентів. З планом робіт і повторним заміром.',
      en: 'We do not rebuild everything — we find and fix the specific reasons the site is slow to open and why Google ranks it below competitors. With a work plan and a follow-up measurement.',
    },
    priceFrom: '$1 200',
    timeline: { uk: '1–2 тижні', en: '1–2 weeks' },
    deliverables: {
      uk: [
        'Список проблем, відсортований за принципом «що дасть найбільше за найменші гроші»',
        'Виправлення того, через що сайт довго відкривається на телефоні',
        'Прибирання причин, через які частина сторінок не потрапляє в Google',
        'Порядок у мовних версіях, якщо сайт не одномовний',
        'Повторний замір через місяць — щоб було видно, за що ви заплатили',
      ],
      en: [
        'A list of problems sorted by "most result for least money"',
        'Fixes for whatever makes the site slow to open on a phone',
        'Removing the reasons some pages never reach Google',
        'Order in the language versions, if the site is not monolingual',
        'A follow-up measurement a month later — so you can see what you paid for',
      ],
    },
    goodFor: {
      uk: [
        'Сайтам, які довго відкриваються з телефона',
        'Тим, у кого частина сторінок не показується в Google',
        'Сайтам кількома мовами, де версії плутаються між собою',
      ],
      en: [
        'Sites that take a long time to open on a phone',
        'Anyone whose pages do not show up in Google',
        'Multi-language sites where the versions get mixed up',
      ],
    },
    process: [
      {
        title: { uk: 'Міряємо', en: 'We measure' },
        text: {
          uk: 'Дивимось на реальних відвідувачів і реальні телефони, а не на разову перевірку в ідеальних умовах.',
          en: 'We look at real visitors on real phones, not a one-off check in ideal conditions.',
        },
      },
      {
        title: { uk: 'Складаємо план', en: 'We plan' },
        text: {
          uk: 'Список правок, де вгорі — те, що коштує мало, а дає багато. Ви бачите ціну кожного пункту й вирішуєте самі.',
          en: 'A fix list with the cheap, high-impact items at the top. You see the cost of each and decide yourself.',
        },
      },
      {
        title: { uk: 'Виправляємо', en: 'We fix' },
        text: {
          uk: 'Робимо самі або передаємо вашим розробникам детальний опис кожної правки — як вам зручніше.',
          en: 'We do the work, or hand your developers a detailed description of every change — whichever suits you.',
        },
      },
      {
        title: { uk: 'Перевіряємо результат', en: 'We verify the result' },
        text: {
          uk: 'Через місяць міряємо ще раз і показуємо звіт: що змінилось і на скільки.',
          en: 'A month later we measure again and show a report of what moved and by how much.',
        },
      },
    ],
    seo: {
      title: { uk: 'Прискорення сайту та видимість у Google', en: 'Site speed and Google visibility' },
      description: {
        uk: 'Знаходимо, чому сайт повільно відкривається і чому його погано видно в пошуку. План правок за принципом «максимум результату за мінімум грошей» і повторний замір через місяць.',
        en: 'We find out why a site is slow and why search barely sees it. A fix plan ordered by most result for least money, and a follow-up measurement a month later.',
      },
    },
  },
  {
    slug: 'support',
    order: 4,
    title: { uk: 'Підтримка після запуску', en: 'Support after launch' },
    tagline: {
      uk: 'Щоб сайт розвивався, а не застигав у тому вигляді, у якому його здали',
      en: 'So the site keeps developing instead of freezing the day it was handed over',
    },
    summary: {
      uk: 'Фіксована кількість годин щомісяця на правки, нові розділи й технічне обслуговування. Ви не шукаєте виконавця під кожну дрібницю і завжди знаєте, куди пішов час.',
      en: 'A fixed number of hours each month for changes, new sections and upkeep. You stop hunting for someone to do every small thing, and you always know where the time went.',
    },
    priceFrom: '$400 / міс',
    timeline: { uk: 'Помісячно, без довгих договорів', en: 'Monthly, no long contracts' },
    deliverables: {
      uk: [
        'Погоджена кількість годин; невикористані переходять на наступний місяць',
        'Оновлення безпеки, щоб сайт не зламали і не підмінили на ньому вміст',
        'Стежимо, щоб сайт був доступний і не почав гальмувати',
        'Резервні копії, які ми регулярно перевіряємо, реально відновлюючи їх',
        'Наприкінці місяця — звіт: що зроблено і скільки часу це зайняло',
      ],
      en: [
        'An agreed number of hours; unused ones carry over to next month',
        'Security updates, so nobody breaks in or replaces what is on the site',
        'We watch that the site stays up and does not start slowing down',
        'Backups we test regularly by actually restoring them',
        'A monthly report: what was done and how long it took',
      ],
    },
    goodFor: {
      uk: [
        'Компаніям без власного технічного спеціаліста',
        'Сайтам, де регулярно щось змінюється',
        'Тим, кому важливо знати, що завжди є до кого звернутись',
      ],
      en: [
        'Companies without an in-house technical person',
        'Sites where something changes regularly',
        'Anyone who needs to know there is always someone to call',
      ],
    },
    process: [
      {
        title: { uk: 'Приймаємо проєкт', en: 'We take the project on' },
        text: {
          uk: 'Розбираємось, як усе влаштовано, і чесно кажемо про ризики — навіть якщо сайт робили не ми.',
          en: 'We work out how everything is set up and tell you honestly about the risks — even if we did not build it.',
        },
      },
      {
        title: { uk: 'Спільний список задач', en: 'A shared task list' },
        text: {
          uk: 'Ви бачите, що в роботі, що далі й скільки кожна задача займе. Нічого не губиться в листуванні.',
          en: 'You see what is in progress, what is next and how long each task takes. Nothing gets lost in email.',
        },
      },
      {
        title: { uk: 'Оновлення раз на два тижні', en: 'Updates every two weeks' },
        text: {
          uk: 'За розкладом, а не «коли назбирається». Так зміни доходять до сайту передбачувано.',
          en: 'On a schedule, not "when enough piles up". Changes reach the site predictably.',
        },
      },
      {
        title: { uk: 'Звіт наприкінці місяця', en: 'A report at month end' },
        text: {
          uk: 'Куди пішли години і що з цього вийшло — без технічних термінів, які треба розшифровувати.',
          en: 'Where the hours went and what came of them — with no jargon to decode.',
        },
      },
    ],
    seo: {
      title: { uk: 'Підтримка сайту щомісяця', en: 'Monthly website support' },
      description: {
        uk: 'Фіксовані години щомісяця на правки й обслуговування: оновлення безпеки, перевірені резервні копії, контроль доступності та зрозумілий звіт про кожну годину.',
        en: 'Fixed monthly hours for changes and upkeep: security updates, tested backups, uptime monitoring and a plain-language report on every hour.',
      },
    },
  },
]

export const approachSteps: ApproachStep[] = [
  {
    id: 'discovery',
    title: { uk: 'Розмова про задачу', en: 'A conversation about the problem' },
    text: {
      uk: 'Одна-дві розмови з вами і з тими, хто працюватиме з результатом. Нам треба зрозуміти, за що вам платять клієнти й де ви зараз їх втрачаєте — до того, як хтось намалює перший екран.',
      en: 'One or two conversations with you and with the people who will use the result. We need to understand what your customers pay you for and where you are losing them — before anyone draws a screen.',
    },
    artifact: {
      uk: 'Документ на 2–3 сторінки: що робимо, чого не робимо і як зрозуміємо, що вийшло',
      en: 'A 2–3 page document: what we do, what we do not, and how we will know it worked',
    },
    duration: { uk: '1–2 дні', en: '1–2 days' },
  },
  {
    id: 'plan',
    title: { uk: 'План і кошторис', en: 'A plan and a price' },
    text: {
      uk: 'Показуємо, з яких сторінок або розділів усе складатиметься, скільки коштує кожен етап і в якому порядку їх робити. Тут ще дешево передумати — і ми прямо кажемо, що можна не робити взагалі, навіть якщо це зменшує наш рахунок.',
      en: 'We show what the pages or sections will be, what each stage costs and in what order to do them. Changing your mind is still cheap here — and we say plainly what you can skip entirely, even when that shrinks our invoice.',
    },
    artifact: {
      uk: 'Структура проєкту й кошторис, розбитий на етапи',
      en: 'The project structure and a stage-by-stage budget',
    },
    duration: { uk: '2–3 дні', en: '2–3 days' },
  },
  {
    id: 'design',
    title: { uk: 'Дизайн', en: 'Design' },
    text: {
      uk: 'Показуємо, як усе виглядатиме, до того як написано хоч рядок коду. На цьому етапі правки безкоштовні й швидкі — далі кожна зміна коштує дорожче.',
      en: 'We show how everything will look before a single line of code exists. At this stage changes are free and fast — after it, every change costs more.',
    },
    artifact: {
      uk: 'Готові макети головних сторінок, які можна показати колегам',
      en: 'Finished layouts of the key pages, ready to show colleagues',
    },
    duration: { uk: '3–7 днів', en: '3–7 days' },
  },
  {
    id: 'build',
    title: { uk: 'Розробка', en: 'Build' },
    text: {
      uk: 'Кожні кілька днів надсилаємо посилання, за яким ви відкриваєте справжній сайт і клікаєте по ньому самі. Не звіт «готово на 60%», а робоча версія, яку можна показати команді.',
      en: 'Every few days we send a link where you open the real site and click through it yourself. Not a "60% complete" report — a working version you can show your team.',
    },
    artifact: {
      uk: 'Посилання на робочу версію, оновлюється кілька разів на тиждень',
      en: 'A link to a working version, updated several times a week',
    },
    duration: { uk: '1–5 тижнів', en: '1–5 weeks' },
  },
  {
    id: 'launch',
    title: { uk: 'Запуск', en: 'Launch' },
    text: {
      uk: 'Переносимо всі старі адреси, щоб не втратити позиції в пошуку й відвідувачів, перевіряємо роботу на реальних телефонах і готуємо план, як швидко повернути все назад, якщо щось піде не так.',
      en: 'We carry over every old address so search rankings and visitors survive, check everything on real phones, and prepare a plan to roll it all back quickly if something goes wrong.',
    },
    artifact: {
      uk: 'Перевірений чеклист запуску і план відкату',
      en: 'A signed-off launch checklist and a rollback plan',
    },
    duration: { uk: '1–2 дні', en: '1–2 days' },
  },
  {
    id: 'after',
    title: { uk: 'Місяць після запуску', en: 'The month after launch' },
    text: {
      uk: 'Місяць підтримки вже входить у вартість проєкту. Через 30 днів дивимось на цифри й чесно кажемо, що спрацювало, а що варто змінити далі.',
      en: 'One month of support is already in the project price. After 30 days we look at the numbers and tell you honestly what worked and what is worth changing next.',
    },
    artifact: {
      uk: 'Звіт із цифрами до і після та список наступних кроків',
      en: 'A before-and-after report with the numbers, plus a list of next steps',
    },
    duration: { uk: '30 днів', en: '30 days' },
  },
]

/**
 * Why a project ships in weeks.
 *
 * Three reasons on purpose. If AI were the only explanation it would read as a
 * gimmick — and invite the obvious reply, "then I'll do it myself with ChatGPT".
 * As one lever among three it reads as how the work is organised.
 */
export const speedReasons: SpeedReason[] = [
  {
    title: { uk: 'Ріжемо обсяг до старту', en: 'We cut the scope before starting' },
    text: {
      uk: 'Найдовше робиться те, що робити не треба було. Перед початком ми проходимо список разом із вами і залишаємо те, без чого не запуститись. Решта не зникає — вона лягає в план із датами.',
      en: 'The longest part of any project is the part that did not need building. Before we start we go through the list with you and keep only what you cannot launch without. The rest is not dropped — it goes into a plan with dates.',
    },
  },
  {
    title: { uk: 'Не пишемо фундамент щоразу заново', en: 'We do not rebuild the foundation each time' },
    text: {
      uk: 'Каталог, кошик, форми, адмін-панель, права доступу — у нас є власна перевірена база, яка вже написана й працює на інших проєктах. Час іде на вашу специфіку, а не на те, що й так однакове у всіх.',
      en: 'Catalogue, basket, forms, admin panel, permissions — we have our own tested base that already runs on other projects. Time goes into what is specific to you, not into what is the same everywhere.',
    },
  },
  {
    title: { uk: 'AI забирає рутину', en: 'AI takes the routine off our hands' },
    text: {
      uk: 'Чернетки коду, типова розмітка, тести, перенесення даних зі старих таблиць. Те, що раніше займало дні механічної роботи, тепер займає години — і саме ці години ви не оплачуєте.',
      en: 'Draft code, boilerplate markup, tests, migrating data out of old spreadsheets. What used to take days of mechanical work now takes hours — and those are the hours you are not paying for.',
    },
  },
]

/** The explicit boundary. Read this before rewriting any of it. */
export const aiBoundary: AiBoundary = {
  does: {
    uk: [
      'Чернетки коду й типову розмітку',
      'Тести, які перевіряють, що нічого не зламалось',
      'Перенесення й перетворення даних',
      'Чорнові тексти, які потім переписує людина',
    ],
    en: [
      'Draft code and boilerplate markup',
      'Tests that check nothing else broke',
      'Migrating and reshaping data',
      'First-draft copy that a person then rewrites',
    ],
  },
  never: {
    uk: [
      'Архітектуру й структуру даних',
      'Права доступу та питання безпеки',
      'Рішення, чого не робити взагалі',
      'Оцінку термінів і вартості',
    ],
    en: [
      'Architecture and data structure',
      'Permissions and security decisions',
      'Deciding what not to build at all',
      'Estimating time and cost',
    ],
  },
  control: {
    uk: 'Кожна зміна проходить перевірку людиною та автоматичні тести, перш ніж потрапити на живий сайт. Ми не публікуємо код, якого не читали.',
    en: 'Every change goes through a human review and automated tests before it reaches a live site. We do not ship code we have not read.',
  },
  accountability: {
    uk: 'І головне: якщо щось зламається — це наша відповідальність, а не «так згенерувало». Ми відповідаємо за результат, а не за інструмент.',
    en: 'And the part that matters: if something breaks, that is on us — not on "the model generated it that way". We are accountable for the result, not for the tool.',
  },
}

/**
 * The `role` here is deliberately written as a benefit rather than a job title.
 * A business owner does not need to know what Prisma is; they need to know why
 * having it means their data does not get corrupted.
 */
export const stack: StackItem[] = [
  { name: 'Next.js', role: { uk: 'Сторінки відкриваються майже миттєво', en: 'Pages open almost instantly' }, group: 'core' },
  { name: 'React', role: { uk: 'Інтерфейс реагує без перезавантажень', en: 'The interface responds without reloading' }, group: 'core' },
  { name: 'TypeScript', role: { uk: 'Менше помилок ще до релізу', en: 'Fewer bugs before anything ships' }, group: 'core' },
  { name: 'Tailwind CSS', role: { uk: 'Сайт виглядає однаково на всіх сторінках', en: 'The site looks consistent on every page' }, group: 'core' },
  { name: 'PostgreSQL', role: { uk: 'Дані не губляться й не псуються', en: 'Data does not get lost or corrupted' }, group: 'data' },
  { name: 'Redis', role: { uk: 'Витримує наплив відвідувачів', en: 'Holds up when traffic spikes' }, group: 'data' },
  { name: 'Prisma', role: { uk: 'Безпечні зміни в базі без втрати даних', en: 'Safe database changes without data loss' }, group: 'data' },
  { name: 'Docker', role: { uk: 'Сайт можна перенести на будь-який сервер', en: 'The site can move to any server' }, group: 'infra' },
  { name: 'GitHub Actions', role: { uk: 'Перевірка перед кожним оновленням сайту', en: 'A check before every update goes live' }, group: 'infra' },
  { name: 'Playwright', role: { uk: 'Перевіряє, що нічого не зламалось', en: 'Verifies nothing else broke' }, group: 'tooling' },
  { name: 'Lighthouse CI', role: { uk: 'Слідкує, щоб сайт не почав гальмувати', en: 'Watches that the site does not slow down' }, group: 'tooling' },
  { name: 'axe-core', role: { uk: 'Перевіряє зручність для людей із поганим зором', en: 'Checks usability for people with low vision' }, group: 'tooling' },
]
