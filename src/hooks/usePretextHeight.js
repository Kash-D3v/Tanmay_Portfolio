import { useMemo } from 'react'
import { layout, prepare } from '@chenglou/pretext'

export function usePretextHeight({ text, font, lineHeight, maxWidth }) {
  const prepared = useMemo(() => {
    if (!text || !font) return null
    try {
      return prepare(text, font)
    } catch {
      return null
    }
  }, [text, font])

  return useMemo(() => {
    if (!prepared || !maxWidth) return null
    try {
      const { height } = layout(prepared, maxWidth, lineHeight)
      return height
    } catch {
      return null
    }
  }, [prepared, maxWidth, lineHeight])
}

