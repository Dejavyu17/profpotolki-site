import { Check, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import contactImg from '../assets/photos/contact.jpg'
import { COMPANY } from '../data.js'
import LeadForm from './LeadForm.jsx'
import { Logo } from './Header.jsx'

const YEAR = new Date().getFullYear()

const PROMISES = [
  'Замер бесплатный — в день обращения',
  'Поможем выбрать полотно и освещение',
  'Монтаж уже на следующий день',
]

export function Contacts() {
  return (
    <section id="contacts" className="py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Контакты</p>
          <h2 className="section-title">Вызовите замерщика — приедем сегодня</h2>
          <p className="mt-3 text-base text-zinc-600">
            Позвоните, напишите в WhatsApp или оставьте заявку — замер бесплатный.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-card">
            <img
              src={contactImg}
              alt="Гостиная с натяжным потолком и подсветкой"
              width="1200"
              height="800"
              loading="lazy"
              className="h-44 w-full bg-zinc-200 object-cover sm:h-56"
            />
            <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Адрес офиса</p>
                  <address className="mt-1 text-base leading-snug font-bold text-zinc-900 not-italic">
                    {COMPANY.address}
                  </address>
                  <a
                    href={COMPANY.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-600"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Показать на карте
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Телефоны</p>
                  <ul className="mt-1 space-y-1">
                    {COMPANY.phones.map((phone) => (
                      <li key={phone.href}>
                        <a
                          href={phone.href}
                          className="text-xl font-extrabold whitespace-nowrap text-zinc-900 transition hover:text-amber-600"
                        >
                          {phone.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp mt-auto w-full py-4"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Написать в WhatsApp
              </a>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl bg-graphite p-6 text-white shadow-card sm:p-8">
            <h3 className="text-2xl font-extrabold tracking-tight">Оставьте заявку на бесплатный замер</h3>
            <p className="mt-2 mb-6 text-sm text-zinc-400">
              Перезвоним, ответим на вопросы и договоримся о времени приезда мастера.
            </p>
            <LeadForm dark submitLabel="Отправить заявку" />
            <ul className="mt-8 grid gap-3 border-t border-white/10 pt-6 text-sm font-semibold text-zinc-200 lg:mt-auto">
              {PROMISES.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 text-zinc-950">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-graphite text-zinc-300">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
            Установка натяжных потолков в Екатеринбурге: замер в день обращения, монтаж на следующий день.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Телефоны</p>
          <ul className="mt-3 space-y-2">
            {COMPANY.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="text-lg font-extrabold whitespace-nowrap text-white transition hover:text-amber-400">
                  {phone.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={COMPANY.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-4 px-4 py-2.5 text-sm sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        <div>
          <p className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Адрес</p>
          <address className="mt-3 text-sm leading-relaxed text-zinc-200 not-italic">{COMPANY.address}</address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-zinc-500 sm:flex-row sm:justify-between">
          <p>© {YEAR} ПрофПотолки, Екатеринбург</p>
          <p>Цены на сайте ориентировочные и не являются публичной офертой.</p>
        </div>
      </div>
    </footer>
  )
}
