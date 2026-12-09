export const STATUS_NEW = 'Новый'
export const STATUS_DONE = 'Отработан'
export const STATUS_CANCELLED = 'Отменён'

export const STATUSES = [STATUS_NEW, STATUS_DONE, STATUS_CANCELLED]

export const STATUS_COLORS = {
  [STATUS_NEW]: 'primary',
  [STATUS_DONE]: 'positive',
  [STATUS_CANCELLED]: 'grey-7'
}

export const DIRECTIONS = [
  { label: 'Покупка', value: 'buy' },
  { label: 'Продажа', value: 'sell' }
]

export const SOURCES = ['Интерфакс', 'РБК', 'ТАСС', 'Коммерсантъ', 'Telegram-канал']

export const HIGH_CONFIDENCE = 70

export function directionLabel(value) {
  return value === 'buy' ? 'Покупка' : 'Продажа'
}

export function formatDate(value) {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  return `${day}.${month}.${year}`
}
