import * as React from "react"
import SiteLayout from "../../../components/site-layout"
import PostList from "../../../components/post-list"

export default function Blog({ posts }) {
  return (
    <SiteLayout pageTitle="Blog · Hyunkyu Kim" path="/blog/">
      <header className="official-page-heading"><h1>Blog</h1></header>
      <div className="official-page-content"><PostList posts={posts} /></div>
    </SiteLayout>
  )
}
