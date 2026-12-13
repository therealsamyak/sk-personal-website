import { Profile } from "@sk/site"
import { name, siteOrigin } from "@sk/site/profile"
import { themeInit } from "@sk/site/theme"
import { Suspense, type ReactNode } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/Navigation"
import { UmamiAnalytics } from "@/components/UmamiAnalytics/UmamiAnalytics"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: name, template: "%s — " + name },
  description: "Full-stack and embedded software engineer.",
  icons: { icon: "/pfp.jpeg" },
  openGraph: { siteName: name, images: [siteOrigin + "/pfp.jpeg"] },
  twitter: { card: "summary", images: [siteOrigin + "/pfp.jpeg"] },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <div className="site">
          <Profile />
          <div>
            <Navigation />
            <main>{children}</main>
            <footer className="page-end">
              <Link href="/privacy">Privacy</Link>
            </footer>
          </div>
        </div>
        <Suspense fallback={null}>
          <UmamiAnalytics />
        </Suspense>
      </body>
    </html>
  )
}
