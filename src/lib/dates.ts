const pad = (value: number) => String(value).padStart(2, '0')

export const formatMonthDay = (date: Date) =>
  `${pad(date.getMonth() + 1)}.${pad(date.getDate())}`

export const formatPostDate = (date: Date) =>
  `${date.getFullYear()}.${formatMonthDay(date)}`
