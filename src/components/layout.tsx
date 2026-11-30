import React, { ReactNode, useContext, useEffect, useLayoutEffect, useRef } from "react"
import ThemeContext from "../context/ThemeContext"
import { Header } from "../components/header"
import { Navigation } from "../components/navigation"
import "../styles/index.scss"
import "slick-carousel/slick/slick.css"

interface LayoutProps {
  children: ReactNode
  className: string
  overlay?: ReactNode
}

// Menu scroll handoff.
const useMenuScrollHandoff = (open: boolean) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)
  const innerScroll = useRef(0)
  const windowScroll = useRef(0)

  useEffect(() => {
    const onWindowScroll = () => {
      if (!wasOpen.current) windowScroll.current = window.scrollY
    }
    onWindowScroll()
    window.addEventListener("scroll", onWindowScroll, { passive: true })
    return () => window.removeEventListener("scroll", onWindowScroll)
  }, [])

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper || open === wasOpen.current) return
    wasOpen.current = open

    if (open) {
      innerScroll.current = windowScroll.current
      wrapper.scrollTop = innerScroll.current
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    } else {
      windowScroll.current = innerScroll.current
      window.scrollTo({ top: innerScroll.current, behavior: "instant" as ScrollBehavior })
    }
  }, [open])

  const onScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (open) innerScroll.current = event.currentTarget.scrollTop
  }

  return { wrapperRef, onScroll }
}

export default function Layout(props: LayoutProps) {
  const { children, className, overlay } = props
  const { navigationOpen } = useContext(ThemeContext)
  const { wrapperRef, onScroll } = useMenuScrollHandoff(navigationOpen)

  return (
    <div className={`page-${className} ${navigationOpen ? "page--menu-open" : ""}`} style={{ overflow: "hidden" }}>
      <Navigation />
      <Header />
      <div
        ref={wrapperRef}
        onScroll={onScroll}
        className={`container-scope-${className} content-wrapper ${navigationOpen ? "menu--open" : ""}`}
        data-lenis-prevent={navigationOpen ? "" : undefined}
      >
        <main id="main" className="main">{children}</main>
      </div>
      {overlay}
    </div>
  )
}
