import * as React from "react"
import { Link } from "gatsby"
import SiteLayout, { Arrow } from "../components/site-layout"

export default function NotFound() {
  return (
    <SiteLayout pageTitle="Page not found · Hyunkyu Kim" description="This page could not be found." path="/404/" pageClass="official-simple">
      <h1>Page not found</h1>
      <p>The page you’re looking for may have moved.</p>
      <Link to="/">Return home <Arrow /></Link>
    </SiteLayout>
  )
}
