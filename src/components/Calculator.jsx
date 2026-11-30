import { Minus, Pin, Plus } from 'lucide-react'
import {
  AREA_MAX,
  AREA_MIN,
  CEILING_TYPES,
  EXTRA_CORNER_PRICE,
  INCLUDED_CORNERS,
  LIGHT_PRICE,
  calcEstimate,
  formatRub,
} from '../data.js'

function Counter({ label, hint, value, min, max, onChange, testId }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4">
      <div className="min-w-0">
        <p className="text-sm font-bold text-zinc-900 sm:text-base">{label}</p>
        <p className="mt-0.5 text-xs text-zinc-500">{hint}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`${label}: уменьшить`}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <output className="w-9 text-center text-lg font-extrabold text-zinc-900 tabular-nums" data-testid={testId}>
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`${label}: увеличить`}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-graphite text-white transition hover:bg-graphite-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default function Calculator({ value, onChange, onOrder }) {
  const { area, typeId, lights, corners } = value
  const estimate = calcEstimate(value)
  const set = (patch) => onChange({ ...value, ...patch })
  const fill = ((area - AREA_MIN) / (AREA_MAX - AREA_MIN)) * 100

  return (
    <section id="calc" className="bg-zinc-50 py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Калькулятор</p>
          <h2 className="section-title">Рассчитайте стоимость потолка за минуту</h2>
          <p className="mt-3 text-base text-zinc-600">
            Укажите площадь, тип полотна и количество светильников — цена пересчитается сразу.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:gap-6">
          <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-card sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="calc-area" className="text-sm font-bold text-zinc-900 sm:text-base">
                Площадь потолка
              </label>
              <p className="text-2xl leading-none font-extrabold text-zinc-900 tabular-nums sm:text-3xl">
                <span data-testid="calc-area-value">{area}</span>
                <span className="ml-1 text-base font-bold text-zinc-500">м²</span>
              </p>
            </div>
            <input
              id="calc-area"
              type="range"
              min={AREA_MIN}
              max={AREA_MAX}
              step="1"
              value={area}
              onChange={(e) => set({ area: Number(e.target.value) })}
              className="range mt-4"
              style={{ '--fill': `${fill}%` }}
              aria-valuetext={`${area} м²`}
            />
            <div className="mt-1 flex justify-between text-xs font-semibold text-zinc-400">
              <span>{AREA_MIN} м²</span>
              <span>{AREA_MAX} м²</span>
            </div>

            <fieldset className="mt-7">
              <legend className="text-sm font-bold text-zinc-900 sm:text-base">Тип полотна</legend>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
                {CEILING_TYPES.map((type) => {
                  const active = type.id === typeId
                  return (
                    <label
                      key={type.id}
                      className={`cursor-pointer rounded-2xl border-2 p-3 transition sm:p-4 ${
                        active
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-zinc-200 bg-white hover:border-zinc-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="ceiling-type"
                        value={type.id}
                        checked={active}
                        onChange={() => set({ typeId: type.id })}
                        className="sr-only"
                      />
                      <span className="block text-sm leading-tight font-bold text-zinc-900 sm:text-base">
                        {type.short}
                      </span>
                      <span className="mt-1 block text-xs font-semibold text-zinc-500 sm:text-sm">
                        от {formatRub(type.price)}/м²
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="mt-7 grid gap-3">
              <Counter
                label="Светильники"
                hint={`от ${formatRub(LIGHT_PRICE)}/шт`}
                value={lights}
                min={0}
                max={60}
                onChange={(lights) => set({ lights })}
                testId="calc-lights-value"
              />
              <Counter
                label="Углы"
                hint={`${INCLUDED_CORNERS} включены, далее ${formatRub(EXTRA_CORNER_PRICE)}/шт`}
                value={corners}
                min={INCLUDED_CORNERS}
                max={30}
                onChange={(corners) => set({ corners })}
                testId="calc-corners-value"
              />
            </div>
          </div>

          <div className="flex flex-col rounded-3xl bg-graphite p-6 text-white shadow-card sm:p-8">
            <p className="text-sm font-semibold text-zinc-400">Ориентировочная стоимость</p>
            <p className="mt-2 text-4xl leading-none font-extrabold tracking-tight text-amber-400 tabular-nums sm:text-5xl" aria-live="polite">
              <span className="text-xl font-bold text-zinc-400 sm:text-2xl">от</span>{' '}
              <span data-testid="calc-total">{formatRub(estimate.total)}</span>
            </p>

            <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-400">
                  {estimate.type.short}, {area} м² × {formatRub(estimate.type.price)}
                </dt>
                <dd className="font-bold whitespace-nowrap tabular-nums">{formatRub(estimate.canvas)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-400">
                  Светильники, {lights} шт × {formatRub(LIGHT_PRICE)}
                </dt>
                <dd className="font-bold whitespace-nowrap tabular-nums">{formatRub(estimate.lightsCost)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-400">
                  Доп. углы, {estimate.extraCorners} шт × {formatRub(EXTRA_CORNER_PRICE)}
                </dt>
                <dd className="font-bold whitespace-nowrap tabular-nums">{formatRub(estimate.cornersCost)}</dd>
              </div>
            </dl>

            <p className="mt-6 text-xs leading-relaxed text-zinc-400">
              Расчёт предварительный. Точную цену мастер назовёт на бесплатном замере — без скрытых доплат.
            </p>

            <button type="button" onClick={() => onOrder(value)} className="btn btn-accent mt-6 w-full px-4 py-4 lg:mt-auto">
              <Pin className="h-5 w-5 shrink-0" aria-hidden="true" />
              Закрепить расчет и вызвать замерщика
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
