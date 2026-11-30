import { useId, useState } from 'react'
import { CircleCheck, MessageCircle, Send } from 'lucide-react'
import { COMPANY, describeEstimate } from '../data.js'

function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  if (digits[0] === '8') digits = '7' + digits.slice(1)
  if (digits[0] !== '7') digits = '7' + digits
  digits = digits.slice(0, 11)
  let out = '+7'
  if (digits.length > 1) out += ' ' + digits.slice(1, 4)
  if (digits.length > 4) out += ' ' + digits.slice(4, 7)
  if (digits.length > 7) out += '-' + digits.slice(7, 9)
  if (digits.length > 9) out += '-' + digits.slice(9, 11)
  return out
}

export default function LeadForm({ estimate = null, dark = false, autoFocus = false, submitLabel = 'Вызвать замерщика' }) {
  const uid = useId()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const summary = estimate ? describeEstimate(estimate) : null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Пожалуйста, укажите имя.')
      return
    }
    if (phone.replace(/\D/g, '').length < 11) {
      setError('Пожалуйста, укажите телефон полностью — 10 цифр после +7.')
      return
    }
    setError('')
    setSent(true)
  }

  if (sent) {
    const message = [
      `Здравствуйте! Меня зовут ${name.trim()}, хочу вызвать замерщика.`,
      `Мой телефон: ${phone}.`,
      ...(summary ? ['Мой расчёт на сайте:', ...summary] : []),
    ].join('\n')

    return (
      <div role="status" aria-live="polite" className="animate-fade-in py-2 text-center" data-testid="lead-success">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
          <CircleCheck className="h-9 w-9" aria-hidden="true" />
        </div>
        <p className={`mt-5 text-xl leading-snug font-extrabold ${dark ? 'text-white' : 'text-zinc-900'}`}>
          Заявка принята! Мастер ПрофПотолки свяжется с вами в ближайшее время
        </p>
        <p className={`mt-3 text-sm ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
          {name.trim()}, перезвоним на номер <span className="whitespace-nowrap">{phone}</span>.
        </p>
        <a
          href={`${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp mt-6 w-full"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Продублировать в WhatsApp
        </a>
      </div>
    )
  }

  const labelClass = `mb-1.5 block text-sm font-semibold ${dark ? 'text-zinc-200' : 'text-zinc-700'}`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {summary && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4" data-testid="lead-summary">
          <p className="text-xs font-bold tracking-wider text-amber-700 uppercase">Ваш расчёт закреплён</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-800">
            {summary.map((line) => (
              <li key={line} className="last:pt-1 last:text-base last:font-extrabold last:text-zinc-900">
                {line}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor={`${uid}-name`} className={labelClass}>
          Имя
        </label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          autoComplete="name"
          autoFocus={autoFocus}
          placeholder="Как к вам обращаться"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field"
        />
      </div>

      <div>
        <label htmlFor={`${uid}-phone`} className={labelClass}>
          Телефон
        </label>
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+7 ___ ___-__-__"
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
          className="field"
        />
      </div>

      {error && (
        <p role="alert" className={`text-sm font-semibold ${dark ? 'text-amber-300' : 'text-red-600'}`}>
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-accent w-full">
        <Send className="h-5 w-5" aria-hidden="true" />
        {submitLabel}
      </button>

      <p className={`text-center text-xs ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
        Замер бесплатный. Перезвоним и согласуем удобное время.
      </p>
    </form>
  )
}
