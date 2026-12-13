import { siteOrigin } from "@sk/site/profile"

// Old feed readers, bookmarks and search links must follow the public URL, not the CMS host.
export function publicOrigin(url: URL) {
  return url.hostname === "blog.skakatur.dev" ? siteOrigin : url.origin
}

export function publicLink(request: URL, path: string) {
  return publicOrigin(request) + path + request.search
}
