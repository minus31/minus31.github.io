/** @jsx jsx */
import { Box, jsx } from "theme-ui"
import CodeStyles from "@lekoarts/gatsby-theme-minimal-blog/src/styles/code"
import SiteLayout from "../../../components/site-layout"

export default function ThemeLayout({ children, className }) {
  return (
    <SiteLayout addMetadata={false} pageClass="official-article">
      <Box className={className} sx={CodeStyles}>{children}</Box>
    </SiteLayout>
  )
}
