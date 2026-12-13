import { permanentRedirect } from "next/navigation"
import { writingOrigin } from "@/config/writing"

// The trailing slash enters the blog Worker's /writing/* route.
export default function WritingRedirect() {
  permanentRedirect(writingOrigin + "/writing/")
}
