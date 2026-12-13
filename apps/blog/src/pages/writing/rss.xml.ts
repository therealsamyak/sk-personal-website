import { publicOrigin } from "../../utils/redirects"
import type { APIRoute } from "astro"
import { getEmDashCollection, getSiteSettings } from "emdash"
import { resolveBlogSiteIdentity } from "../../utils/site-identity"

// Generate the RSS feed from independent post and site settings reads.
export const GET: APIRoute = async ({ site, url }) => {
  const siteUrl = publicOrigin(site ?? url)
  const [siteSettings, { entries: posts }] = await Promise.all([
    getSiteSettings(),
    getEmDashCollection("posts", {
      orderBy: { published_at: "desc" },
      limit: 20,
    }),
  ])
  const { siteTitle, siteTagline } = resolveBlogSiteIdentity(siteSettings)

  const items = posts
    .flatMap((post) => {
      if (!post.data.publishedAt) return []
      const pubDate = post.data.publishedAt.toUTCString()

      const postUrl = escapeXml(`${siteUrl}/writing/${post.id}`)
      const title = escapeXml(post.data.title || "Untitled")
      const description = escapeXml(post.data.excerpt || "")

      return [
        `    <item>
      <title>${title}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
    </item>`,
      ]
    })
    .join("\n")

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <description>${escapeXml(siteTagline)}</description>
    <link>${siteUrl}/writing/</link>
    <atom:link href="${siteUrl}/writing/rss.xml" rel="self" type="application/rss+xml"/>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}

const XML_ESCAPE_PATTERNS = [
  [/&/g, "&amp;"],
  [/</g, "&lt;"],
  [/>/g, "&gt;"],
  [/"/g, "&quot;"],
  [/'/g, "&apos;"],
] as const

const escapeXml = (str: string): string => {
  let result = str
  for (const [pattern, replacement] of XML_ESCAPE_PATTERNS) {
    result = result.replace(pattern, replacement)
  }
  return result
}
