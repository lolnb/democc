import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

import { ExploreButton } from "@/components/explore-button"
import { WebGLShader } from "@/components/ui/web-gl-shader"

const demos = [
  {
    title: "益鲜达",
    description: "找车、装车预约与出场核验",
    href: "https://freight.democc.com/",
    image: "/projects/freight.webp",
  },
  {
    title: "益云智店",
    description: "门店订货、库存与经营管理",
    href: "https://mall.democc.com/",
    image: "/projects/storemalldemo.webp",
  },
  {
    title: "数字化需求探索",
    description: "评估需求工作量与实施排期",
    href: "https://yyvs.com/",
    image: "/projects/yyvs.webp",
  },
  {
    title: "爱鸭2026项目汇报",
    description: "复盘经营成效与系统交付，梳理下一年度规划",
    href: "https://aiya2026.democc.com/",
    image: "/projects/aiya2026.webp",
  },
  {
    title: "爱鸭系统价值测算",
    description: "测算五端系统年度外购费用与首年落地投入",
    href: "https://aiyavalue.democc.com/",
    image: "/projects/aiyavalue.webp",
  },
  {
    title: "智能语音盘点",
    description: "语音智能匹配商品并录入盘点数据",
    href: "https://pd.democc.com/",
    image: "/projects/voice-inventory-demo.webp",
  },
]

export function Hero() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black">
      <WebGLShader />

      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
        <Image
          src="/icon.svg"
          alt="Demo CC"
          width={28}
          height={28}
          className="brightness-0 invert"
        />
        <nav className="text-xs text-white/40">
          <a href="#demos" className="transition-colors hover:text-white/80">
            Demos
          </a>
        </nav>
      </header>

      <div className="relative z-10 w-full px-4 pt-20 pb-16">
        <div className="mx-auto w-full max-w-3xl">
          <main className="@container relative overflow-hidden py-12 md:py-16">
            <h1 className="mb-3 text-center text-[length:min(10cqi,3rem)] font-extrabold tracking-tighter whitespace-nowrap text-white md:text-[length:min(10cqi,8vw,6rem)]">
              Demo Creative Cloud
            </h1>

            <div className="my-8 flex items-center justify-center gap-1.5">
              <span className="relative flex h-3 w-3 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <p className="text-xs text-green-500">Works by Hyx</p>
            </div>

            <div className="flex justify-center">
              <ExploreButton />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export function DemoGrid() {
  return (
    <section
      id="demos"
      className="relative z-10 border-t border-[#27272a] bg-black px-6 py-20 md:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Project Demos
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {demos.map((demo) => (
            <a
              key={demo.title}
              href={demo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden border border-[#27272a] bg-[#0a0a0a] transition-colors hover:border-[#3f3f46]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={demo.image}
                  alt={demo.title}
                  fill
                  sizes="(width < 48rem) calc(100vw - 50px), (width < 69rem) calc((100vw - 118px) / 3), 329px"
                  className="object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-80"
                />
              </div>
              <div className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="text-sm font-medium text-white">
                    {demo.title}
                  </h3>
                  <p className="mt-1 truncate text-xs text-white/40">
                    {demo.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-white/30 transition-colors group-hover:text-white/70" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer
      id="about"
      className="relative z-10 border-t border-[#27272a] bg-black px-6 py-10 md:px-10"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-mono text-xs tracking-[0.2em] text-white/30 uppercase">
          democc.com
        </p>
        <p className="text-xs text-white/30">
          Copyright © 2026 Hyx. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
