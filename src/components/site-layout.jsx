import * as React from "react"
import { Link } from "gatsby"
import { Helmet } from "react-helmet"
import { email, name, profileDescription, siteUrl } from "./profile-data"
import "../styles/profile.css"

export function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>
}

export default function SiteLayout({ children, pageTitle = name, description = profileDescription, path = "/", pageClass = "" }) {
  const url = new URL(path, siteUrl).href

  return (
    <div className={`official-site ${pageClass}`}>
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <link rel="canonical" href={url} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" />
      </Helmet>
      <a className="official-skip" href="#main-content">Skip to content</a>
      <header className="official-header official-width">
        <Link className="official-wordmark" to="/" aria-label="Hyunkyu Kim home">
          <span className="official-monogram" aria-hidden="true">HK</span>
          <span>{name}</span>
        </Link>
        <nav className="official-nav" aria-label="Main navigation">
          <a href={path === "/" ? "#research" : "/#research"}>Research</a>
          <a href={path === "/" ? "#projects" : "/#projects"}>Projects</a>
          <Link className="official-nav-cv" to="/cv/" activeClassName="official-active">CV <Arrow diagonal /></Link>
        </nav>
      </header>
      <main id="main-content" className="official-width" tabIndex={-1}>
        {children}
      </main>
      <footer className="official-footer official-width">
        <div><strong>{name}</strong><span>Seoul, South Korea</span></div>
        <nav aria-label="Contact links">
          <a href={`mailto:${email}`}>Email <Arrow diagonal /></a>
          <a href="https://github.com/minus31">GitHub <Arrow diagonal /></a>
          <a href="https://orcid.org/0009-0005-7858-8136">ORCID <Arrow diagonal /></a>
        </nav>
      </footer>
    </div>
  )
}
