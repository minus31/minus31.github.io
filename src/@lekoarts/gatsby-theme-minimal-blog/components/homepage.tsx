import * as React from "react"
import { Link } from "gatsby"
import SiteLayout, { Arrow } from "../../../components/site-layout"
import PostList from "../../../components/post-list"
import { publications } from "../../../components/profile-data"

const recentWork = [
  ["Explaining embedding-based rankings", "Research, EMNLP 2026", publications[0].links[0][1]],
  ["FinLifeBench", "Research, ICAIF 2026", publications[1].links[0][1]],
]

export default function Homepage({ posts }) {
  return (
    <SiteLayout pageClass="official-home">
      <header className="official-hero">
        <h1>Hyunkyu Kim</h1>
        <p className="official-korean" lang="ko">김현규</p>
        <div className="official-intro">
          <p>Lately, I’ve been thinking about how to bring the real world into virtual environments. I keep coming back to simulation, abductive reasoning, causality, and the role of a priori knowledge.</p>
          <p>I love making things. I work in AI research and engineering, build products as an entrepreneur, and make art to express myself.</p>
        </div>
      </header>

      <div className="official-activity">
        <section aria-labelledby="recent-work">
          <div className="official-section-heading">
            <h2 id="recent-work">Recent work</h2>
            <Link to="/works/">All works <Arrow diagonal /></Link>
          </div>
          <ul className="official-entries">
            {recentWork.map(([title, meta, href]) => (
              <li key={title}>
                <a href={href}>
                  <div><h3>{title}</h3><p className="official-meta">{meta}</p></div>
                  <Arrow diagonal />
                </a>
              </li>
            ))}
            <li>
              <Link to="/works/#drft">
                <div><h3>DRFT AI</h3><p className="official-meta">Product, In progress</p></div>
                <Arrow />
              </Link>
            </li>
          </ul>
        </section>

        <section aria-labelledby="recent-posts">
          <div className="official-section-heading">
            <h2 id="recent-posts">Recent posts</h2>
            <Link to="/blog/">All posts <Arrow diagonal /></Link>
          </div>
          <PostList posts={posts} limit={3} />
        </section>
      </div>
    </SiteLayout>
  )
}
