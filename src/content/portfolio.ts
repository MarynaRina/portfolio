import { l, type Localized } from '../language'
import type { Page } from '../navigation'

export const contacts = {
  telegram: '@riinqq',
  whatsapp: '@riinqq',
  facebook: 'https://www.facebook.com/profile.php?id=61598161620452',
}

export type WorkItem = {
  page: Exclude<Page, 'home'>
  name: string
  kind: Localized
  description: Localized
  tags: Localized[]
  image: string
  width: number
  height: number
}

export const work: WorkItem[] = [
  {
    page: 'salon',
    name: 'Lumi Studio',
    kind: l('Beauty salon website', 'Сайт салону краси', 'Strona salonu beauty'),
    description: l(
      'Services, prices, a gallery and online booking. Clients pick a time themselves instead of texting back and forth.',
      'Послуги, ціни, галерея та онлайн-запис. Клієнти самі обирають час і не переписуються з вами по сто разів.',
      'Usługi, ceny, galeria i rezerwacja online. Klienci sami wybierają termin, bez wymiany wiadomości w kółko.',
    ),
    tags: [
      l('Website', 'Сайт', 'Strona'),
      l('Online booking', 'Онлайн-запис', 'Rezerwacja online'),
      l('Mobile-first', 'Для телефонів', 'Na telefony'),
    ],
    image: 'renders/salon.webp',
    width: 1600,
    height: 1200,
  },
  {
    page: 'barber',
    name: 'Oskar Barber',
    kind: l('Booking bot', 'Бот для запису', 'Bot do rezerwacji'),
    description: l(
      'A chat bot that books a haircut in a few taps and drops it straight into the owner’s schedule, day and night.',
      'Чат-бот записує на стрижку за кілька дотиків і одразу додає запис у розклад власника, вдень і вночі.',
      'Czat-bot umawia na strzyżenie w kilka kliknięć i od razu dodaje wizytę do grafiku właściciela, w dzień i w nocy.',
    ),
    tags: [
      l('Telegram bot', 'Telegram-бот', 'Bot na Telegramie'),
      l('Booking', 'Запис', 'Rezerwacje'),
      l('Owner dashboard', 'Панель власника', 'Panel właściciela'),
    ],
    image: 'renders/barber.webp',
    width: 1200,
    height: 1200,
  },
  {
    page: 'cafe',
    name: 'Ziarno',
    kind: l('QR menu for a café', 'QR-меню для кав’ярні', 'Menu QR dla kawiarni'),
    description: l(
      'Guests scan a code on the table, browse the menu with photos and order from their phone. No app to install.',
      'Гість сканує код на столику, дивиться меню з фото й замовляє з телефона. Нічого встановлювати не треба.',
      'Gość skanuje kod na stoliku, przegląda menu ze zdjęciami i zamawia z telefonu. Bez instalowania aplikacji.',
    ),
    tags: [
      l('Web app', 'Вебзастосунок', 'Aplikacja webowa'),
      l('QR menu', 'QR-меню', 'Menu QR'),
      l('Ordering', 'Замовлення', 'Zamówienia'),
    ],
    image: 'renders/cafe.webp',
    width: 1200,
    height: 1200,
  },
]

export const audiences = [
  l('Beauty salons', 'Салони краси', 'Salony beauty'),
  l('Barbershops', 'Барбершопи', 'Barbershopy'),
  l('Cafés', 'Кав’ярні', 'Kawiarnie'),
  l('Dental clinics', 'Стоматології', 'Gabinety dentystyczne'),
  l('Car services', 'СТО', 'Warsztaty samochodowe'),
  l('Tutors', 'Репетитори', 'Korepetytorzy'),
  l('Photographers', 'Фотографи', 'Fotografowie'),
  l('Fitness studios', 'Фітнес-студії', 'Studia fitness'),
]

export type Price = { title: Localized; description: Localized; from: number; note?: Localized }

export const prices: Price[] = [
  {
    title: l('Landing page', 'Лендінг', 'Landing page'),
    description: l(
      'One page that explains what you do, what it costs and how to book.',
      'Одна сторінка: чим ви займаєтесь, скільки це коштує і як записатись.',
      'Jedna strona: czym się zajmujesz, ile to kosztuje i jak się umówić.',
    ),
    from: 300,
  },
  {
    title: l('Business website', 'Сайт для бізнесу', 'Strona firmowa'),
    description: l(
      '4–6 pages: services, prices, gallery, contacts. Looks great on phones.',
      '4–6 сторінок: послуги, ціни, галерея, контакти. Чудово виглядає на телефоні.',
      '4–6 podstron: usługi, ceny, galeria, kontakt. Świetnie wygląda na telefonie.',
    ),
    from: 700,
  },
  {
    title: l('Simple bot', 'Простий бот', 'Prosty bot'),
    description: l(
      'Answers common questions and collects requests from your clients.',
      'Відповідає на типові питання та збирає заявки від клієнтів.',
      'Odpowiada na typowe pytania i zbiera zgłoszenia od klientów.',
    ),
    from: 150,
  },
  {
    title: l('Booking or payment bot', 'Бот із записом або оплатою', 'Bot z rezerwacją lub płatnością'),
    description: l(
      'Free time slots, reminders for clients, instant notifications for you.',
      'Вільні години, нагадування клієнтам, миттєві сповіщення вам.',
      'Wolne terminy, przypomnienia dla klientów, natychmiastowe powiadomienia dla Ciebie.',
    ),
    from: 400,
    note: l('Great for salons', 'Ідеально для салонів', 'Idealny dla salonów'),
  },
  {
    title: l('Mobile app', 'Мобільний застосунок', 'Aplikacja mobilna'),
    description: l(
      'Android in Kotlin, or Android and iOS together in React Native.',
      'Android на Kotlin або Android та iOS разом на React Native.',
      'Android w Kotlinie albo Android i iOS razem w React Native.',
    ),
    from: 1500,
  },
  {
    title: l('Fixes and improvements', 'Правки та доопрацювання', 'Poprawki i ulepszenia'),
    description: l(
      'Bugs, new features, or a project someone else never finished.',
      'Баги, нові функції або проєкт, який хтось не закінчив.',
      'Błędy, nowe funkcje albo projekt, którego ktoś nie dokończył.',
    ),
    from: 50,
  },
]

export const process = [
  {
    title: l('You write to us', 'Ви пишете нам', 'Piszesz do nas'),
    description: l(
      'A few sentences about your business and what you want to get.',
      'Кілька речень про ваш бізнес і що ви хочете отримати.',
      'Kilka zdań o Twojej firmie i o tym, czego oczekujesz.',
    ),
  },
  {
    title: l('We send a price', 'Ми називаємо ціну', 'Podajemy cenę'),
    description: l(
      'You know the price and the date before any work begins.',
      'Ціну й термін ви знаєте до початку роботи.',
      'Cenę i termin znasz przed rozpoczęciem pracy.',
    ),
  },
  {
    title: l('We build, you watch', 'Ми робимо, ви бачите', 'My budujemy, Ty widzisz'),
    description: l(
      '50% to start. You see early versions and tell me what to change.',
      '50% на старті. Ви бачите ранні версії й кажете, що змінити.',
      '50% na start. Widzisz wczesne wersje i mówisz, co zmienić.',
    ),
  },
  {
    title: l('We launch', 'Запускаємо', 'Uruchamiamy'),
    description: l(
      'We hand over the finished work and show you how to use it. The other 50%.',
      'Ми передаємо готову роботу й показуємо, як нею користуватись. Решта 50%.',
      'Przekazujemy gotowy projekt i pokazujemy, jak z niego korzystać. Pozostałe 50%.',
    ),
  },
]

export const faq = [
  {
    question: l('How long does a project take?', 'Скільки триває проєкт?', 'Ile trwa projekt?'),
    answer: l(
      'It depends on the size. You get a date together with the price, before we start.',
      'Залежить від розміру. Дату ви дізнаєтесь разом із ціною, до початку роботи.',
      'To zależy od wielkości projektu. Termin poznasz razem z ceną, przed startem.',
    ),
  },
  {
    question: l(
      'Do I need my own domain and hosting?',
      'Чи потрібні мені свій домен і хостинг?',
      'Czy potrzebuję własnej domeny i hostingu?',
    ),
    answer: l(
      'If you have them, great. If not, we will help you choose and set them up. A domain is paid to the registrar, usually once a year.',
      'Якщо є, чудово. Якщо ні, допоможемо обрати й налаштувати. Домен оплачується реєстратору, зазвичай раз на рік.',
      'Jeśli je masz, świetnie. Jeśli nie, pomożemy je wybrać i skonfigurować. Domenę opłaca się u rejestratora, zwykle raz w roku.',
    ),
  },
  {
    question: l(
      'Can I change texts and prices myself?',
      'Чи зможу я самостійно змінювати тексти й ціни?',
      'Czy mogę samodzielnie zmieniać teksty i ceny?',
    ),
    answer: l(
      'We decide that at the start. We can build the site so the things you change often are easy to edit.',
      'Це обговорюємо на старті. Ми можемо зробити сайт так, щоб те, що ви змінюєте часто, було легко редагувати.',
      'Ustalamy to na początku. Możemy zbudować stronę tak, żeby rzeczy, które często zmieniasz, łatwo się edytowało.',
    ),
  },
  {
    question: l('How does payment work?', 'Як відбувається оплата?', 'Jak wygląda płatność?'),
    answer: l(
      '50% to start and 50% when the work is finished. Nothing is hidden, the price you hear is the price you pay.',
      '50% на старті й 50% після завершення роботи. Нічого прихованого: ціна, яку ви почули, і є ціною.',
      '50% na start i 50% po zakończeniu pracy. Bez ukrytych kosztów: cena, którą słyszysz, to cena, którą płacisz.',
    ),
  },
]
