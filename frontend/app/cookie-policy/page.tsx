import type { Metadata } from "next";

import { PrivacyPolicyContent as LegalPage } from "@/app/privacy-policy/privacy-policy-content";
import { getLegalPage } from "@/lib/content";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLegalPage("cookie-policy");
  return pageMetadata(content.seo, "/cookie-policy");
}

export default async function CookiePolicyPage() {
  const content = await getLegalPage("cookie-policy");
  return <LegalPage content={content} />;
}
