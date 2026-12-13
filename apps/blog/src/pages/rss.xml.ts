import type { APIRoute } from "astro"
import { publicLink } from "../utils/redirects"

export const GET: APIRoute = ({ redirect, url }) =>
  redirect(publicLink(url, "/writing/rss.xml"), 301)
