import matteImg from './assets/photos/matte.jpg'
import satinImg from './assets/photos/satin.jpg'
import glossImg from './assets/photos/gloss.jpg'
import shadowImg from './assets/photos/shadow.jpg'

export const COMPANY = {
  name: 'ПрофПотолки',
  city: 'Екатеринбург',
  address: 'г. Екатеринбург, ул. Новостроя, 1а, офис 111а, 1 этаж',
  phones: [
    { label: '+7 905 808-67-71', href: 'tel:+79058086771' },
    { label: '+7 912 212-58-17', href: 'tel:+79122125817' },
  ],
  whatsapp: 'https://wa.me/79058086771',
  mapUrl: 'https://yandex.ru/maps/?text=' + encodeURIComponent('Екатеринбург, ул. Новостроя, 1а'),
}

export const CEILING_TYPES = [
  {
    id: 'matte',
    short: 'Матовый',
    title: 'Матовый потолок',
    price: 590,
    image: matteImg,
    alt: 'Кухня-гостиная с белым матовым натяжным потолком и световой линией',
    description:
      'Ровная поверхность без бликов — выглядит как идеально выкрашенный потолок. Универсальный выбор для любой комнаты.',
  },
  {
    id: 'satin',
    short: 'Сатин',
    title: 'Сатиновый потолок',
    price: 650,
    image: satinImg,
    alt: 'Гостиная с сатиновым натяжным потолком и мягкой подсветкой по контуру',
    description:
      'Лёгкий шелковистый отлив мягко рассеивает свет. Хорош для спальни и гостиной, где хочется уюта.',
  },
  {
    id: 'gloss',
    short: 'Глянец',
    title: 'Глянцевый потолок',
    price: 650,
    image: glossImg,
    alt: 'Современная гостиная с глянцевым натяжным потолком и световыми линиями',
    description:
      'Отражает свет и интерьер, визуально делает комнату выше и просторнее. Отличное решение для небольших помещений.',
  },
  {
    id: 'shadow',
    short: 'Теневой профиль',
    title: 'Теневой профиль / парящий потолок',
    price: 1250,
    image: shadowImg,
    alt: 'Интерьер с парящим натяжным потолком и подсветкой по периметру',
    description:
      'Потолок без плинтуса: аккуратный теневой зазор или светодиодная лента по периметру создают эффект парения.',
  },
]

export const LIGHT_PRICE = 450
export const INCLUDED_CORNERS = 4
export const EXTRA_CORNER_PRICE = 150
export const AREA_MIN = 6
export const AREA_MAX = 100

export const REVIEWS = [
  {
    name: 'Екатерина Каратаева',
    text: 'Сделали потолок, быстро и красиво)) спасибо большое. Советую',
  },
  {
    name: 'Евгений Брусницын',
    text: 'Ребята знают свою работу, работают быстро и качественно. И ценник по карману не бьет! После себя оставили чистоту',
  },
  {
    name: 'Ксения Брусницына',
    text: 'В этот же день замер, все обговорили. На следующий день монтаж',
  },
]

export const formatRub = (value) => new Intl.NumberFormat('ru-RU').format(Math.round(value)) + ' ₽'

export function plural(n, [one, few, many]) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

export function calcEstimate({ area, typeId, lights, corners }) {
  const type = CEILING_TYPES.find((t) => t.id === typeId) ?? CEILING_TYPES[0]
  const extraCorners = Math.max(0, corners - INCLUDED_CORNERS)
  const canvas = area * type.price
  const lightsCost = lights * LIGHT_PRICE
  const cornersCost = extraCorners * EXTRA_CORNER_PRICE
  return { type, extraCorners, canvas, lightsCost, cornersCost, total: canvas + lightsCost + cornersCost }
}

export function describeEstimate(params) {
  const { type, total } = calcEstimate(params)
  return [
    `Площадь: ${params.area} м²`,
    `Полотно: ${type.short.toLowerCase()}`,
    `Светильники: ${params.lights} шт`,
    `Углы: ${params.corners}`,
    `Ориентировочно: от ${formatRub(total)}`,
  ]
}
