import { Phone, Ruler } from 'lucide-react'
import { COMPANY } from '../data.js'

const NAV = [
  { href: '#calc', label: 'Калькулятор' },
  { href: '#prices', label: 'Цены' },
  { href: '#why', label: 'Преимущества' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
]

export function Logo({ light = false }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="ПрофПотолки — Екатеринбург">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${light ? 'bg-white/10' : 'bg-graphite'}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" strokeLinecap="round">
          <path d="M4 7h16" stroke="#f59e0b" strokeWidth="2.6" />
          <path d="M7 12v6M12 12v6M17 12v6" stroke="#fafafa" strokeWidth="2.2" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-zinc-900'}`}>
          Проф<span className="text-amber-500">Потолки</span>
        </span>
        <span className={`mt-1 block text-xs font-semibold ${light ? 'text-zinc-400' : 'text-zinc-500'}`}>
          Екатеринбург
        </span>
      </span>
    </a>
  )
}

export default function Header({ onOrder }) {
  const phone = COMPANY.phones[0]

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="bg-graphite text-white sm:hidden">
        <div className="container-page flex h-8 items-center justify-between text-xs">
          <span className="text-zinc-300">Бесплатный замер сегодня</span>
          <a href={phone.href} className="flex items-center gap-1.5 text-[13px] font-bold">
            <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            {phone.label}
          </a>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Разделы сайта">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-zinc-600 transition hover:text-zinc-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={phone.href}
            className="hidden items-center gap-2 text-base font-extrabold whitespace-nowrap text-zinc-900 transition hover:text-amber-600 sm:flex"
          >
            <Phone className="h-4 w-4 text-amber-500" aria-hidden="true" />
            {phone.label}
          </a>
          <button type="button" onClick={onOrder} className="btn btn-accent px-3.5 py-2.5 text-[13px] whitespace-nowrap sm:px-5 sm:text-sm">
            <Ruler className="hidden h-4 w-4 min-[400px]:block" aria-hidden="true" />
            Вызвать замерщика
          </button>
        </div>
      </div>
    </header>
  )
}
