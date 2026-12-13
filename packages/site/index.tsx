import { currentRole, name, profileLinks, sections } from "./profile"

export function Profile({ home = "" }: { home?: string }) {
  return (
    <aside className="profile">
      <a className="identity" href={home + "/"} data-astro-reload>
        {/* oxlint-disable-next-line next/no-img-element -- This component also renders on Astro. */}
        <img src={home + "/pfp.jpeg"} alt="" width="78" height="78" />
        <span>{name}</span>
      </a>
      <p>
        {currentRole.title}
        <br />
        {currentRole.company}
      </p>
      <nav aria-label="Profile">
        {profileLinks.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
            <span aria-hidden="true"> ↗</span>
          </a>
        ))}
        <a href={home + "/contact"} data-astro-reload>
          Contact
        </a>
      </nav>
    </aside>
  )
}

export function SectionNav({
  path,
  home = "",
  writing = "",
  onThemeChange,
}: {
  path: string
  home?: string
  writing?: string
  onThemeChange?: (button: HTMLButtonElement) => void
}) {
  return (
    <header className="sections">
      <nav aria-label="Main">
        {sections.map(([label, href]) => (
          <a
            key={href}
            href={(href === "/writing/" ? writing : home) + href}
            data-astro-reload
            aria-current={path === href ? "page" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <button
        onClick={onThemeChange ? (event) => onThemeChange(event.currentTarget) : undefined}
        className="theme-switch"
        type="button"
        aria-label="Toggle color theme"
        title="Toggle color theme"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor" />
        </svg>
      </button>
    </header>
  )
}
