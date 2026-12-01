import React, { useContext } from "react"
import ThemeContext from "../context/ThemeContext"
import { navigate } from "gatsby"
import { useSiteSettingsQuery } from "../queries/useSiteSettingsQuery"
import { useKeyPress } from "../hooks/useKeyPress"

export const Navigation = () => {
  const { toggleNavigation, navigationOpen } = useContext(ThemeContext)
  const { sanitySiteSettings } = useSiteSettingsQuery()
  const { email, number, address, instagramUrl, facebookUrl } = sanitySiteSettings
  const escapePress: boolean = useKeyPress("Escape")

  escapePress && toggleNavigation()

  return (
    <nav className={`menu ${navigationOpen ? "" : "menu--closed"}`}>
      <div className="menu-wrapper mx-auto">
        <div className="container-fluid">
          <div className="row justify-content-end">
            <div className="col-12 col-sm-12 col-md-4 text-end">
              <button onClick={() => toggleNavigation()} className="menu-btn-close">
                Close
              </button>
              <ul className="menu-items text-start">
                <li>
                  <button
                    onClick={() => {
                      toggleNavigation()
                      navigate("/projects")
                    }}
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      toggleNavigation()
                      navigate("/about")
                    }}
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      toggleNavigation()
                      navigate("/featured")
                    }}
                  >
                    Featured
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      toggleNavigation()
                      navigate("/contact")
                    }}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="row justify-content-md-end">
            <div className="col-12 col-sm-12 col-md-4">
              <p className="email mb-0">
                <a href={`mailto:${email}`} aria-label="Email Verhaal">
                  {email}
                </a>
              </p>
              <p className="phone-number">
                {address}
              </p>
            </div>
          </div>
          <div className="row justify-content-md-end">
            <div className="col-12 col-sm-12 col-md-4">
              {/* <p className="address">{address}</p> */}
            </div>
          </div>
          <div className="row justify-content-md-end">
            <div className="col-9 col-md-4">
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="socials">
                Instagram
              </a>
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="socials">
                Facebook
              </a>
            </div>
          </div>
          <div className="row justify-content-md-end">
            <div className="col-9 col-md-4">
              <p className="copyright">
                &copy; {new Date().getFullYear()} Verhaal.
                <br></br>
                Brand and Website by{" "}
                <a href="https://ellewilliams.com" target="_blank" rel="noreferrer">
                  Elle Williams Studio
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
