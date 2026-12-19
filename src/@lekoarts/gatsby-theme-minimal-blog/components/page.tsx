import * as React from "react"
import Page from "@lekoarts/gatsby-theme-minimal-blog/src/components/page"
import CV from "../../../pages/cv"

export default function SitePage(props) {
  if (props.data.page.slug.replace(/\/$/, "") === "/about") return <CV />
  return <Page {...props} />
}
