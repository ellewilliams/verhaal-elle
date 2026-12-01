import React, { ReactNode, useContext, useEffect, useLayoutEffect, useRef, useState } from "react"
import ThemeContext from "../context/ThemeContext"
import { Header } from "../components/header"
import { Navigation } from "../components/navigation"
import { syncLenis } from "../utils/smoothScroll"
import "@fontsource/archivo/300.css"
import "../styles/index.scss"
import "slick-carousel/slick/slick.css"

interface LayoutProps {
  children: ReactNode
  className: string
  overlay?: ReactNode
  theme?: "dark"
}

// Menu scroll handoff.
const useMenuScrollHandoff = (open: boolean) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [closing, setClosing] = useState(false)
  const framed = open || closing
  const wasFramed = useRef(false)
  const wasOpen = useRef(false)
  const innerScroll = useRef(0)
  const windowScroll = useRef(0)

  useEffect(() => {
    const onWindowScroll = () => {
      if (!wasFramed.current) windowScroll.current = window.scrollY
    }
    onWindowScroll()
    window.addEventListener("scroll", onWindowScroll, { passive: true })
    return () => window.removeEventListener("scroll", onWindowScroll)
  }, [])

  useLayoutEffect(() => {
    if (open === wasOpen.current) return
    wasOpen.current = open
    if (!open) setClosing(true)
  }, [open])

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!closing || !wrapper) return
    const finish = () => setClosing(false)
    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target === wrapper && event.propertyName === "transform") finish()
    }
    const fallback = window.setTimeout(finish, 1000)
    wrapper.addEventListener("transitionend", onTransitionEnd)
    return () => {
      window.clearTimeout(fallback)
      wrapper.removeEventListener("transitionend", onTransitionEnd)
    }
  }, [closing])

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper || framed === wasFramed.current) return
    wasFramed.current = framed

    if (framed) {
      innerScroll.current = windowScroll.current
      wrapper.scrollTop = innerScroll.current
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    } else {
      windowScroll.current = innerScroll.current
      window.scrollTo({ top: innerScroll.current, behavior: "instant" as ScrollBehavior })
    }
  }, [framed])

  const onScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (wasFramed.current) innerScroll.current = event.currentTarget.scrollTop
  }

  return { wrapperRef, onScroll, framed }
}

// Header over images.
const useHeaderOverImages = () => {
  const [over, setOver] = useState(false)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const logo = document.querySelector(".logo-homepage-link")
      if (!logo) return
      const box = logo.getBoundingClientRect()
      const y = box.top + box.height / 2
      const hit = Array.from(document.querySelectorAll("[data-header-light]")).some((region) => {
        const first = region.firstElementChild
        const last = region.lastElementChild
        if (!first || !last) return false
        return y >= first.getBoundingClientRect().top && y <= last.getBoundingClientRect().bottom
      })
      setOver(hit)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    document.addEventListener("scroll", schedule, { capture: true, passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("scroll", schedule, { capture: true })
      window.removeEventListener("resize", schedule)
    }
  }, [])

  return over
}

export default function Layout(props: LayoutProps) {
  const { children, className, overlay, theme } = props
  const { navigationOpen } = useContext(ThemeContext)
  const { wrapperRef, onScroll, framed } = useMenuScrollHandoff(navigationOpen)
  const headerOverImages = useHeaderOverImages()

  useEffect(() => {
    syncLenis()
  }, [])

  return (
    <div className={`page-${className} ${theme ? `page--${theme}` : ""} ${headerOverImages ? "page--header-light" : ""} ${navigationOpen ? "page--menu-open" : ""}`} style={{ overflow: "hidden" }}>
      <Navigation />
      <Header />
      <div
        ref={wrapperRef}
        onScroll={onScroll}
        className={`container-scope-${className} content-wrapper ${navigationOpen ? "menu--open" : ""} ${framed ? "menu--framed" : ""}`}
        data-lenis-prevent={framed ? "" : undefined}
      >
        <main id="main" className="main">{children}</main>
      </div>
      {overlay}
    </div>
  )
}
