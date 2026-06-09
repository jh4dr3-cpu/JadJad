const slugs = {
  "latex-acrilico": ["l%C3%A1tex-acr%C3%ADlico", "latex-acrilico", "l"],
  "pintura-texturada": ["pintura-texturada"],
  "revestimiento-granito": ["revestimiento-granito-color", "revestimiento-granito"],
  "fondo-mg": ["fondo-mg"],
  "fijador-sellador": ["fijador-sellador-al-agua", "fijador-sellador"],
};

function formatDescription(raw) {
  return raw
    .split(/,(?=-)/)
    .map((part) => part.replace(/^-/, "").trim())
    .filter(Boolean)
    .join("\n\n");
}

async function fetchDesc(slug) {
  const url = `https://rakenne.wixsite.com/rakenne/product-page/${slug}`;
  const res = await fetch(url, { headers: { "User-Agent": "Rakenne-audit/1.0" } });
  if (!res.ok) return null;
  const html = await res.text();
  const og = html.match(/property="og:description"\s+content="([^"]+)"/);
  if (og) return formatDescription(og[1]);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (ld) {
    try {
      const data = JSON.parse(ld[1]);
      if (data["@type"] === "Product" && data.description) return formatDescription(data.description);
    } catch {}
  }
  return null;
}

for (const [ourSlug, candidates] of Object.entries(slugs)) {
  let desc = null;
  let from = null;
  for (const c of candidates) {
    desc = await fetchDesc(c);
    if (desc) {
      from = c;
      break;
    }
  }
  console.log(`\n=== ${ourSlug} (${from ?? "MISSING"}) ===\n${desc ?? "(not found)"}`);
}
