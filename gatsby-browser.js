import React from "react"
import { ThemeProvider } from "./src/context/ThemeContext"
import { syncLenis } from "./src/utils/smoothScroll"

export const onClientEntry = () => {
  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual"
}

export const onPreRouteUpdate = ({ prevLocation }) => {
  if (prevLocation) syncLenis()
}

export const shouldUpdateScroll = () => false

export const onRouteUpdate = () => {
  window.scrollTo({ top: 0, behavior: "instant" })
  syncLenis()
}

export const wrapRootElement = ({ element }) => (
  <ThemeProvider>{element}</ThemeProvider>
)
