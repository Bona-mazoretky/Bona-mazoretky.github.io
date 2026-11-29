import fs from "node:fs";
import path from "node:path";

const SITE_ORIGIN = "https://bona-mazoretky.github.io";
const DIST_DIR = path.resolve(import.meta.dirname, "..", "dist");

const ROUTES = [
  {
    routePath: "/",
    outputFile: "index.html",
    title: "Mažoretky BONA · Považská Bystrica",
    preloadImage: "/images/hero-banner.webp",
  },
  {
    routePath: "/o-klube",
    outputFile: "o-klube.html",
    title: "O klube | Mažoretky BONA",
    preloadImage: "/images/club-parade.webp",
  },
  {
    routePath: "/uspechy",
    outputFile: "uspechy.html",
    title: "Úspechy a tituly | Mažoretky BONA",
  },
  {
    routePath: "/hra",
    outputFile: "hra.html",
    title: "Simulácia robotickej ruky | Mažoretky BONA",
  },
];

function applyRouteMetadata(html, { routePath, title, preloadImage }) {
  const canonicalUrl = `${SITE_ORIGIN}${routePath}`;
  const withTitle = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  const extraHeadTags = [
    preloadImage
      ? `    <link rel="preload" as="image" type="image/webp" href="${preloadImage}" fetchpriority="high" />`
      : null,
    `    <link rel="canonical" href="${canonicalUrl}" />`,
  ]
    .filter(Boolean)
    .join("\n");

  return withTitle.replace("</head>", `${extraHeadTags}\n  </head>`);
}

const baseHtml = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf-8");

// Keep 404.html as a clean SPA fallback for unknown paths on GitHub Pages.
fs.writeFileSync(path.join(DIST_DIR, "404.html"), baseHtml);

for (const route of ROUTES) {
  const routeHtml = applyRouteMetadata(baseHtml, route);
  fs.writeFileSync(path.join(DIST_DIR, route.outputFile), routeHtml);
}
