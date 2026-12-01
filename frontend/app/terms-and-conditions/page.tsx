import type { Metadata } from "next";

import { PrivacyPolicyContent as LegalPage } from "@/app/privacy-policy/privacy-policy-content";
import { getLegalPage } from "@/lib/content";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLegalPage("terms-and-conditions");
  return pageMetadata(content.seo, "/terms-and-conditions");
}

export default async function TermsAndConditionsPage() {
  const content = await getLegalPage("terms-and-conditions");
  return <LegalPage content={content} />;
}
