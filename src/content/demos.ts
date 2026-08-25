import type { Demo } from '@/content/types'

/**
 * Concept demos.
 *
 * `desktop` and `mobile` are FULL-PAGE captures, not viewport crops. The device
 * frames on the demo page scroll through them, which is the whole point: v1 put a
 * 16:10 `object-fit: cover` crop of a landscape image into a portrait phone frame
 * and showed a 74px-wide sliver of black.
 *
 * Height values must match the real asset. They drive the scroll math and the
 * `sizes` attribute — a wrong number here shows up immediately as a mis-scaled frame.
 */

const M = '/mockups'

export const demos: Demo[] = [
  {
    slug: 'amstelski',
    order: 1,
    featured: true,
    sector: 'travel',
    brand: 'AmstelSki',
    tagline: {
      uk: 'Ski-тури, які можна порівняти за тридцять секунд',
      en: 'Ski packages you can compare in thirty seconds',
    },
    summary: {
      uk: 'Концепт туроператора, де вибір пакета відбувається на одному екрані, а не в шести PDF-файлах.',
      en: 'A tour operator concept where choosing a package happens on one screen instead of across six PDFs.',
    },
    premise: {
      uk: 'Більшість сайтів ski-турів показують напрямки, але ховають ціну до заявки. Ми зробили навпаки: ціна, дати й що входить у пакет — на першому екрані, а заявка потрібна лише для бронювання.',
      en: 'Most ski-tour sites show destinations but hide the price until you enquire. We inverted it: price, dates and what is included sit on the first screen, and the form is only needed to actually book.',
    },
    cover: {
      src: `${M}/amstelski-thumb.svg`,
      alt: {
        uk: 'Головна сторінка концепту AmstelSki з підбором ski-турів',
        en: 'AmstelSki concept homepage with ski package selection',
      },
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    desktop: {
      src: `${M}/amstelski-desktop.svg`,
      alt: {
        uk: 'Повна десктопна сторінка концепту AmstelSki: герой, напрямки сезону, порівняння пакетів і статистика',
        en: 'Full AmstelSki desktop page: hero, seasonal destinations, package comparison and stats',
      },
      width: 1600,
      height: 3018,
      placeholder: true,
    },
    mobile: {
      src: `${M}/amstelski-mobile.svg`,
      alt: {
        uk: 'Повна мобільна сторінка концепту AmstelSki з підбором турів',
        en: 'Full AmstelSki mobile page with package selection',
      },
      width: 390,
      height: 2374,
      placeholder: true,
    },
    improvements: [
      {
        title: { uk: 'Ціна до заявки, а не після', en: 'Price before the form, not after' },
        text: {
          uk: 'Пакет показує фінальну вартість із ski-pass і трансфером. Заявка потрібна для бронювання, а не для того, щоб дізнатись цифру.',
          en: 'Each package shows the final cost with ski-pass and transfer included. The form books a trip; it does not unlock a number.',
        },
      },
      {
        title: { uk: 'Три варіанти поруч, а не по черзі', en: 'Three options side by side, not one at a time' },
        text: {
          uk: 'Дати, готель, складність траси й ціна — в одній таблиці. Не треба відкривати три вкладки й тримати все в голові.',
          en: 'Dates, hotel, slope difficulty and price in one table. No opening three tabs and holding it all in your head.',
        },
      },
      {
        title: { uk: 'Вибір починається з дати, а не з країни', en: 'The choice starts with a date, not a country' },
        text: {
          uk: 'Люди планують відпустку від «коли я можу поїхати», а не від «яка країна». Сайт питає саме так.',
          en: 'People plan a holiday from "when can I go", not "which country". The site asks in that order.',
        },
      },
      {
        title: { uk: 'Видно, що НЕ входить у ціну', en: 'It shows what is NOT included' },
        text: {
          uk: 'Не дрібним шрифтом у договорі, а поруч із сумою. Це знімає половину питань і повернень.',
          en: 'Not in the small print of a contract but next to the total. That removes half the questions and refunds.',
        },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    seo: {
      title: {
        uk: 'AmstelSki — концепт сайту ski-турів',
        en: 'AmstelSki — a ski-tour website concept',
      },
      description: {
        uk: 'Концепт туроператора: фінальна ціна пакета на першому екрані, порівняння трьох напрямків в одній сітці, фільтр за тижнем виїзду.',
        en: 'A tour operator concept: final package price on the first screen, three destinations compared in one grid, filtering by departure week.',
      },
    },
  },

  {
    slug: 'kosmodent',
    order: 2,
    featured: true,
    sector: 'health',
    brand: 'Kosmodent',
    tagline: {
      uk: 'Стоматологія, яка називає ціну до першої процедури',
      en: 'A dental clinic that names the price before the first procedure',
    },
    summary: {
      uk: 'Концепт клініки, побудований навколо головного заперечення пацієнта: скільки це коштуватиме насправді.',
      en: 'A clinic concept built around the patient’s real objection: what will this actually cost.',
    },
    premise: {
      uk: 'Сайти стоматологій продають технології — томографи, матеріали, сертифікати. Пацієнта ж хвилює інше: скільки, як довго і що буде, якщо піде не так. Концепт відповідає саме на ці три питання.',
      en: 'Dental websites sell technology — scanners, materials, certificates. Patients care about three other things: how much, how long, and what happens if it goes wrong. The concept answers those.',
    },
    cover: {
      src: `${M}/kosmodent-thumb.svg`,
      alt: {
        uk: 'Головна сторінка концепту стоматології Kosmodent',
        en: 'Kosmodent dental clinic concept homepage',
      },
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    desktop: {
      src: `${M}/kosmodent-desktop.svg`,
      alt: {
        uk: 'Повна десктопна сторінка концепту Kosmodent: напрямки лікування, ціни, лікарі',
        en: 'Full Kosmodent desktop page: treatments, pricing, doctors',
      },
      width: 1600,
      height: 2522,
      placeholder: true,
    },
    mobile: {
      src: `${M}/kosmodent-mobile.svg`,
      alt: {
        uk: 'Повна мобільна сторінка концепту Kosmodent із записом на прийом',
        en: 'Full Kosmodent mobile page with appointment booking',
      },
      width: 390,
      height: 2374,
      placeholder: true,
    },
    improvements: [
      {
        title: { uk: 'Ціна як перший екран', en: 'Price as the first screen' },
        text: {
          uk: 'Діапазон вартості за напрямком видно одразу. Точна сума — після огляду, але порядок цифр пацієнт знає до візиту.',
          en: 'A price range per treatment is visible immediately. The exact figure follows the examination, but the order of magnitude is known before the visit.',
        },
      },
      {
        title: { uk: 'Гарантія письмово', en: 'Warranty in writing' },
        text: {
          uk: 'Термін гарантії вказано біля кожної послуги, а не в розділі «Про клініку».',
          en: 'The warranty period sits next to each service, not buried in an About page.',
        },
      },
      {
        title: { uk: 'Лікар, а не «наш спеціаліст»', en: 'A doctor, not "our specialist"' },
        text: {
          uk: 'Кожен напрямок веде до конкретного лікаря з практикою і кейсами. Запис — до людини, не в реєстратуру.',
          en: 'Each treatment leads to a named doctor with practice and cases. You book a person, not a reception desk.',
        },
      },
      {
        title: { uk: 'Розстрочка в калькуляторі', en: 'Instalments in the calculator' },
        text: {
          uk: 'Місячний платіж рахується там же, де вибирається послуга. Це знімає найчастіше заперечення.',
          en: 'The monthly payment is calculated where the service is chosen, which removes the most common objection.',
        },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    seo: {
      title: {
        uk: 'Kosmodent — концепт сайту стоматології',
        en: 'Kosmodent — a dental clinic website concept',
      },
      description: {
        uk: 'Trust-first концепт стоматології: діапазон цін на першому екрані, гарантія біля послуги, запис до конкретного лікаря, калькулятор розстрочки.',
        en: 'A trust-first dental concept: price ranges on the first screen, warranty next to each service, booking a named doctor, an instalment calculator.',
      },
    },
  },

  {
    slug: 'asklepiy',
    order: 3,
    featured: true,
    sector: 'health',
    brand: 'Asklepiy',
    tagline: {
      uk: 'Медичний центр із кабінетом пацієнта замість реєстратури',
      en: 'A medical centre with a patient account instead of a call desk',
    },
    summary: {
      uk: 'Концепт багатопрофільного центру, де запис, результати аналізів і історія звернень живуть в одному місці.',
      en: 'A multi-speciality centre concept where booking, lab results and visit history live in one place.',
    },
    premise: {
      uk: 'Класичний медичний сайт — це довідник із телефоном реєстратури. Ми переносимо все, що можна зробити без дзвінка, у кабінет пацієнта: запис, перенесення візиту, результати, висновки.',
      en: 'A classic medical site is a directory with a phone number. We move everything that does not require a call into the patient account: booking, rescheduling, results, reports.',
    },
    cover: {
      src: `${M}/asklepiy-thumb.svg`,
      alt: {
        uk: 'Головна сторінка концепту медичного центру Asklepiy',
        en: 'Asklepiy medical centre concept homepage',
      },
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    desktop: {
      src: `${M}/asklepiy-desktop.svg`,
      alt: {
        uk: 'Повна десктопна сторінка концепту Asklepiy: напрямки, лікарі, діагностика',
        en: 'Full Asklepiy desktop page: specialities, doctors, diagnostics',
      },
      width: 1600,
      height: 2522,
      placeholder: true,
    },
    mobile: {
      src: `${M}/asklepiy-mobile.svg`,
      alt: {
        uk: 'Повна мобільна сторінка концепту Asklepiy з онлайн-записом',
        en: 'Full Asklepiy mobile page with online booking',
      },
      width: 390,
      height: 2374,
      placeholder: true,
    },
    improvements: [
      {
        title: { uk: 'Запис без дзвінка', en: 'Booking without a call' },
        text: {
          uk: 'Вільні слоти конкретного лікаря видно на сайті. Перенесення й скасування — там само.',
          en: 'A specific doctor’s free slots are visible on the site. Rescheduling and cancellation live in the same place.',
        },
      },
      {
        title: { uk: 'Результати в кабінеті', en: 'Results in the account' },
        text: {
          uk: 'Аналізи приходять у кабінет із поясненням, що означає кожен показник поза нормою.',
          en: 'Lab results arrive in the account with an explanation of what each out-of-range value means.',
        },
      },
      {
        title: { uk: 'Навігація за симптомом', en: 'Navigation by symptom' },
        text: {
          uk: 'Пацієнт рідко знає, що йому потрібен гастроентеролог. Вхід у каталог — через скаргу, а не через назву спеціальності.',
          en: 'Patients rarely know they need a gastroenterologist. The catalogue is entered through a complaint, not a speciality name.',
        },
      },
      {
        title: { uk: 'Підготовка до візиту', en: 'Visit preparation' },
        text: {
          uk: 'Що взяти, чи можна їсти, скільки триватиме — на сторінці запису, а не в SMS за годину.',
          en: 'What to bring, whether you can eat, how long it takes — on the booking page, not in an SMS an hour before.',
        },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    seo: {
      title: {
        uk: 'Asklepiy — концепт сайту медичного центру',
        en: 'Asklepiy — a medical centre website concept',
      },
      description: {
        uk: 'Концепт медичного центру з кабінетом пацієнта: онлайн-запис до конкретного лікаря, результати аналізів із поясненнями, навігація за симптомом.',
        en: 'A medical centre concept with a patient account: online booking with a named doctor, lab results with plain-language explanations, symptom-first navigation.',
      },
    },
  },

  {
    slug: 'chudodievo',
    order: 4,
    featured: false,
    sector: 'hospitality',
    brand: 'Чудодієво',
    tagline: {
      uk: 'Заміська садиба, яку продає історія, а не прайс',
      en: 'A country estate sold by its story, not its price list',
    },
    summary: {
      uk: 'Концепт садиби з рестораном і готелем, де розповідь про місце не замінює бронювання, а підводить до нього.',
      en: 'A concept for an estate with a restaurant and hotel, where telling the story of the place leads to a booking instead of replacing one.',
    },
    premise: {
      uk: 'Заміські локації зазвичай виглядають як прайс-лист: ресторан, номери, банкети. Але обирають їх не за списком послуг, а за відчуттям. Тому сторінку побудували як прогулянку садибою — і в кожній точці цієї прогулянки одразу можна забронювати.',
      en: 'Country venues usually read like a price list: restaurant, rooms, banquets. But people do not choose them from a list of services — they choose by feel. So the page is built as a walk around the estate, and at every stop on that walk you can book straight away.',
    },
    cover: {
      src: `${M}/chudodievo-thumb.svg`,
      alt: {
        uk: 'Головна сторінка концепту садиби Чудодієво',
        en: 'Chudodievo country estate concept homepage',
      },
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    desktop: {
      src: `${M}/chudodievo-desktop.svg`,
      alt: {
        uk: 'Повна десктопна сторінка концепту Чудодієво: ресторан, готель, події, галерея',
        en: 'Full Chudodievo desktop page: restaurant, hotel, events, gallery',
      },
      width: 1600,
      height: 2870,
      placeholder: true,
    },
    mobile: {
      src: `${M}/chudodievo-mobile.svg`,
      alt: {
        uk: 'Повна мобільна сторінка концепту Чудодієво з бронюванням столу',
        en: 'Full Chudodievo mobile page with table booking',
      },
      width: 390,
      height: 2374,
      placeholder: true,
    },
    improvements: [
      {
        title: { uk: 'Розділи за приводом візиту', en: 'Sections by reason for visiting' },
        text: {
          uk: 'Не «ресторан / готель / зали», а «вечеря», «вихідні вдвох», «весілля». Людина одразу бачить свій випадок і що він коштує.',
          en: 'Not "restaurant / hotel / halls" but "dinner", "a weekend for two", "a wedding". A visitor immediately sees their own case and what it costs.',
        },
      },
      {
        title: { uk: 'Забронювати можна з будь-якого місця', en: 'You can book from anywhere on the page' },
        text: {
          uk: 'Кнопка є в кожному розділі, а не тільки вгорі й унизу сторінки. Людина не має гортати назад, коли вже вирішила.',
          en: 'The button is in every section, not just at the top and bottom. Nobody has to scroll back once they have decided.',
        },
      },
      {
        title: { uk: 'Галерея з контекстом', en: 'A gallery with context' },
        text: {
          uk: 'Кожне фото підписане: який зал, скільки гостей, який формат. Фото без підпису не продає.',
          en: 'Every photo is captioned: which hall, how many guests, what format. An uncaptioned photo sells nothing.',
        },
      },
      {
        title: { uk: 'Дорога як частина сторінки', en: 'The drive as part of the page' },
        text: {
          uk: 'Час у дорозі з Києва вказано біля кожного сценарію — це перше питання гостя.',
          en: 'Drive time from Kyiv sits next to every scenario — it is the guest’s first question.',
        },
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    seo: {
      title: {
        uk: 'Чудодієво — концепт сайту заміської садиби',
        en: 'Chudodievo — a country estate website concept',
      },
      description: {
        uk: 'Концепт садиби з рестораном і готелем: сторінка за сценаріями візиту, бронювання в кожному блоці, галерея з підписами, час у дорозі.',
        en: 'A country estate concept: the page organised by visit scenarios, booking in every block, a captioned gallery, and drive time up front.',
      },
    },
  },
]
