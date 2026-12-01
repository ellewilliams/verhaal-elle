const luminance = (hex: string) => {
  const value = hex.replace("#", "")
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255)
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)

export const prefersLightText = (background?: string | null) => {
  if (!background || !/^#[0-9a-f]{6}$/i.test(background)) return false
  const bg = luminance(background)
  return contrast(bg, luminance("#ECDFC3")) > contrast(bg, luminance("#231F20"))
}
