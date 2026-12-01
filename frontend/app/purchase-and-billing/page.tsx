import type { Metadata } from "next";

import { PrivacyPolicyContent as LegalPage } from "@/app/privacy-policy/privacy-policy-content";
import { getLegalPage } from "@/lib/content";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLegalPage("purchase-and-billing");
  return pageMetadata(content.seo, "/purchase-and-billing");
}

export default async function PurchaseAndBillingPage() {
  const content = await getLegalPage("purchase-and-billing");
  return <LegalPage content={content} />;
}
