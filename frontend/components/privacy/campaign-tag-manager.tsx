import { campaignTagManagerBootstrap } from "@/lib/campaign-tracking";

/** Included only by the two campaign routes, so the bootstrap is in their HTML. */
export function CampaignTagManager() {
  return <script id="campaign-google-tag-manager" dangerouslySetInnerHTML={{ __html: campaignTagManagerBootstrap }} />;
}
