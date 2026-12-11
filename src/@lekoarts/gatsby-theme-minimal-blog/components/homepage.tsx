import * as React from "react"
import { Link } from "gatsby"
import SiteLayout, { Arrow } from "../../../components/site-layout"
import HeroArt from "../../../components/hero-art"
import { apeCampUrl, publications, researchTopics } from "../../../components/profile-data"

export default function Homepage() {
  return (
    <SiteLayout pageClass="official-home">
      <section className="official-hero" aria-labelledby="home-title">
        <HeroArt />
        <div className="official-hero-copy">
          <h1 id="home-title">Hyunkyu Kim<span>.</span></h1>
          <p className="official-korean" lang="ko">김현규</p>
          <p className="official-intro">I study how to evaluate, explain, and build reliable AI systems at KakaoBank’s Financial Technology Research Lab.</p>
          <div className="official-actions">
            <a className="official-button official-button-primary" href="#publications">Explore publications <Arrow /></a>
            <Link className="official-button" to="/cv/">View CV <Arrow diagonal /></Link>
          </div>
        </div>
      </section>

      <section id="research" className="official-research" aria-labelledby="research-title">
        <div className="official-research-intro">
          <p className="official-eyebrow">Researcher</p>
          <h2 id="research-title">Reliable AI systems</h2>
          <p>I’m interested in how we can tell when an AI system is reliable enough to use, especially when its decisions depend on retrieving evidence or acting over multiple steps.</p>
          <ul className="official-topics" aria-label="Research interests">
            {researchTopics.map(topic => <li key={topic}>{topic}</li>)}
          </ul>
        </div>
        <div id="publications" className="official-publications">
          <h3>Selected publications</h3>
          {publications.map(({ title, venue, authors, description, links, note }) => (
            <article className="official-paper" key={title}>
              <p className="official-paper-venue">{venue}</p>
              <h4><a href={links[0][1]}>{title}</a></h4>
              <p className="official-paper-authors">{authors}</p>
              <p>{description}</p>
              {note && <p className="official-paper-authors">{note}</p>}
              <div className="official-paper-links">
                {links.map(([label, href]) => <a key={href} href={href} aria-label={`${label}: ${title}`}>{label} <Arrow diagonal /></a>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="official-projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Entrepreneurship &amp; art</h2>
        <div className="official-project-grid">
          <article className="official-project official-project-drft">
            <div className="official-drft-art" aria-hidden="true"><i /><i /><i /></div>
            <div className="official-project-copy">
              <p className="official-eyebrow">Entrepreneur</p>
              <h3>DRFT AI</h3>
              <p>As CTO, I work on AI tools for design systems. We’re building a Figma plugin that helps designers define tokens for color, typography, and spacing, and generate components that follow those rules.</p>
            </div>
          </article>
          <article className="official-project official-project-camp">
            <div className="official-camp-art" aria-hidden="true"><i /><i /><i /></div>
            <div className="official-project-copy">
              <p className="official-eyebrow">Artist</p>
              <h3>APE CAMP</h3>
              <p>I took part in APE CAMP, an Arts Council Korea program where artists, producers, and engineers develop project ideas together. It gave me a chance to explore how engineering can contribute to an artistic practice.</p>
              <a href={apeCampUrl}>About APE CAMP <Arrow diagonal /></a>
            </div>
          </article>
        </div>
      </section>
    </SiteLayout>
  )
}
