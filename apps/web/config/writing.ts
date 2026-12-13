// Separate dev servers share a hostname on localhost or use Portless subdomains.
export const writingOrigin = import.meta.env.DEV
  ? import.meta.env.VITE_WRITING_ORIGIN || "https://blog.localhost"
  : ""
