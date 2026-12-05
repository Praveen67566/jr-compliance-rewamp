import type { PageChromeContent } from "@/lib/types";

type ServicePublicationStripProps = Pick<
  PageChromeContent,
  "firstPublishedAt" | "publishedAt" | "updatedAt"
> & { className?: string };

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

function publicationDate(value?: string) {
  if (!value || !Number.isFinite(Date.parse(value))) return null;
  return { value, label: dateFormatter.format(new Date(value)) };
}

export function ServicePublicationStrip({
  firstPublishedAt,
  publishedAt,
  updatedAt,
  className = "",
}: ServicePublicationStripProps) {
  // Older CMS instances can still supply their current publication timestamp.
  const published = publicationDate(firstPublishedAt) ?? publicationDate(publishedAt);
  if (!published) return null;

  const updated = publicationDate(updatedAt);
  const modified = updated && Date.parse(updated.value) > Date.parse(published.value)
    ? updated : null;

  return (
    <aside
      aria-label="Page publication dates"
      className={`flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-cobalt-700/15 bg-ice/70 px-4 py-3 text-xs leading-5 text-navy-700 min-[560px]:px-5 ${className}`}
    >
      <svg className="size-4 shrink-0 text-cobalt-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 11h18m-12 5h6" />
      </svg>
      <dl className="m-0 flex flex-wrap items-center gap-x-6 gap-y-1">
        <div className="flex flex-wrap gap-x-1.5">
          <dt>Published on</dt>
          <dd className="m-0 font-semibold text-navy-950"><time dateTime={published.value}>{published.label}</time></dd>
        </div>
        {modified ? (
          <div className="flex flex-wrap gap-x-1.5">
            <dt>Modified on</dt>
            <dd className="m-0 font-semibold text-navy-950"><time dateTime={modified.value}>{modified.label}</time></dd>
          </div>
        ) : null}
      </dl>
    </aside>
  );
}
