import {
  ArrowRight,
  BadgeRussianRuble,
  CalendarCheck,
  Hammer,
  Lightbulb,
  PhoneCall,
  Quote,
  Ruler,
  Sparkles,
} from 'lucide-react'
import { CEILING_TYPES, LIGHT_PRICE, REVIEWS, formatRub } from '../data.js'

export function Prices({ onPick }) {
  return (
    <section id="prices" className="py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Каталог</p>
          <h2 className="section-title">Виды потолков и цены</h2>
          <p className="mt-3 text-base text-zinc-600">
            Подберём полотно под ваш интерьер и бюджет. На замер мастер привозит образцы — можно посмотреть фактуру вживую и сразу выбрать освещение.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CEILING_TYPES.map((type) => (
            <article
              key={type.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-card transition hover:-translate-y-1"
            >
              <div className="overflow-hidden bg-zinc-200">
                <img
                  src={type.image}
                  alt={type.alt}
                  width="900"
                  height="640"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg leading-snug font-extrabold text-zinc-900">{type.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{type.description}</p>
                <p className="mt-4 text-2xl font-extrabold text-zinc-900">
                  <span className="text-sm font-bold text-zinc-500">от</span>{' '}
                  {formatRub(type.price)}
                  <span className="text-sm font-bold text-zinc-500">/м²</span>
                </p>
                <a
                  href="#calc"
                  onClick={() => onPick(type.id)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 transition hover:text-amber-600"
                >
                  Рассчитать стоимость
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-3xl bg-zinc-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-graphite text-amber-400">
              <Lightbulb className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-base font-extrabold text-zinc-900">Установка точечного светильника</p>
              <p className="text-sm text-zinc-600">Поможем рассчитать количество и расположение света</p>
            </div>
          </div>
          <p className="text-2xl font-extrabold whitespace-nowrap text-zinc-900">
            <span className="text-sm font-bold text-zinc-500">от</span>{' '}
            {formatRub(LIGHT_PRICE)}
            <span className="text-sm font-bold text-zinc-500">/шт</span>
          </p>
        </div>

        <p className="mt-4 text-xs text-zinc-500">
          Цены ориентировочные и не являются публичной офертой. Точная стоимость зависит от помещения и
          рассчитывается на бесплатном замере.
        </p>
      </div>
    </section>
  )
}

const WHY = [
  {
    icon: CalendarCheck,
    title: 'Замер в день обращения и монтаж на следующий день',
    text: 'Не нужно ждать неделями: приезжаем на замер сегодня, а завтра у вас уже готовый потолок.',
  },
  {
    icon: Lightbulb,
    title: 'Помощь с подбором полотна и света',
    text: 'Подскажем фактуру и цвет под ваш интерьер, рассчитаем количество и расположение светильников.',
  },
  {
    icon: BadgeRussianRuble,
    title: 'Честный ценник без скрытых доплат',
    text: 'Стоимость фиксируем на замере. Она не вырастет в день монтажа — и по карману не бьёт.',
  },
  {
    icon: Sparkles,
    title: 'Оставляем после себя чистоту',
    text: 'Работаем аккуратно и убираем за собой — вам не придётся отмывать квартиру после монтажа.',
  },
]

export function Why() {
  return (
    <section id="why" className="bg-graphite py-16 text-white sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow text-amber-400">Преимущества</p>
          <h2 className="section-title text-white">Почему выбирают ПрофПотолки</h2>
          <p className="mt-3 text-base text-zinc-400">То, за что нас благодарят клиенты в отзывах на 2ГИС.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-zinc-950">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg leading-snug font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  {
    icon: PhoneCall,
    title: 'Заявка',
    text: 'Звоните, пишите в WhatsApp или оставляйте заявку на сайте — согласуем удобное время.',
  },
  {
    icon: Ruler,
    title: 'Бесплатный замер',
    text: 'В день обращения мастер делает замер, помогает выбрать полотно и свет, называет точную цену.',
  },
  {
    icon: Hammer,
    title: 'Монтаж',
    text: 'Уже на следующий день устанавливаем потолок и светильники — аккуратно и быстро.',
  },
  {
    icon: Sparkles,
    title: 'Уборка и сдача',
    text: 'Убираем за собой, показываем результат. Вы принимаете готовый потолок.',
  },
]

export function Steps() {
  return (
    <section id="steps" className="py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">4 шага от заявки до готового потолка</p>
          <h2 className="section-title">Как мы работаем</h2>
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="relative rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-900">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-4xl leading-none font-extrabold text-amber-500/90 tabular-nums" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-zinc-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-zinc-50 py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Отзывы</p>
          <h2 className="section-title">Отзывы клиентов с 2ГИС</h2>
          <p className="mt-3 text-base text-zinc-600">Реальные отзывы наших клиентов — публикуем дословно.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure key={review.name} className="flex flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-card">
              <Quote className="h-8 w-8 text-amber-500" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-zinc-800">«{review.text}»</blockquote>
              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-100 pt-5">
                <span className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-graphite text-sm font-extrabold text-amber-400"
                    aria-hidden="true"
                  >
                    {review.name[0]}
                  </span>
                  <span className="text-sm leading-tight font-bold text-zinc-900">{review.name}</span>
                </span>
                <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold whitespace-nowrap text-emerald-700">
                  Отзыв с 2ГИС
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
