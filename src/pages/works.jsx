import * as React from "react"
import SiteLayout from "../components/site-layout"
import { apeCampUrl, publications } from "../components/profile-data"

export default function Works() {
  return (
    <SiteLayout pageTitle="Works · Hyunkyu Kim" path="/works/">
      <header className="official-page-heading"><h1>Works</h1></header>
      <div className="official-page-content">
        <section className="official-detail">
          <h2>Research</h2>
          <div>
            <h3><a href={publications[0].links[0][1]}>Explaining embedding-based rankings</a></h3>
            <p>Listwise explanations for dense semantic ranking.</p>
            <h3><a href={publications[1].links[0][1]}>FinLifeBench</a></h3>
            <p>Longitudinal banking dialogue evaluation.</p>
            <h3><a href={publications[2].links[0][1]}>KoBankIR</a></h3>
            <p>A benchmark for Korean banking information retrieval.</p>
          </div>
        </section>
        <section className="official-detail" id="drft">
          <h2>Entrepreneurship</h2>
          <div><h3>DRFT AI</h3><p>As CTO, I help build a Figma plugin for design tokens and component generation.</p></div>
        </section>
        <section className="official-detail">
          <h2>Art</h2>
          <div><h3><a href={apeCampUrl}>APE CAMP</a></h3><p>Collaborative creative practice with artists, producers, and engineers.</p></div>
        </section>
      </div>
    </SiteLayout>
  )
}
