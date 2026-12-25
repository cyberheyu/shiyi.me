export const formatPostDate = (date: Date) =>
  date.toDateString().replace(/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat) /, '')
