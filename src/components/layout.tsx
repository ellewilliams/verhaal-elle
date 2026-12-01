import React, { ReactNode, useContext, useEffect, useLayoutEffect, useRef, useState } from "react"
import ThemeContext from "../context/ThemeContext"
import { Header } from "../components/header"
import { Navigation } from "../components/navigation"
import { syncLenis } from "../utils/smoothScroll"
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

export default function Layout(props: LayoutProps) {
  const { children, className, overlay, theme } = props
  const { navigationOpen } = useContext(ThemeContext)
  const { wrapperRef, onScroll, framed } = useMenuScrollHandoff(navigationOpen)

  useEffect(() => {
    syncLenis()
  }, [])

  return (
    <div className={`page-${className} ${theme ? `page--${theme}` : ""} ${navigationOpen ? "page--menu-open" : ""}`} style={{ overflow: "hidden" }}>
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
