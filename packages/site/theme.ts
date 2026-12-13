// Both renderers must choose the same theme before painting, including on a cached response.
export const themeInit = `(() => {
  const saved = document.cookie.match(/(?:^|; *)theme=(dark|light)(?:;|$)/)?.[1]
  let theme = saved
  try {
    const old = localStorage.getItem("theme")
    if (!saved && (old === "dark" || old === "light")) {
      theme = old
      document.cookie = "theme=" + theme + "; Path=/; Max-Age=31536000; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "")
    }
    if (old) localStorage.removeItem("theme")
  } catch {}
  document.documentElement.classList.toggle("dark", theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches)
})()`

export function toggleTheme(button: HTMLElement) {
  const root = document.documentElement
  function apply() {
    const theme = root.classList.toggle("dark") ? "dark" : "light"
    document.cookie = `theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`
  }
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return apply()
  const rect = button.getBoundingClientRect()
  root.style.setProperty("--x", rect.left + rect.width / 2 + "px")
  root.style.setProperty("--y", rect.top + rect.height / 2 + "px")
  root.style.viewTransitionName = "theme-switch"
  void document.startViewTransition(apply).finished.finally(() => {
    root.style.viewTransitionName = ""
  })
}
