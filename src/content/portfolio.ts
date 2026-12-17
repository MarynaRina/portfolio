import { l } from '../i18n'
import type { Page } from '../navigation'

export const contacts = {
  telegram: '',
  whatsapp: '',
}

export const prices = [
  {
    title: l('Лендінг', 'Landing page'),
    description: l(
      'Одна сторінка: хто ви, що робите, скільки коштує, як записатись',
      'Jedna strona: kim jesteś, co robisz, ile to kosztuje, jak się umówić',
    ),
    from: 900,
  },
  {
    title: l('Сайт на 4–6 сторінок', 'Strona firmowa, 4–6 podstron'),
    description: l(
      'Послуги, ціни, галерея, контакти, версія для телефона',
      'Usługi, ceny, galeria, kontakt, wersja na telefon',
    ),
    from: 2000,
  },
  {
    title: l('Простий бот', 'Prosty bot'),
    description: l(
      'Відповідає на часті питання та приймає заявки',
      'Odpowiada na częste pytania i przyjmuje zgłoszenia',
    ),
    from: 600,
  },
  {
    title: l('Бот із записом або оплатою', 'Bot z rezerwacją lub płatnością'),
    description: l(
      'Вільні години, нагадування клієнтам, сповіщення власнику',
      'Wolne terminy, przypomnienia dla klientów, powiadomienia dla właściciela',
    ),
    from: 1500,
  },
  {
    title: l('Мобільний застосунок', 'Aplikacja mobilna'),
    description: l(
      'Android на Kotlin або Android та iOS на React Native',
      'Android w Kotlinie albo Android i iOS w React Native',
    ),
    from: 5000,
  },
  {
    title: l('Виправити або доробити', 'Poprawki i naprawa błędów'),
    description: l(
      'Баги, нові функції, сайт або застосунок, який хтось не закінчив',
      'Błędy, nowe funkcje, strona lub aplikacja, której ktoś nie dokończył',
    ),
    from: 150,
  },
]

export const demos: { page: Page; name: string; title: ReturnType<typeof l>; description: ReturnType<typeof l> }[] = [
  {
    page: 'salon',
    name: 'Lumi Studio',
    title: l('Сайт б’юті-салону', 'Strona salonu beauty'),
    description: l(
      'Послуги, ціни та онлайн-запис на зручний час.',
      'Usługi, ceny i rezerwacja online na wygodną godzinę.',
    ),
  },
  {
    page: 'barber',
    name: 'Oskar Barber',
    title: l('Бот для запису', 'Bot do rezerwacji'),
    description: l(
      'Клієнт записується в чаті, власник одразу бачить запис.',
      'Klient umawia się na czacie, właściciel od razu widzi rezerwację.',
    ),
  },
  {
    page: 'cafe',
    name: 'Ziarno',
    title: l('Меню для кав’ярні', 'Menu dla kawiarni'),
    description: l(
      'Гість сканує QR на столику й замовляє з телефона.',
      'Gość skanuje QR na stoliku i zamawia z telefonu.',
    ),
  },
]

export const steps = [
  {
    title: l('Ви пишете', 'Piszesz'),
    description: l('Пара речень про бізнес і що хочете отримати.', 'Kilka zdań o firmie i o tym, czego potrzebujesz.'),
  },
  {
    title: l('Я називаю ціну', 'Podaję cenę'),
    description: l('Ціну та термін ви знаєте до початку роботи.', 'Cenę i termin znasz przed rozpoczęciem pracy.'),
  },
  {
    title: l('Роблю і показую', 'Robię i pokazuję'),
    description: l('50% на старті. Бачите проміжні версії та правите.', '50% na start. Widzisz kolejne wersje i zgłaszasz poprawki.'),
  },
  {
    title: l('Запускаємо', 'Uruchamiamy'),
    description: l('Здаю готове, пояснюю, як користуватись. Решта 50%.', 'Oddaję gotowy projekt i pokazuję, jak go używać. Pozostałe 50%.'),
  },
]
