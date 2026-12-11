import * as React from "react"
import { withPrefix } from "gatsby"

export default function HeroArt() {
  return (
    <div className="official-hero-art" aria-hidden="true">
      <div className="official-orbit official-orbit-one" />
      <div className="official-orbit official-orbit-two" />
      <div className="official-orbit official-orbit-three" />
      <img src={withPrefix("/embedding-field.png")} alt="" width="1500" height="1000" />
      <span className="official-art-corner official-art-corner-top" />
      <span className="official-art-corner official-art-corner-bottom" />
    </div>
  )
}
