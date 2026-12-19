import * as React from "react"
import { Link } from "gatsby"
import { Helmet } from "react-helmet"
import { email, name, profileDescription, siteUrl } from "./profile-data"
import "../styles/profile.css"

const navigation = [
  ["Home", "/"],
  ["CV", "/about/"],
  ["Blog", "/blog/"],
  ["Works", "/works/"],
]

export function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>
}

export default function SiteLayout({ children, pageTitle = name, description = profileDescription, path = "/", pageClass = "", addMetadata = true }) {
  return (
    <div className={`official-site ${pageClass}`}>
      {addMetadata && (
        <Helmet htmlAttributes={{ lang: "en" }}>
          <title>{pageTitle}</title>
          <meta name="description" content={description} />
          <meta property="og:title" content={pageTitle} />
          <meta property="og:description" content={description} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={new URL(path, siteUrl).href} />
          <link rel="canonical" href={new URL(path, siteUrl).href} />
        </Helmet>
      )}
      <a className="official-skip" href="#main-content">Skip to content</a>
      <header className="official-header official-width">
        <Link className="official-wordmark" to="/" aria-label="Hyunkyu Kim home">{name}</Link>
        <nav className="official-nav" aria-label="Main navigation">
          {navigation.map(([label, route]) => (
            <Link key={route} to={route} activeClassName="official-active">{label}</Link>
          ))}
        </nav>
      </header>
      <main id="main-content" className="official-width" tabIndex={-1}>{children}</main>
      <footer className="official-footer official-width">
        <span>{name}</span>
        <nav aria-label="Academic and contact links">
          <a href="https://scholar.google.com/scholar?q=Hyunkyu+Kim+KakaoBank">Google Scholar <Arrow diagonal /></a>
          <a href="https://orcid.org/0009-0005-7858-8136">ORCID <Arrow diagonal /></a>
          <a href={`mailto:${email}`}>Email <Arrow diagonal /></a>
        </nav>
      </footer>
    </div>
  )
}
