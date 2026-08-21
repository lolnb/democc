"use client"

import { LiquidButton } from "@/components/ui/liquid-glass-button"

export function ExploreButton() {
  return (
    <LiquidButton
      className="rounded-full text-white"
      size="xl"
      onClick={() => {
        document.getElementById("demos")?.scrollIntoView({ behavior: "smooth" })
      }}
    >
      Explore Demos
    </LiquidButton>
  )
}
