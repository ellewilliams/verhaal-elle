import React from "react"
import { ThemeProvider } from "./src/context/ThemeContext"

export const onClientEntry = () => {
  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual"
}

export const wrapRootElement = ({ element }) => (
  <ThemeProvider>{element}</ThemeProvider>
)
