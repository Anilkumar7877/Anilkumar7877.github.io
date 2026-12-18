// Smoke tests for this portfolio's server-rendered HTML and crawler endpoints.
const base = new URL(process.argv[2] ?? "http://localhost:3000");
const [page, robots, sitemap] = await Promise.all(
  ["/", "/robots.txt", "/sitemap.xml"].map(path => fetch(new URL(path, base)))
);
const [html, rules, xml] = await Promise.all([page.text(), robots.text(), sitemap.text()]);
const tags = html.match(/<(?:meta|link)\b[^>]*>/gi) ?? [];
function attribute(key, attr = "content") {
  const tag = tags.find(t => t.includes('="' + key + '"'));
  return tag?.match(new RegExp(attr + '="([^"]+)"'))?.[1];
}
const canonical = attribute("canonical", "href");
const expected = ["localhost", "127.0.0.1"].includes(base.hostname)
  ? new URL(process.argv[3] ?? attribute("og:url") ?? base).href
  : base.origin + "/";
const profile = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "null");
const image = attribute("og:image");
async function hasPreview() {
  if (!image || image !== attribute("twitter:image") || !image.startsWith(expected)) return false;
  const url = new URL(image);
  const response = await fetch(new URL(url.pathname + url.search, base));
  return response.ok && response.headers.get("content-type")?.startsWith("image/");
}

console.log("Expected homepage", expected);
const checks = {
  "Homepage returns 200": page.status === 200,
  "Named title and description": /<title>Anil Kumar/.test(html) && attribute("description")?.includes("Anil Kumar"),
  "No noindex directive": !/noindex|none/i.test([attribute("robots"), attribute("googlebot"), page.headers.get("x-robots-tag")].join()),
  "One H1 and project articles in HTML": html.match(/<h1\b/g)?.length === 1 && html.includes("<article"),
  "Robots allows crawling and points to sitemap": robots.ok && /Allow:\s*\/\s*$/im.test(rules) && rules.includes(expected + "sitemap.xml"),
  "Sitemap contains homepage": sitemap.ok && [expected, expected.slice(0, -1)].some(url => xml.includes("<loc>" + url + "</loc>")),
  "Canonical matches homepage and Open Graph": [canonical, attribute("og:url")].every(url => URL.canParse(url) && new URL(url).href === expected),
  "ProfilePage describes Anil Kumar": profile?.["@type"] === "ProfilePage" && profile.url === expected && profile.mainEntity?.["@type"] === "Person" && profile.mainEntity.name === "Anil Kumar",
  "Shared Open Graph and Twitter image loads": await hasPreview(),
};
for (const [name, pass] of Object.entries(checks)) {
  console.log(pass ? "PASS" : "FAIL", name);
  if (!pass) process.exitCode = 1;
}
