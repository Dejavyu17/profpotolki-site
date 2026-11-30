import { ArrowRight, CalendarCheck, Check, Ruler } from 'lucide-react'
import heroImg from '../assets/photos/hero.jpg'

const POINTS = ['Бесплатный замер в день обращения', 'Монтаж уже на следующий день', 'Убираем за собой после работ']

export default function Hero({ onOrder }) {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-zinc-50 to-white pt-24 sm:pt-16">
      <div className="container-page grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
            Установка натяжных потолков · от 590 ₽/м²
          </p>

          <h1 className="mt-5 text-[2rem] leading-[1.12] font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.4rem]">
            Натяжные потолки в Екатеринбурге —{' '}
            <span className="text-amber-600">замер сегодня, монтаж уже завтра</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Поможем подобрать полотно и освещение под ваш интерьер, аккуратно смонтируем потолок и оставим после
            себя чистоту — убираем за собой сами.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#calc" className="btn btn-accent px-6 py-4">
              Рассчитать стоимость
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <button type="button" onClick={onOrder} className="btn btn-dark px-6 py-4">
              <Ruler className="h-5 w-5" aria-hidden="true" />
              Вызвать замерщика
            </button>
          </div>

          <ul className="mt-8 grid gap-2.5 text-sm font-semibold text-zinc-700 sm:text-[15px]">
            {POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-graphite text-amber-400">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl bg-zinc-200 shadow-card">
            <img
              src={heroImg}
              alt="Современная гостиная с натяжным потолком и световыми линиями"
              width="1600"
              height="1100"
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/5.2]"
            />
          </div>

          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-card sm:left-6 lg:-left-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-zinc-950">
              <CalendarCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold text-zinc-900">Замер — сегодня</span>
              <span className="block text-sm font-semibold text-zinc-500">Монтаж — завтра</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
