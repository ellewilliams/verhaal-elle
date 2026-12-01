import Lenis from "lenis"
import "lenis/dist/lenis.css"

type LenisWindow = Window & { __verhaalLenis?: Lenis }

export const getLenis = () => {
  if (typeof window === "undefined") return null
  const w = window as LenisWindow
  if (!w.__verhaalLenis) w.__verhaalLenis = new Lenis({ smoothWheel: true, syncTouch: false, lerp: 0.1, autoRaf: true })
  return w.__verhaalLenis
}

export const syncLenis = () => {
  const instance = getLenis()
  if (!instance) return null
  instance.resize()
  instance.stop()
  instance.start()
  return instance
}

export const shiftLenis = (instance: Lenis, by: number) => {
  const animation = (instance as unknown as { animate: { value: number; from: number; to: number } }).animate
  instance.targetScroll += by
  instance.animatedScroll += by
  animation.value += by
  animation.from += by
  animation.to += by
  window.scrollTo({ top: instance.animatedScroll, behavior: "instant" as ScrollBehavior })
}
