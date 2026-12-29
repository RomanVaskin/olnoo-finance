import { existsSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { navigation } from "@/components/navigation";

const site = new URL("https://olnoofin.ru/");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // The homepage and public navigation are the current published route data.
  // Anchors resolve to the homepage; do not emit them as separate URLs.
  const paths = new Set(
    ["/", ...navigation.map(({ href }) => href)]
      .map((href) => new URL(href, site))
      .filter((url) => url.origin === site.origin && !url.search)
      .map((url) => url.pathname.replace(/\/$/, "") || "/"),
  );

  return [...paths]
    .filter((path) => existsSync(join(process.cwd(), "app", path, "page.tsx")))
    .map((path) => ({ url: new URL(path, site).href }));
}
