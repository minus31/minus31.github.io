import * as React from "react"
import { Link } from "gatsby"
import { Arrow } from "./site-layout"

const starterPosts = new Set([
  "/curses-counter-curses-and-more",
  "/fantastic-beasts-and-where-to-find-them",
  "/harry-potter-and-the-half-blood-prince",
  "/introduction-to-defence-against-the-dark-arts",
])

export default function PostList({ posts, limit = posts.length }) {
  const entries = posts
    .filter(({ slug }) => !starterPosts.has(slug.replace(/\/$/, "")))
    .slice(0, limit)

  if (!entries.length) return <p className="official-empty">No posts featured yet.</p>

  return (
    <ul className="official-entries">
      {entries.map(({ slug, title, date }) => (
        <li key={slug}>
          <Link to={slug}>
            <div>
              <h3>{title}</h3>
              <p className="official-meta">{date}</p>
            </div>
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  )
}
