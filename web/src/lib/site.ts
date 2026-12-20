/** Canonical site origin, used for metadata, the sitemap and API base URLs. */
export const SITE_URL = "https://ruthgyeul.xyz";

/** Host shown in API examples, e.g. "ruthgyeul.xyz/api/v1/profile". */
export const SITE_HOST = new URL(SITE_URL).host;

/** Absolute URL of an in-site path; the root maps to the bare origin. */
export const absoluteUrl = (path: string): string => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);
