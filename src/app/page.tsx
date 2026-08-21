import { DemoGrid, Footer, Hero } from "@/components/hero"

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <DemoGrid />
      <Footer />
    </div>
  )
}
