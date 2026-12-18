export type SeasonalMode = 'preview' | 'automatic' | 'disabled'

export const seasonalConfig: { mode: SeasonalMode; timezone: string } = {
  mode: 'automatic',
  timezone: 'Asia/Kolkata',
}

export function getSeason(mode: SeasonalMode, date = new Date()) {
  if (mode === 'disabled') return null
  if (mode === 'preview') return 'Merry Christmas & Happy New Year 2027'
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: seasonalConfig.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date)
  const value = (key: string) => Number(parts.find(part => part.type === key)?.value)
  const day = value('year') * 10000 + value('month') * 100 + value('day')
  if (day >= 20261219 && day <= 20261225) return 'Merry Christmas & Happy New Year 2027'
  if (day >= 20261226 && day <= 20270105) return 'Happy New Year 2027'
  return null
}
