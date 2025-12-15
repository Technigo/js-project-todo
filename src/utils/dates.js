import { format, isValid, parseISO } from 'date-fns'

export function formatDate(isoOrDateString, fmt = 'd MMM yyyy') {
  if (!isoOrDateString) return ''
  const d = parseISO(isoOrDateString)
  if (!isValid(d)) return ''
  return format(d, fmt)
}


