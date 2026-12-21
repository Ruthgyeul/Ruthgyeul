import { describe, expect, it } from "vitest";
import { API_CACHE_SECONDS, localizedJson } from "./response";

describe("localizedJson", () => {
  it("tags a payload with its language and a cache lifetime", async () => {
    const response = localizedJson({ success: true, data: [] }, "en");
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Language")).toBe("en");
    expect(response.headers.get("Cache-Control")).toBe(`public, max-age=${API_CACHE_SECONDS}`);
    expect(await response.json()).toEqual({ success: true, data: [] });
  });

  it("never caches errors", () => {
    const response = localizedJson({ success: false, error: "Resource not found" }, "en", { status: 404 });
    expect(response.status).toBe(404);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });
});
