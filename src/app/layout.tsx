import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "hyx demo cc — democc.com",
  description:
    "A minimal demo showcase hub for interactive project experiments on democc.com.",
  metadataBase: new URL("https://democc.com"),
  openGraph: {
    title: "hyx demo cc",
    description: "Interactive project demos — democc.com",
    url: "https://democc.com",
    siteName: "democc.com",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black">{children}</body>
    </html>
  )
}
