import type { CaseStudy } from '@/content/types'

/**
 * Case studies.
 *
 * Every number is paired with what it was measured against. If you cannot state
 * that, the figure does not belong on the page — a bare "+340%" is marketing,
 * not evidence. Where a project has not produced business numbers yet, the case
 * says so instead of inventing them.
 */

const M = '/mockups'

export const cases: CaseStudy[] = [
  {
    slug: 'autocast',
    order: 1,
    featured: true,
    discipline: 'ecommerce',
    title: { uk: 'Autocast', en: 'Autocast' },
    tagline: {
      uk: 'Магазин на 4 605 товарів і майстерня на одному сайті — за три робочі тижні',
      en: 'A 4,605-product shop and a workshop on one site — in three working weeks',
    },
    summary: {
      uk: 'Автоелектроніка в Житомирі: продають товар і одразу його встановлюють. Зробили сайт, адмін-панель і автоматичне завантаження прайсів постачальників, щоб каталог на кілька тисяч позицій не набивали руками.',
      en: 'Car electronics in Zhytomyr: they sell the part and fit it themselves. We built the site, an admin panel, and automatic supplier price-list imports so a catalogue of several thousand items never has to be typed by hand.',
    },
    client: { uk: 'Autocast — магазин і майстерня автоелектроніки', en: 'Autocast — car electronics shop and workshop' },
    industry: { uk: 'Інтернет-магазин · Автоелектроніка', en: 'Online store · Car electronics' },
    year: '2026',
    duration: { uk: '3 робочі тижні', en: '3 working weeks' },
    liveUrl: 'https://autocast.com.ua/',
    services: {
      uk: [
        'Структура сайту й дизайн',
        'Магазин із каталогом і кошиком',
        'Розділ послуг майстерні',
        'Адмін-панель: замовлення й товари',
        'Автоматичне завантаження прайсів (XML / YML фід або Excel)',
      ],
      en: [
        'Site structure and design',
        'Shop with catalogue and basket',
        'Workshop services section',
        'Admin panel: orders and products',
        'Automatic price-list import (XML / YML feed or Excel)',
      ],
    },
    cover: {
      src: '/cases/autocast/home-hero-card.jpg',
      alt: {
        uk: 'Головна сторінка Autocast: заголовок «Автозвук, світло, електроніка» на тлі автомобіля',
        en: 'The Autocast homepage: "Car audio, lighting, electronics" over a photo of a car',
      },
      width: 896,
      height: 560,
    },
    hero: {
      src: '/cases/autocast/shop-catalogue.jpg',
      alt: {
        uk: 'Магазин Autocast: 4605 товарів, вісім напрямків каталогу та сітка товарів',
        en: 'The Autocast shop: 4,605 products, eight catalogue sections and the product grid',
      },
      width: 1568,
      height: 744,
    },
    challenge: {
      id: 'challenge',
      heading: { uk: 'Що було не так', en: 'What was wrong' },
      body: {
        uk: [
          'Autocast — це водночас магазин і майстерня: людина купує підсилювач, фари чи магнітолу і одразу тут же їх встановлює. Але онлайн цього не було видно взагалі. Клієнти писали в дірект, питали ціну, наявність і чи є вільний майстер — і кожна така розмова забирала час власника.',
          'Друга частина проблеми — каталог. У постачальників кілька тисяч позицій, і вони змінюються постійно: ціни, наявність, нові моделі. Вручну підтримувати такий обсяг неможливо, тому будь-який «звичайний» магазин на конструкторі помер би на другому тижні.',
          'Третє — люди часто не знають, як називається те, що їм потрібно. Вони знають симптом: «фари запітніли», «звук став тихим», «камера показує муть». Стандартний каталог із категоріями на такий запит не відповідає.',
        ],
        en: [
          'Autocast is a shop and a workshop at once: someone buys an amplifier, headlights or a head unit and has it fitted on the spot. None of that was visible online. Customers messaged on social media asking about price, stock and whether a fitter was free — and every one of those conversations cost the owner time.',
          'The second problem was the catalogue. Suppliers carry several thousand items and they change constantly: prices, availability, new models. Maintaining that by hand is impossible, so any ordinary drag-and-drop store would have died in week two.',
          'Third, people often do not know what the thing they need is called. They know the symptom: "the headlights have fogged up", "the sound went quiet", "the camera shows mush". A standard category catalogue does not answer that.',
        ],
      },
      points: [
        {
          title: { uk: 'Продажі жили в дірект-повідомленнях', en: 'Sales lived in direct messages' },
          text: {
            uk: 'Ціну, наявність і запис до майстра доводилось диктувати вручну кожному.',
            en: 'Price, stock and booking a fitter had to be dictated by hand to every customer.',
          },
        },
        {
          title: { uk: 'Тисячі позицій, що змінюються щотижня', en: 'Thousands of items changing weekly' },
          text: {
            uk: 'Вручну такий каталог не наповнити й тим більше не підтримувати в актуальному стані.',
            en: 'A catalogue that size cannot be filled by hand, let alone kept up to date.',
          },
        },
        {
          title: { uk: 'Клієнт шукає симптом, а не артикул', en: 'Customers search by symptom, not part number' },
          text: {
            uk: '«Фари пітніють» — це не категорія в каталозі, але саме так формулює людина.',
            en: '"My headlights fog up" is not a catalogue category, but it is how people actually ask.',
          },
        },
      ],
    },
    solution: {
      id: 'solution',
      heading: { uk: 'Що ми зробили', en: 'What we did' },
      body: {
        uk: [
          'Звели магазин і майстерню в один сайт. Товар і послуга з його встановлення лежать поруч: людина бачить деталь, ціну та можливість одразу записатись на монтаж. Це і є головна перевага Autocast над звичайним інтернет-магазином — треба було просто зробити її видимою.',
          'Каталог наповнюється сам. Ми написали завантажувач прайсів: власник вставляє посилання на XML/YML-фід постачальника або завантажує Excel-таблицю дилера — і система сама створює чи оновлює товари, ціни, наявність та описи. Зараз у каталозі 4 605 позицій у 89 категоріях, і жодну з них ніхто не вводив руками.',
          'Зробили розділ «Діагностика за симптомом». Замість категорій людина обирає те, що її турбує — «фари запітніли зсередини», «екран магнітоли зависає взимку», «зустрічні водії мигають дальнім» — і отримує пояснення простою мовою та кнопку записатись саме на цю роботу. Це перетворює невизначений запит на конкретну заявку.',
          'Для власника зробили адмін-панель: замовлення з їх статусами, картки товарів, категорії та керування завантаженням прайсів. Усе в одному місці, без окремої бухгалтерської програми.',
        ],
        en: [
          'We put the shop and the workshop on one site. A part and the service that fits it sit side by side: a visitor sees the component, the price, and the option to book the installation right there. That is Autocast’s real advantage over an ordinary online shop — it just needed to be visible.',
          'The catalogue fills itself. We built a price-list importer: the owner pastes a link to a supplier’s XML/YML feed or uploads a dealer’s Excel sheet, and the system creates or updates products, prices, availability and descriptions on its own. The catalogue currently holds 4,605 items across 89 categories, and nobody typed a single one of them.',
          'We added a "diagnosis by symptom" section. Instead of categories, a visitor picks what is bothering them — "the headlights have fogged up inside", "the head unit freezes in winter", "oncoming drivers keep flashing me" — and gets a plain-language explanation plus a button to book exactly that job. It turns a vague problem into a specific enquiry.',
          'For the owner we built an admin panel: orders with their statuses, product records, categories, and control over the price-list imports. All in one place, with no separate accounting software.',
        ],
      },
    },
    sections: [
      {
        // Sits immediately after "what we did" — the point where a reader who has
        // just seen "3 working weeks" starts wondering what the catch is.
        id: 'speed',
        heading: { uk: 'Як вдалося за три тижні', en: 'How three weeks was possible' },
        body: {
          uk: [
            'Це справедливе питання, тому відповідаємо прямо. Магазин, адмін-панель і завантажувач прайсів за три тижні — не тому, що хтось працював ночами, і не тому, що це шаблон із конструктора.',
            'По-перше, ми одразу домовились, що входить у першу версію, а що почекає. По-друге, каталог, кошик, картки товарів і права доступу в адмінці ми не писали з нуля — це наша перевірена база, яку лишалось налаштувати під Autocast. По-третє, рутину — типову розмітку, тести, розбір прайсів — узяв на себе AI. А рішення про структуру каталогу, логіку завантажувача й безпеку адмін-панелі приймала людина.',
            'Кожна зміна проходила перевірку перед публікацією. Якщо на сайті щось зламається — це наша відповідальність, а не «так згенерувало».',
          ],
          en: [
            'It is a fair question, so here is the direct answer. A shop, an admin panel and a price-list importer in three weeks — not because anyone worked nights, and not because it is a drag-and-drop template.',
            'First, we agreed up front what the first version contains and what waits. Second, the catalogue, basket, product records and admin permissions were not written from scratch — that is our tested base, and it only had to be fitted to Autocast. Third, the routine work — boilerplate markup, tests, parsing the price lists — went to AI. The decisions about catalogue structure, how the importer behaves and how the admin panel is secured were made by a person.',
            'Every change was reviewed before it went live. If something on the site breaks, that is our responsibility — not "the model generated it that way".',
          ],
        },
        points: [
          {
            title: { uk: 'Обсяг узгодили до старту', en: 'Scope agreed before the start' },
            text: {
              uk: 'Домовились, що робимо зараз, а що — після запуску.',
              en: 'We settled what ships now and what comes after launch.',
            },
          },
          {
            title: { uk: 'Фундамент був готовий', en: 'The foundation already existed' },
            text: {
              uk: 'Каталог, кошик і права доступу — наша перевірена база з інших проєктів.',
              en: 'Catalogue, basket and permissions — our tested base from other projects.',
            },
          },
          {
            title: { uk: 'AI на рутині, рішення — за людиною', en: 'AI on the routine, decisions with a person' },
            text: {
              uk: 'Структуру, безпеку й терміни визначав інженер, а не модель.',
              en: 'Structure, security and timelines were set by an engineer, not a model.',
            },
          },
        ],
      },
      {
        id: 'admin',
        heading: { uk: 'Адмін-панель і завантаження прайсів', en: 'The admin panel and price-list import' },
        body: {
          uk: [
            'Це та частина, якої відвідувач не бачить, але саме вона вирішує, житиме магазин чи ні.',
            'Завантажувач читає фід або таблицю, зіставляє позиції з каталогом за ідентифікатором постачальника і оновлює лише те, що змінилось. Товари без наявності не імпортуються, HTML в описах очищається до тексту, зображення зберігаються як посилання. Замість тижня ручної роботи оновлення всього каталогу займає хвилини.',
            'Поруч — журнал замовлень: статус кожного, склад кошика, контакти покупця. Власник бачить, що відбувається, не перепитуючи нікого.',
          ],
          en: [
            'This is the part a visitor never sees, and the part that decides whether the shop survives.',
            'The importer reads the feed or sheet, matches items against the catalogue by the supplier’s own identifier and updates only what changed. Out-of-stock items are skipped, HTML in descriptions is stripped to plain text, and images are stored as links. Instead of a week of manual work, refreshing the whole catalogue takes minutes.',
            'Next to it sits the order log: the status of each one, what is in the basket, the buyer’s contacts. The owner can see what is happening without asking anyone.',
          ],
        },
        points: [
          {
            title: { uk: 'Фід за посиланням або файл', en: 'A feed URL or a file' },
            text: {
              uk: 'XML/YML-фід постачальника за HTTPS або Excel-таблиця дилера.',
              en: 'A supplier’s XML/YML feed over HTTPS, or a dealer’s Excel sheet.',
            },
          },
          {
            title: { uk: 'Оновлюється тільки різниця', en: 'Only the difference is updated' },
            text: {
              uk: 'Система звіряє фід із каталогом за кодом постачальника і не чіпає незмінене.',
              en: 'The system reconciles the feed against the catalogue by supplier code and leaves the rest alone.',
            },
          },
          {
            title: { uk: 'Замовлення в одному журналі', en: 'Orders in one log' },
            text: {
              uk: 'Статус, склад кошика й контакти покупця — без окремої програми.',
              en: 'Status, basket contents and buyer contacts — with no separate software.',
            },
          },
        ],
      },
      {
        id: 'status',
        heading: { uk: 'Чесно про стан проєкту', en: 'Where the project honestly stands' },
        body: {
          uk: [
            'Сайт працює і наповнений. З нашого боку готове все, включно з прийомом оплат і розрахунком доставки — але ці два блоки поки не увімкнені: чекаємо від клієнта доступи до платіжного сервісу та кабінету Нової пошти.',
            'Тому в цьому кейсі немає цифр про зростання продажів. Вони зʼявляться після того, як магазин почне приймати оплату онлайн — і ми додамо їх сюди, а не вигадаємо заздалегідь.',
          ],
          en: [
            'The site is live and populated. Everything on our side is finished, including payment handling and delivery calculation — but those two pieces are not switched on yet: we are waiting on the client for access to the payment provider and their courier account.',
            'That is why this case carries no sales-growth figures. They will exist once the shop starts taking payment online, and we will add them here rather than invent them in advance.',
          ],
        },
      },
    ],
    shots: [
      {
        src: '/cases/autocast/services.jpg',
        alt: {
          uk: 'Сторінка послуг Autocast: картки з фотографіями робіт майстерні',
          en: 'The Autocast services page: cards with photographs of the workshop’s work',
        },
        caption: {
          uk: 'Послуги майстерні поруч із магазином — купив деталь і одразу записався на монтаж.',
          en: 'Workshop services next to the shop — buy the part and book the fitting in one go.',
        },
        width: 1568,
        height: 744,
        span: 'full',
        frame: 'browser',
      },
      {
        src: '/cases/autocast/symptom-diagnosis.jpg',
        alt: {
          uk: 'Блок «Діагностика за симптомом» на сайті Autocast із переліком симптомів',
          en: 'The "diagnosis by symptom" block on the Autocast site, listing symptoms',
        },
        caption: {
          uk: 'Діагностика за симптомом: людина обирає «фари запітніли», а не шукає артикул.',
          en: 'Diagnosis by symptom: a visitor picks "the headlights fogged up" instead of hunting a part number.',
        },
        width: 1568,
        height: 744,
        span: 'full',
        frame: 'browser',
      },
      {
        src: '/cases/autocast/admin-products.jpg',
        alt: {
          uk: 'Адмін-панель Autocast: список товарів із фото, категоріями, цінами та залишками',
          en: 'The Autocast admin panel: product list with photos, categories, prices and stock',
        },
        caption: {
          uk: 'Адмін-панель, розділ «Товари»: 4605 позицій із цінами у гривні й доларі та залишками.',
          en: 'The admin panel, Products: 4,605 items with prices in hryvnia and dollars, plus stock.',
        },
        width: 1568,
        height: 744,
        span: 'full',
        frame: 'app',
      },
      {
        src: '/cases/autocast/admin-import-xml.jpg',
        alt: {
          uk: 'Екран імпорту товарів в адмін-панелі Autocast: вкладка XML / YML із полем для посилання на фід',
          en: 'The product import screen in the Autocast admin: the XML / YML tab with a feed URL field',
        },
        caption: {
          uk: 'Імпорт за посиланням на XML/YML-фід постачальника. Оновлюються ціни, наявність і описи.',
          en: 'Import from a supplier’s XML/YML feed URL. Prices, availability and descriptions all refresh.',
        },
        width: 1568,
        height: 744,
        span: 'full',
        frame: 'app',
      },
      {
        src: '/cases/autocast/admin-import-excel.jpg',
        alt: {
          uk: 'Екран імпорту товарів в адмін-панелі Autocast: вкладка Excel із вибором файлу .xlsx',
          en: 'The product import screen in the Autocast admin: the Excel tab with an .xlsx file picker',
        },
        caption: {
          uk: 'Друга вкладка — прайс дилера в Excel: назва аркуша стає категорією.',
          en: 'The second tab takes a dealer price list in Excel: each sheet name becomes a category.',
        },
        width: 1568,
        height: 744,
        span: 'half',
        frame: 'app',
      },
      {
        src: '/cases/autocast/admin-categories.jpg',
        alt: {
          uk: 'Розділ «Категорії» в адмін-панелі Autocast: 89 категорій із деревом вкладеності',
          en: 'The Categories section of the Autocast admin: 89 categories in a nested tree',
        },
        caption: {
          uk: '89 категорій, 24 верхнього рівня — дерево будується з даних постачальників.',
          en: '89 categories, 24 of them top level — the tree is built from the supplier data.',
        },
        width: 1568,
        height: 744,
        span: 'half',
        frame: 'app',
      },
      {
        src: '/cases/autocast/admin-services.jpg',
        alt: {
          uk: 'Розділ «Послуги» в адмін-панелі Autocast: десять послуг майстерні з фото та статусами',
          en: 'The Services section of the Autocast admin: ten workshop services with photos and statuses',
        },
        caption: {
          uk: 'Послуги майстерні редагуються в тій самій панелі, що й товари.',
          en: 'Workshop services are edited in the same panel as the products.',
        },
        width: 1568,
        height: 744,
        span: 'half',
        frame: 'app',
      },
    ],
    metrics: [
      {
        value: '3 тижні',
        label: { uk: 'Від старту до готового сайту', en: 'From start to a finished site' },
        baseline: { uk: 'разом з адмін-панеллю та завантажувачем прайсів', en: 'including the admin panel and the price importer' },
        period: { uk: 'робочих тижні', en: 'working weeks' },
      },
      {
        value: '4 605',
        label: { uk: 'Товарів у каталозі', en: 'Products in the catalogue' },
        baseline: { uk: 'жодного не вводили руками', en: 'not one of them typed by hand' },
        period: { uk: 'у 89 категоріях', en: 'across 89 categories' },
      },
      {
        value: 'Хвилини',
        label: { uk: 'Займає оновлення всього каталогу', en: 'To refresh the entire catalogue' },
        baseline: { uk: 'замість тижня ручної роботи', en: 'instead of a week of manual work' },
        period: { uk: 'XML/YML-фід або Excel-таблиця', en: 'an XML/YML feed or an Excel sheet' },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
    testimonials: {
      note: {
        uk: 'Це відгуки клієнтів Autocast про роботу майстерні, а не про нас. Наводимо їх тому, що вони підтверджують головне рішення проєкту: людям цінно, що магазин і майстерня — в одному місці.',
        en: 'These are reviews of Autocast’s workshop by its own customers, not of our work. We include them because they confirm the project’s central decision: people value having the shop and the workshop in one place.',
      },
      items: [
        {
          quote: {
            uk: 'Встановлював парктроніки перед/зад на Honda. Зробили швидко і якісно. Зручно, що це магазин + майстерня: коли підʼїхав забрати, один задній парктронік некоректно почав працювати — і хлопці швидко спробували інший, а потім замінили блок.',
            en: 'Had front and rear parking sensors fitted on a Honda. Done quickly and well. It is convenient that this is a shop plus a workshop: when I came to collect the car one rear sensor started misbehaving, and the guys quickly tried another one and then replaced the unit.',
          },
          author: 'Roma Dov',
          source: { uk: 'Відгук на autocast.com.ua', en: 'Review on autocast.com.ua' },
          rating: 5,
        },
        {
          quote: {
            uk: 'Професійно, швидко, якісно провели ремонт фар ML 350. Окремо сподобалась консультація перед роботою — пояснили варіанти й допомогли обрати оптимальне рішення.',
            en: 'Headlight repair on an ML 350 done professionally, quickly and well. The consultation beforehand stood out — they explained the options and helped pick the right one.',
          },
          author: 'Andrii Surikov',
          source: { uk: 'Відгук на autocast.com.ua', en: 'Review on autocast.com.ua' },
          rating: 5,
        },
        {
          quote: {
            uk: 'Професійний персонал, індивідуальний підхід до кожного клієнта, гарний вибір якісних аксесуарів: звук, реєстратори, камери, світло та інше. Дуже вдячний за пораду під час останнього візиту щодо встановлення ксенону.',
            en: 'Professional staff, an individual approach to every customer, a good selection of quality accessories: audio, dash cams, cameras, lighting and more. Very grateful for the advice on fitting xenon during my last visit.',
          },
          author: 'Victor Anatoliyevich',
          source: { uk: 'Відгук на autocast.com.ua', en: 'Review on autocast.com.ua' },
          rating: 5,
        },
      ],
    },
    seo: {
      title: {
        uk: 'Autocast — інтернет-магазин автоелектроніки з адмін-панеллю за 3 тижні',
        en: 'Autocast — a car-electronics store with an admin panel in 3 weeks',
      },
      description: {
        uk: 'Магазин і майстерня на одному сайті: 4 605 товарів, завантажених автоматично з прайсів постачальників, адмін-панель із замовленнями й діагностика за симптомом. Три робочі тижні.',
        en: 'A shop and a workshop on one site: 4,605 products imported automatically from supplier price lists, an admin panel with orders, and diagnosis by symptom. Three working weeks.',
      },
    },
  },

  {
    slug: 'flowdesk',
    order: 2,
    featured: true,
    discipline: 'saas',
    title: { uk: 'Flowdesk', en: 'Flowdesk' },
    tagline: {
      uk: 'Продукт, який почав приносити гроші через вісім тижнів після старту',
      en: 'A product that started earning eight weeks after we began',
    },
    summary: {
      uk: 'Двадцять три компанії письмово сказали, що готові платити за інструмент, якого ще не існувало. Через вісім тижнів у засновників був робочий сервіс, а не презентація — і перші оплати.',
      en: 'Twenty-three companies said in writing they would pay for a tool that did not exist yet. Eight weeks later the founders had a working service rather than a pitch deck — and their first payments.',
    },
    client: { uk: 'Стартап, посівна стадія', en: 'Seed-stage startup' },
    industry: { uk: 'SaaS · B2B', en: 'SaaS · B2B' },
    year: '2025',
    duration: { uk: '8 тижнів', en: '8 weeks' },
    services: {
      uk: [
        'Визначення обсягу першої версії',
        'Дизайн',
        'Розробка продукту',
        'Прийом оплат і підписки',
        'Звіти для засновників',
      ],
      en: [
        'Deciding what the first version contains',
        'Design',
        'Product development',
        'Payments and subscriptions',
        'Reporting for the founders',
      ],
    },
    cover: {
      src: `${M}/flowdesk-thumb.svg`,
      alt: {
        uk: 'Лендинг Flowdesk: операційна панель для команд',
        en: 'Flowdesk landing page: an operations workspace for teams',
      },
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    hero: {
      src: `${M}/flowdesk-hero.svg`,
      alt: {
        uk: 'Дашборд Flowdesk із показниками виручки, користувачів і відтоку',
        en: 'Flowdesk dashboard showing revenue, users and churn',
      },
      width: 2400,
      height: 1350,
      placeholder: true,
    },
    challenge: {
      id: 'challenge',
      heading: { uk: 'Що було не так', en: 'What was wrong' },
      body: {
        uk: [
          'Попит був підтверджений: двадцять три сервісні компанії письмово підтвердили, що готові платити. Продукту не було взагалі — жодного рядка. Гроші від інвестора закривались через десять тижнів, і показувати треба було працюючий сервіс, а не слайди.',
          'Небезпека була не в термінах. За вісім тижнів легко зліпити щось, що доведеться викинути й переписати через півроку — і тоді швидкий старт обертається подвійною вартістю.',
        ],
        en: [
          'Demand was already proven: twenty-three service companies had confirmed in writing that they would pay. The product did not exist — not a line of it. Investor money closed in ten weeks, and what had to be shown was a working service, not slides.',
          'The danger was not the deadline. In eight weeks it is easy to bolt together something you throw away and rewrite six months later — and then the fast start costs double.',
        ],
      },
      points: [
        {
          title: { uk: '10 тижнів до дедлайну', en: '10 weeks to the deadline' },
          text: {
            uk: 'Показувати треба було працюючий сервіс, а не клікабельний макет.',
            en: 'What had to be shown was a working service, not a clickable mock-up.',
          },
        },
        {
          title: { uk: '23 компанії вже чекали', en: '23 companies already waiting' },
          text: {
            uk: 'Клієнти були готові платити — не було за що.',
            en: 'Customers were ready to pay; there was nothing to pay for.',
          },
        },
        {
          title: { uk: 'Ризик усе переписувати', en: 'The risk of rewriting it all' },
          text: {
            uk: 'Швидко зліплений продукт зазвичай доводиться робити наново.',
            en: 'A product thrown together fast usually has to be built again.',
          },
        },
      ],
    },
    solution: {
      id: 'solution',
      heading: { uk: 'Що ми зробили', en: 'What we did' },
      body: {
        uk: [
          'Перший тиждень пішов не на розробку, а на скорочення. З двадцяти однієї запланованої функції в першу версію потрапило шість — ті, без яких платити за продукт немає сенсу. Решту не викинули: записали в план із датами, щоб нічого не загубилось і засновники бачили, коли це буде.',
          'Одразу заклали розділення на компанії й ролі співробітників — хто що бачить і хто що може змінювати. Це коштувало чотири зайві дні на старті. І зекономило місяці, коли прийшов перший клієнт із командою на двадцять людей: нічого переробляти не довелося.',
          'Знайомство з сервісом зробили частиною самого сервісу. Новий користувач проходить чотири короткі кроки і потрапляє не на порожній екран, а в простір, з яким уже можна працювати. Це прибрало найчастішу причину, чому люди не повертаються після реєстрації.',
        ],
        en: [
          'The first week went into cutting, not building. Of twenty-one planned features, six made the first version — the ones without which nobody would pay. The rest were not thrown away: they went into a plan with dates, so nothing was lost and the founders could see when it would arrive.',
          'Separation between companies and staff roles — who sees what, who can change what — went in from the start. That cost four extra days up front. It saved months when the first twenty-person client arrived: nothing had to be redone.',
          'Getting to know the service became part of the service. A new user goes through four short steps and lands in a workspace that is ready to use rather than empty. That removed the most common reason people never come back after signing up.',
        ],
      },
    },
    sections: [
      {
        id: 'scope',
        heading: { uk: 'Що різали і чому', en: 'What we cut and why' },
        body: {
          uk: [
            'Кожну функцію оцінювали одним питанням: чи хтось відмовиться платити, якщо її не буде. Якщо ні — вона їхала в план на потім.',
            'Мобільний застосунок, налаштовувані звіти й підключення до двох популярних CRM у першу версію не увійшли. Жоден із двадцяти трьох потенційних клієнтів не назвав їх умовою покупки — а разом вони додали б до терміну щонайменше місяць.',
          ],
          en: [
            'Every feature was judged by one question: would anyone refuse to pay without it. If not, it went into the plan for later.',
            'A mobile app, customisable reports and connections to two popular CRMs did not make the first version. None of the twenty-three prospects named them as a condition of buying — and together they would have added at least a month.',
          ],
        },
        points: [
          {
            title: { uk: 'Увійшло 6 речей', en: 'Six things shipped' },
            text: {
              uk: 'Те, без чого сервіс не має сенсу — і за що люди платять.',
              en: 'The parts without which the service makes no sense — the parts people pay for.',
            },
          },
          {
            title: { uk: 'Відклали 15', en: 'Fifteen deferred' },
            text: {
              uk: 'Не «колись», а з конкретними датами в плані.',
              en: 'Not "someday" — with actual dates in the plan.',
            },
          },
          {
            title: { uk: 'Зекономили ~5 тижнів', en: 'About 5 weeks saved' },
            text: {
              uk: 'І встигли до дедлайну з інвестором із запасом у два тижні.',
              en: 'And met the investor deadline with two weeks to spare.',
            },
          },
        ],
      },
    ],
    shots: [
      {
        src: `${M}/flowdesk-shot-1.svg`,
        alt: {
          uk: 'Головний дашборд Flowdesk: виручка, активні користувачі, відтік і NPS',
          en: 'Flowdesk main dashboard: revenue, active users, churn and NPS',
        },
        caption: {
          uk: 'Головний екран: чотири цифри, за якими команда починає робочий день.',
          en: 'Main screen: the four numbers the team starts its day with.',
        },
        width: 1600,
        height: 1000,
        span: 'full',
        frame: 'app',
        placeholder: true,
      },
      {
        src: `${M}/flowdesk-shot-2.svg`,
        alt: {
          uk: 'Онбординг Flowdesk: крок другий, запрошення команди з призначенням ролей',
          en: 'Flowdesk onboarding: step two, inviting the team and assigning roles',
        },
        caption: {
          uk: 'Перший запуск: чотири кроки, після яких сервісом уже можна користуватись.',
          en: 'First run: four steps that leave the service ready to use.',
        },
        width: 1600,
        height: 1000,
        span: 'half',
        frame: 'app',
        placeholder: true,
      },
      {
        src: `${M}/flowdesk-shot-3.svg`,
        alt: {
          uk: 'Дошка задач Flowdesk за етапами з відповідальними',
          en: 'Flowdesk task board by stage with owners',
        },
        caption: {
          uk: 'Задачі: етапи, відповідальні й сума угоди в одній картці.',
          en: 'Tasks: stage, owner and deal value in a single card.',
        },
        width: 1600,
        height: 1000,
        span: 'half',
        frame: 'app',
        placeholder: true,
      },
      {
        src: `${M}/flowdesk-shot-4.svg`,
        alt: {
          uk: 'Табличний перегляд ресурсів Flowdesk із фільтрами та статусами',
          en: 'Flowdesk resource table view with filters and statuses',
        },
        caption: {
          uk: 'Таблиця — для тих, кому зручніше працювати списком, а не картками.',
          en: 'A table view for people who prefer a list to cards.',
        },
        width: 1600,
        height: 1000,
        span: 'full',
        frame: 'app',
        placeholder: true,
      },
    ],
    metrics: [
      {
        value: '8',
        label: { uk: 'Тижнів від старту до перших оплат', en: 'Weeks from start to first payments' },
        baseline: { uk: 'планували 10', en: 'the plan was 10' },
        period: { uk: 'встигли до дедлайну з інвестором', en: 'ahead of the investor deadline' },
      },
      {
        value: '112',
        label: { uk: 'Компаній оплатили підписку', en: 'Companies subscribed' },
        baseline: { uk: 'із 23, що обіцяли на старті', en: 'from the 23 who promised at the start' },
        period: { uk: 'за перший місяць роботи', en: 'in the first month' },
      },
      {
        value: '99,95%',
        label: { uk: 'Часу сервіс доступний клієнтам', en: 'Of the time the service is available' },
        baseline: { uk: 'домовлялись про 99,9%', en: 'the agreement was 99.9%' },
        period: { uk: 'за 6 місяців спостережень', en: 'measured over 6 months' },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe', 'Docker'],
    seo: {
      title: {
        uk: 'Flowdesk — від ідеї до перших оплат за 8 тижнів',
        en: 'Flowdesk — from idea to first payments in 8 weeks',
      },
      description: {
        uk: 'Двадцять три компанії чекали на продукт, якого не було. Через вісім тижнів — робочий сервіс і 112 оплачених підписок за перший місяць.',
        en: 'Twenty-three companies were waiting for a product that did not exist. Eight weeks later: a working service and 112 paid subscriptions in month one.',
      },
    },
  },

  {
    slug: 'meridian',
    order: 3,
    featured: true,
    discipline: 'corporate',
    title: { uk: 'Meridian Group', en: 'Meridian Group' },
    tagline: {
      uk: 'Сайт, який сам відсіює нецільові звернення й економить час продажів',
      en: 'A site that filters out the wrong enquiries and gives sales their time back',
    },
    summary: {
      uk: 'Дві третини звернень із сайту були не від клієнтів, а від тих, хто шукав роботу чи пропонував послуги. Менеджери щодня розбирали пошту замість продавати. Ми це виправили.',
      en: 'Two-thirds of enquiries were not from customers but from job seekers and vendors. Sales spent their days sorting the inbox instead of selling. We fixed that.',
    },
    client: { uk: 'Промислова група', en: 'Industrial group' },
    industry: { uk: 'Промисловість · B2B', en: 'Industrial · B2B' },
    year: '2024',
    duration: { uk: '5 тижнів', en: '5 weeks' },
    services: {
      uk: [
        'Ревізія всіх сторінок сайту',
        'Нова структура розділів',
        'Дизайн',
        'Розробка',
        'Автоматична передача заявок у CRM',
      ],
      en: [
        'A review of every page on the site',
        'A new section structure',
        'Design',
        'Development',
        'Automatic hand-off of enquiries to their CRM',
      ],
    },
    cover: {
      src: `${M}/meridian-thumb.svg`,
      alt: {
        uk: 'Головна сторінка корпоративного сайту Meridian Group',
        en: 'Meridian Group corporate site homepage',
      },
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    hero: {
      src: `${M}/meridian-hero.svg`,
      alt: {
        uk: 'Головна сторінка Meridian Group з описом напрямків групи',
        en: 'Meridian Group homepage introducing the group’s divisions',
      },
      width: 2400,
      height: 1350,
      placeholder: true,
    },
    challenge: {
      id: 'challenge',
      heading: { uk: 'Що було не так', en: 'What was wrong' },
      body: {
        uk: [
          'На сайті було 340 сторінок. Сто девʼяносто з них за цілий рік не відкрив жоден відвідувач — вони просто лежали і заважали людям та пошуку знаходити те, що справді потрібно.',
          'Відділ продажів отримував близько 60 звернень на місяць, і майже дві третини були не від клієнтів: хтось шукав роботу, хтось пропонував свої послуги. Менеджери щодня розбирали пошту замість того, щоб працювати з реальними запитами.',
          'Сайт існував трьома мовами, і вони давно розійшлися. Українську оновлювали, англійська відставала на два роки, а польська досі показувала адресу філії, закритої у 2021-му.',
        ],
        en: [
          'The site had 340 pages. One hundred and ninety of them were not opened by a single visitor all year — they simply sat there, making it harder for people and for search engines to find what mattered.',
          'Sales received about 60 enquiries a month, and nearly two-thirds were not from customers: some were job seekers, some were vendors pitching services. Managers spent every day sorting the inbox instead of working real leads.',
          'The site existed in three languages that had long since drifted apart. Ukrainian was kept up to date, English was two years behind, and Polish still listed the address of a branch closed in 2021.',
        ],
      },
      points: [
        {
          title: { uk: '190 сторінок, які ніхто не відкривав', en: '190 pages nobody opened' },
          text: {
            uk: 'Вони заважали знаходити ті сторінки, які справді щось продають.',
            en: 'They got in the way of the pages that actually sell something.',
          },
        },
        {
          title: { uk: 'Дві третини звернень — не від клієнтів', en: 'Two-thirds of enquiries were not customers' },
          text: {
            uk: 'Продажі витрачали години щодня на розбір непотрібної пошти.',
            en: 'Sales lost hours every day sorting mail that led nowhere.',
          },
        },
        {
          title: { uk: 'Закрита філія в контактах', en: 'A closed branch still listed' },
          text: {
            uk: 'Польська версія три роки вела клієнтів за неіснуючою адресою.',
            en: 'For three years the Polish version sent clients to an address that no longer existed.',
          },
        },
      ],
    },
    solution: {
      id: 'solution',
      heading: { uk: 'Що ми зробили', en: 'What we did' },
      body: {
        uk: [
          'Почали з ревізії: 340 сторінок звели до 74. Кожну, що лишилась, привʼязали до конкретного питання, з яким приходить клієнт. Старі адреси не «загубили» — кожна тепер веде на найближчу за змістом сторінку, тому люди й пошукові системи нічого не втратили.',
          'Форму звернення замінили на три коротких питання: що потрібно, який обсяг і коли. За відповідями заявка сама потрапляє до потрібного відділу з позначкою пріоритету — менеджеру не треба нічого сортувати вручну.',
          'Тим, хто шукає роботу або пропонує послуги, сайт одразу показує окремі форми. Вони більше не потрапляють у пошту продажів, але й не лишаються без відповіді.',
          'Три мовні версії звели в одну систему. Якщо перекладу ще немає, це видно одразу — а не тоді, коли клієнт відкрив порожню сторінку.',
        ],
        en: [
          'We started with a review: 340 pages became 74. Each survivor now answers a specific question a customer actually arrives with. Old addresses were not lost — each one now leads to the nearest equivalent page, so neither people nor search engines lost anything.',
          'The enquiry form became three short questions: what you need, how big it is, and when. Based on the answers the enquiry lands with the right department already marked by priority — nobody has to sort it by hand.',
          'Job seekers and vendors are shown their own forms straight away. They no longer land in the sales inbox, but they are not left without an answer either.',
          'The three language versions moved into one system. If a translation is missing, that is visible immediately — rather than when a customer opens a blank page.',
        ],
      },
    },
    sections: [
      {
        id: 'day-to-day',
        heading: { uk: 'Що змінилось у роботі відділу', en: 'What changed for the sales team' },
        body: {
          uk: [
            'Раніше менеджер починав день із сортування пошти: це клієнт, це резюме, це реклама. Тепер сайт робить це сам, ще до того, як лист потрапить у роботу.',
            'Заявка приходить уже з відповідями на три ключові питання, тому перший дзвінок клієнту починається не з «а що саме вам потрібно?», а по суті. За словами клієнта, це найпомітніша зміна після запуску.',
          ],
          en: [
            'A manager used to start the day sorting mail: this one is a customer, this one is a CV, this one is an ad. Now the site does that itself, before anything reaches a person.',
            'An enquiry arrives with three key questions already answered, so the first call does not start with "so what exactly do you need?" — it starts with the substance. According to the client, that is the most noticeable change since launch.',
          ],
        },
      },
    ],
    shots: [
      {
        src: `${M}/meridian-shot-1.svg`,
        alt: {
          uk: 'Головна сторінка Meridian Group з навігацією по напрямках групи',
          en: 'Meridian Group homepage with navigation across divisions',
        },
        caption: {
          uk: 'Головна: чим займається група, видно за один екран — без блукання по меню.',
          en: 'Homepage: what the group does is clear in one screen — no menu hunting.',
        },
        width: 1600,
        height: 1000,
        span: 'full',
        frame: 'browser',
        placeholder: true,
      },
      {
        src: `${M}/meridian-shot-2.svg`,
        alt: {
          uk: 'Дошка кваліфікації заявок Meridian за етапами воронки',
          en: 'Meridian lead qualification board by funnel stage',
        },
        caption: {
          uk: 'Заявка одразу потрапляє до потрібного відділу — сортувати вручну не треба.',
          en: 'An enquiry lands with the right department straight away — no manual sorting.',
        },
        width: 1600,
        height: 1000,
        span: 'half',
        frame: 'app',
        placeholder: true,
      },
      {
        src: `${M}/meridian-shot-3.svg`,
        alt: {
          uk: 'Звіт Meridian з розподілом заявок за напрямками та джерелами',
          en: 'Meridian report breaking down enquiries by division and source',
        },
        caption: {
          uk: 'Звіт: видно, які напрямки та джерела приносять реальних клієнтів.',
          en: 'Report: which divisions and sources actually bring in customers.',
        },
        width: 1600,
        height: 1000,
        span: 'half',
        frame: 'app',
        placeholder: true,
      },
    ],
    metrics: [
      {
        value: '81%',
        label: { uk: 'Звернень тепер — від реальних клієнтів', en: 'Of enquiries now come from real customers' },
        baseline: { uk: 'було 36% — решта йшла в кошик', en: 'was 36% — the rest went in the bin' },
        period: { uk: 'за 4 місяці після запуску', en: '4 months after launch' },
      },
      {
        value: '2,4×',
        label: { uk: 'Більше людей приходить із пошуку', en: 'More people arrive from search' },
        baseline: { uk: 'і це на 74 сторінках замість 340', en: 'and that is on 74 pages instead of 340' },
        period: { uk: 'за 9 місяців', en: 'over 9 months' },
      },
      {
        value: '~2 год',
        label: { uk: 'Щодня повернулось відділу продажів', en: 'Given back to the sales team each day' },
        baseline: { uk: 'стільки йшло на розбір пошти', en: 'that is what sorting the inbox used to take' },
        period: { uk: 'оцінка керівника відділу', en: 'the department head’s estimate' },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'HubSpot API', 'Docker'],
    seo: {
      title: {
        uk: 'Meridian Group — сайт, який сам відсіює нецільові звернення',
        en: 'Meridian Group — a site that filters out the wrong enquiries',
      },
      description: {
        uk: 'Дві третини звернень були не від клієнтів. Після переробки сайту: 81% цільових заявок, у 2,4 раза більше людей із пошуку, дві години на день назад у відділ продажів.',
        en: 'Two-thirds of enquiries were not from customers. After the rebuild: 81% qualified, 2.4× more visitors from search, and two hours a day back for the sales team.',
      },
    },
  },

  {
    slug: 'ribas-karpaty',
    order: 4,
    featured: false,
    discipline: 'hospitality',
    title: { uk: 'Ribas Karpaty', en: 'Ribas Karpaty' },
    tagline: {
      uk: 'Готель, який перестав віддавати посередникам пʼяту частину виручки',
      en: 'A hotel that stopped handing a fifth of its revenue to middlemen',
    },
    summary: {
      uk: 'Вісім із десяти бронювань приходили через посередників із комісією до 22%. Ми зробили власне бронювання, де ціна на екрані дорівнює ціні в рахунку — і гості почали бронювати напряму.',
      en: 'Eight bookings in ten came through agents charging up to 22% commission. We built their own booking flow where the price on screen equals the price on the bill — and guests started booking direct.',
    },
    client: { uk: 'Готельний комплекс, Карпати', en: 'Hotel resort, Carpathians' },
    industry: { uk: 'Гостинність', en: 'Hospitality' },
    year: '2024',
    duration: { uk: '4 тижні', en: '4 weeks' },
    services: {
      uk: [
        'Розбір шляху гостя до бронювання',
        'Дизайн',
        'Розробка модуля бронювання',
        'Звʼязка з системою готелю',
      ],
      en: [
        'Mapping the guest’s path to a booking',
        'Design',
        'Building the booking flow',
        'Link-up with the hotel’s own system',
      ],
    },
    cover: {
      src: `${M}/ribas-karpaty-thumb.svg`,
      alt: {
        uk: 'Головна сторінка готелю Ribas Karpaty з формою бронювання',
        en: 'Ribas Karpaty hotel homepage with the booking form',
      },
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    hero: {
      src: `${M}/ribas-karpaty-hero.svg`,
      alt: {
        uk: 'Сторінка бронювання Ribas Karpaty зі списком доступних номерів',
        en: 'Ribas Karpaty booking page listing available rooms',
      },
      width: 2400,
      height: 1350,
      placeholder: true,
    },
    challenge: {
      id: 'challenge',
      heading: { uk: 'Що було не так', en: 'What was wrong' },
      body: {
        uk: [
          'Вісім із десяти бронювань приходили через сайти-посередники, які забирали від 15 до 22 відсотків із кожного. Власний сайт у готелю був, але забронювати на ньому було майже неможливо: форма відкривалась у віконці стороннього сервісу, яке на айфонах просто не працювало.',
          'До того ж це віконце показувало ціну без обовʼязкових доплат. Гість бачив 3 200 гривень на сайті й 4 100 у листі-підтвердженні. Кожен другий дзвінок у рецепцію починався саме з цього питання — і частина гостей після нього скасовувала бронювання.',
        ],
        en: [
          'Eight bookings in ten came through agent sites taking 15 to 22 percent of each one. The hotel had its own website, but booking on it was close to impossible: the form opened in a third-party window that simply did not work on iPhones.',
          'That window also quoted prices without mandatory extras. A guest saw ₴3,200 on the site and ₴4,100 in the confirmation email. Every second call to the front desk started with that question — and some guests cancelled after it.',
        ],
      },
      points: [
        {
          title: { uk: 'До 22% з кожного бронювання', en: 'Up to 22% of every booking' },
          text: {
            uk: 'Забирали посередники, бо забронювати напряму було ніде.',
            en: 'Went to agents, because there was no working way to book direct.',
          },
        },
        {
          title: { uk: 'Ціна на сайті не збігалася з рахунком', en: 'The site price did not match the bill' },
          text: {
            uk: 'Різниця сягала 28% — і псувала враження ще до заїзду.',
            en: 'A gap of up to 28% — souring the stay before the guest arrived.',
          },
        },
        {
          title: { uk: 'На айфонах бронювання не працювало', en: 'Booking did not work on iPhones' },
          text: {
            uk: 'А це найбільша частина відвідувачів сайту.',
            en: 'And that is the largest share of the site’s visitors.',
          },
        },
      ],
    },
    solution: {
      id: 'solution',
      heading: { uk: 'Що ми зробили', en: 'What we did' },
      body: {
        uk: [
          'Стороннє віконце прибрали і зробили власне бронювання, яке бачить вільні номери напряму із системи готелю. Ціна на екрані — та сама, що буде в рахунку: усі обовʼязкові доплати вже всередині, а додаткові послуги винесені окремим списком із галочками, щоб гість сам вирішував.',
          'Шлях скоротили до трьох кроків: дати й гості → вибір номера → оплата. Вибір зберігається в посиланні, тому його можна переслати другу або відкрити з телефона на компʼютері й продовжити з того самого місця.',
          'Тепер бронювання працює на всіх телефонах — це перевірялось на реальних пристроях, а не тільки в браузері розробника.',
        ],
        en: [
          'We removed the third-party window and built the hotel’s own booking flow, which reads available rooms straight from their system. The price on screen is the price on the bill: every mandatory extra is already inside it, and optional services sit in a separate checklist so the guest decides.',
          'The path is three steps: dates and guests → choose a room → pay. The choice is stored in the link, so it can be sent to a friend or opened on a computer from a phone and picked up where it was left.',
          'Booking now works on every phone — checked on real devices, not just in a developer’s browser.',
        ],
      },
    },
    sections: [],
    shots: [
      {
        src: `${M}/ribas-karpaty-shot-1.svg`,
        alt: {
          uk: 'Сторінка бронювання Ribas Karpaty: доступні номери з фінальними цінами',
          en: 'Ribas Karpaty booking page: available rooms with final prices',
        },
        caption: {
          uk: 'Ціна на екрані — та сама, що буде в рахунку. Без «плюс збори» в кінці.',
          en: 'The price on screen is the price on the bill. No "plus fees" at the end.',
        },
        width: 1600,
        height: 1000,
        span: 'full',
        frame: 'browser',
        placeholder: true,
      },
      {
        src: `${M}/ribas-karpaty-shot-2.svg`,
        alt: {
          uk: 'Каталог номерів і послуг Ribas Karpaty',
          en: 'Ribas Karpaty rooms and services catalogue',
        },
        caption: {
          uk: 'Номери й додаткові послуги — в одному місці, без блукання по розділах.',
          en: 'Rooms and extras in one place, with no wandering between sections.',
        },
        width: 1600,
        height: 1000,
        span: 'half',
        frame: 'browser',
        placeholder: true,
      },
      {
        src: `${M}/ribas-karpaty-shot-3.svg`,
        alt: {
          uk: 'Панель завантаженості Ribas Karpaty з показниками бронювань',
          en: 'Ribas Karpaty occupancy dashboard with booking metrics',
        },
        caption: {
          uk: 'Керівник бачить завантаженість і те, звідки прийшли бронювання.',
          en: 'The manager sees occupancy and where each booking came from.',
        },
        width: 1600,
        height: 1000,
        span: 'half',
        frame: 'app',
        placeholder: true,
      },
    ],
    metrics: [
      {
        value: '47%',
        label: {
          uk: 'Бронювань тепер напряму, без комісії посередникам',
          en: 'Of bookings now come direct, with no agent commission',
        },
        baseline: { uk: 'було 20%', en: 'was 20%' },
        period: { uk: 'за перший сезон після запуску', en: 'over the first season after launch' },
      },
      {
        value: '−61%',
        label: { uk: 'Дзвінків із питанням «а чому ціна інша?»', en: 'Calls asking "why is the price different?"' },
        baseline: { uk: 'з 340 до 132 на місяць', en: 'from 340 to 132 a month' },
        period: { uk: 'за 3 місяці', en: 'over 3 months' },
      },
      {
        value: '3',
        label: { uk: 'Кроки, щоб забронювати', en: 'Steps to make a booking' },
        baseline: { uk: 'було 6 у сторонньому віконці', en: 'was 6 in the third-party window' },
        period: { uk: 'від вибору дат до оплати', en: 'from picking dates to paying' },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'PMS API', 'LiqPay'],
    seo: {
      title: {
        uk: 'Ribas Karpaty — власне бронювання замість комісії посередникам',
        en: 'Ribas Karpaty — their own booking flow instead of agent commission',
      },
      description: {
        uk: 'Вісім із десяти бронювань йшли через посередників із комісією до 22%. Після запуску власного бронювання: 47% гостей бронюють напряму, дзвінків про ціну менше на 61%.',
        en: 'Eight bookings in ten went through agents charging up to 22%. After launching their own booking flow: 47% of guests book direct and pricing calls fell 61%.',
      },
    },
  },
]
