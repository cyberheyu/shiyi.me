export type PhotoShape = 'wide' | 'tall' | 'square'

export interface PhotoSource {
  name?: string | null
  where?: string | null
  when?: string | null
  url?: string | null
  shape?: string | null
  width?: number | string | null
  height?: number | string | null
}

export interface PhotoItem {
  name: string
  where: string
  when: string
  url: string
  shape: PhotoShape
  width?: number
  height?: number
}

const isShape = (value: unknown): value is PhotoShape =>
  value === 'wide' || value === 'tall' || value === 'square'

const positiveNumber = (value: unknown) => {
  const number = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(number) && number > 0 ? number : undefined
}

const inferShape = (width?: number, height?: number): PhotoShape => {
  if (!width || !height) return 'wide'
  const ratio = width / height
  if (ratio >= 1.25) return 'wide'
  if (ratio <= 0.85) return 'tall'
  return 'square'
}

export const normalizePhotos = (items: PhotoSource[]): PhotoItem[] => {
  return items.flatMap((item) => {
    const name = item.name?.trim()
    const url = item.url?.trim()
    if (!name || !url) return []

    const width = positiveNumber(item.width)
    const height = positiveNumber(item.height)
    const shape = isShape(item.shape) ? item.shape : inferShape(width, height)

    return [
      {
        name,
        where: item.where?.trim() ?? '',
        when: item.when?.slice(0, 10) ?? '',
        url,
        shape,
        width,
        height,
      },
    ]
  })
}
