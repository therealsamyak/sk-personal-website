import type { Metadata } from "next"

import { PrivacyPolicyView } from "./PrivacyPolicyView"

export const metadata: Metadata = {
  title: "Privacy",
}

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView />
}
