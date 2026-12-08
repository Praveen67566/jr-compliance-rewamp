export type CloudflarePurgeResult = {
  status: "success" | "skipped" | "failed";
  message: string;
};

export function purgeCloudflareCache(): Promise<CloudflarePurgeResult>;
