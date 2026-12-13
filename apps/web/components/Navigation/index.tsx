"use client"

import { SectionNav } from "@sk/site"
import { toggleTheme } from "@sk/site/theme"
import { usePathname } from "next/navigation"
import { writingOrigin } from "@/config/writing"

export function Navigation() {
  const path = usePathname()
  return <SectionNav path={path} writing={writingOrigin} onThemeChange={toggleTheme} />
}
