// Generates the static site from content.js.
// Run:  node build.mjs      (needs Node 18+; no packages to install)
import { writeFileSync, mkdirSync } from "node:fs";
import { site as siteEn, pages, photos as photosEn, showKannada, notFound } from "./content.js";
import { kn, knSite, knPhotos } from "./kannada.js";

const FILES = { home: "index.html", problem: "problem.html", how: "how-it-works.html", who: "who-its-for.html", about: "about.html", contact: "contact.html" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Kannada: merge the Kannada strings over the English structure.
// Keys that are not text are never translated. Missing translations fall back to English and are reported.
const KEEP = new Set(["k", "photo", "src", "w", "h", "ratio"]);
const missing = [];
function merge(node, over, path = "") {
  if (typeof node === "string") {
    if (typeof over === "string") return over;
    if (node.trim()) missing.push(path);
    return node;
  }
  if (Array.isArray(node)) return node.map((n, i) => merge(n, over?.[i], path + "[" + i + "]"));
  if (node && typeof node === "object") return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, KEEP.has(k) ? v : merge(v, over?.[k], path ? path + "." + k : k)]));
  return node;
}
let site = siteEn, photos = photosEn;

// ---------- hero: real photo with a slow drift ----------
function heroArt() {
  return `<picture class="hero__photo"><source media="(max-width:700px)" srcset="${ROOT}assets/hero-800.jpg"><img src="${ROOT}assets/hero-1600.jpg" alt="${esc(site.heroAlt)}" width="1600" height="902" fetchpriority="high"></picture>
<div class="hero__shade" aria-hidden="true"></div>`;
}

// ---------- sample app screen ----------
function appScreen(c) {
  const rows = [
    [c.lot + " D", "2", "r", c.sR, "#A8432F"],
    [c.lot + " B", "9", "y", c.sY, "#E3A72F"],
    [c.lot + " C", "17", "g", c.sG, "#3F7D4E"],
    [c.lot + " A", "24", "g", c.sG, "#3F7D4E"],
  ];
  let y = 120;
  const items = rows.map(([n, d, , lab, col]) => {
    const g = `<g transform="translate(0,${y})"><rect x="22" y="0" width="236" height="68" rx="4" fill="#fff" stroke="#D9D2BD"/>
<rect x="22" y="0" width="7" height="68" fill="${col}"/>
<text x="42" y="26" font-size="16" font-weight="700" fill="#1E2B22">${n}</text>
<text x="42" y="52" font-size="13" fill="${col === "#E3A72F" ? "#7A5600" : col}" font-weight="700">${lab}</text>
<text x="238" y="34" font-size="26" font-weight="700" text-anchor="end" fill="#1E2B22" font-family="Domine,Georgia,serif">${d}</text>
<text x="238" y="52" font-size="11" text-anchor="end" fill="#4A5548">${c.days}</text></g>`;
    y += 80;
    return g;
  }).join("");
  return `<svg class="screen" viewBox="0 0 280 470" role="img" aria-label="${esc(c.aria)}" font-family="'Public Sans','Noto Sans Kannada',system-ui,sans-serif">
<rect x="2" y="2" width="276" height="466" rx="26" fill="#F6F2E8" stroke="#1E2B22" stroke-width="4"/>
<rect x="2" y="2" width="276" height="74" rx="24" fill="#1E2B22"/><rect x="2" y="50" width="276" height="26" fill="#1E2B22"/>
<text x="22" y="46" font-size="20" font-weight="700" fill="#F6F2E8" font-family="Domine,Georgia,serif">SafeDays</text>
<text x="22" y="66" font-size="11" fill="#E3A72F">${c.sub}</text>
<text x="22" y="106" font-size="12" fill="#4A5548" font-weight="600">${c.sample}</text>
${items}
<rect x="100" y="452" width="80" height="4" rx="2" fill="#1E2B22" opacity=".35"/>
</svg>`;
}

// ---------- shared bits ----------
let ROOT = "";
const photo = (key, extra = "") => {
  const p = photos[key];
  if (p.src) return `<figure class="ph ${extra}"><img src="${ROOT}${p.src}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy">${p.caption ? `<figcaption>${p.caption}</figcaption>` : ""}</figure>`;
  return `<figure class="ph ${extra}"><div class="ph__box" role="img" aria-label="Placeholder photo: ${esc(p.label)}" style="aspect-ratio:${p.ratio}"><span class="ph__tag">[REPLACE WITH OWN PHOTO]</span><span class="ph__what">${p.label}</span></div><figcaption>${p.caption}</figcaption></figure>`;
};
const list = (items) => `<ul class="plain">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const rule = `<hr class="rule">`;

function layout({ lang, root, key, c, body, isHome, abs = false }) {
  const other = lang === "en" ? "kn" : "en";
  const href = (k, l = lang) => (abs ? (k === "home" ? "/" : "/" + FILES[k]) : (l === "kn" ? (lang === "kn" ? "" : "kn/") : lang === "kn" ? "../" : "") + FILES[k]);
  const url = (l) => `${site.url}/${l === "kn" ? "kn/" : ""}${key === "home" ? "" : FILES[key]}`;
  const nav = Object.keys(FILES).map((k) => `<li><a href="${href(k)}"${k === key ? ' aria-current="page"' : ""}>${site.nav[k]}</a></li>`).join("");
  const hreflang = showKannada ? `<link rel="alternate" hreflang="en" href="${url("en")}">
<link rel="alternate" hreflang="kn" href="${url("kn")}">
` : "";
  const robots = (lang === "kn" && !showKannada) || abs ? `<meta name="robots" content="noindex">
` : "";
  const switcher = showKannada && !abs ? `<p class="lang" aria-label="Language"><a href="${href(key, "en")}" lang="en"${lang === "en" ? ' aria-current="true"' : ""}>English</a> <span aria-hidden="true">/</span> <a href="${href(key, "kn")}" lang="kn"${lang === "kn" ? ' aria-current="true"' : ""}>ಕನ್ನಡ</a></p>` : "";
  const a = site.address;
  const ld = {
    "@context": "https://schema.org", "@type": "LocalBusiness", name: site.name, url: site.url,
    address: { "@type": "PostalAddress", streetAddress: a[0], addressLocality: "Challakere", addressRegion: "Karnataka", postalCode: "577522", addressCountry: "IN" },
  };
  return `<!doctype html>
<html lang="${lang === "kn" ? "kn" : "en-IN"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="theme-color" content="#1E2B22">
${hreflang}${robots}${abs ? "" : `<link rel="canonical" href="${url(lang)}">\n`}<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
${abs ? "" : `<meta property="og:url" content="${url(lang)}">\n`}
<meta property="og:locale" content="${lang === "kn" ? "kn_IN" : "en_IN"}">
<meta property="og:image" content="${site.url}/assets/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kalpataru Agrotech: early warning for stored maize">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
<link rel="preload" href="${root}assets/fonts/public-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/domine-latin-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="${isHome ? "is-home" : ""}">
<a class="skip" href="#main">${site.skip}</a>
<header class="top">
<div class="wrap top__in">
<a class="brand" href="${href("home")}"><img src="${root}assets/logo.jpg" alt="${esc(site.logoAlt)}" width="182" height="44"></a>
<nav aria-label="Main"><ul>${nav}</ul></nav>
${switcher}
</div>
</header>
${lang === "kn" && site.langBanner ? `<p class="banner"><span class="wrap">${site.langBanner}</span></p>` : ""}
<main id="main">
${body}
</main>
<footer class="foot">
<div class="wrap foot__in">
<div><p class="foot__name">${site.name}</p><p>${site.footer.blurb}</p></div>
<div><h2>${site.footer.explore}</h2><ul class="plain">${Object.keys(FILES).map((k) => `<li><a href="${href(k)}">${site.nav[k]}</a></li>`).join("")}</ul></div>
<div><h2>${site.footer.visit}</h2>
<address>${site.name}<br>${a.join("<br>")}${site.phone ? `<br>${site.labels.tel}: ${site.phone}` : ""}<br>${site.labels.email}: <a href="mailto:${site.email}">${site.email}</a></address></div>
</div>
<p class="wrap foot__end">${site.madeIn} · © ${new Date().getFullYear()} ${site.name}<br><span class="small">${site.footer.noTracking}${site.credit ? " " + site.credit : ""}</span></p>
</footer>
</body>
</html>
`;
}

// ---------- page bodies ----------
function bodies(P, lang) {
  const contactHref = FILES.contact;
  const btn = (t = site.cta) => `<a class="btn" href="${contactHref}">${t}</a>`;
  const link = (k, t) => `<a class="arrow" href="${FILES[k]}">${t}</a>`;
  const b = {};

  // HOME
  const h = P.home;
  b.home = `
<section class="hero">
${heroArt()}
<div class="wrap hero__in">
<p class="eyebrow rise r1">${h.eyebrow}</p>
<h1 class="rise r2">${h.h1}</h1>
<p class="lede rise r3">${h.lede}</p>
<p class="hero__cta rise r4">${btn()} <a class="textlink" href="${FILES.how}">${h.secondary}</a></p>
<p class="hero__status rise r4">${h.status}</p>
</div>
</section>
<section class="wrap split">
<div class="split__text"><h2>${h.problem.h2}</h2>${h.problem.body}${link("problem", h.problem.link)}</div>
<div class="split__img">${photo("meter")}</div>
</section>
<div class="wrap">${photo("cobsDrying", "ph--band")}</div>
<section class="wrap shows">
<div class="shows__head"><h2>${h.band.h2}</h2><p>${h.band.intro}</p></div>
<ol class="shows__list">${h.shows.map((s) => `<li class="sig sig--${s.k}"><h3>${s.t}</h3><p>${s.d}</p></li>`).join("")}</ol>
</section>
${rule}
<section class="wrap narrow note"><h2>${h.honest.h2}</h2>${h.honest.body}</section>
<section class="band-cta"><div class="wrap band-cta__in"><div><h2>${h.cta.h2}</h2><p>${h.cta.body}</p></div>${btn()}</div></section>`;

  // PROBLEM
  const p = P.problem;
  b.problem = `
<header class="pagehead wrap"><p class="eyebrow">${p.eyebrow}</p><h1>${p.h1}</h1><p class="lede">${p.lede}</p></header>
<section class="wrap split split--wide"><div class="split__text"><h2>${p.s1.h2}</h2>${p.s1.body}</div><div class="split__img">${photo("cobsMarket", "ph--square")}</div></section>
${rule}
<section class="wrap"><h2>${p.s2.h2}</h2>
<dl class="losses">${p.s2.items.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl></section>
${rule}
<section class="wrap narrow"><h2>${p.s3.h2}</h2><p>${p.s3.intro}</p>
<ol class="reasons">${p.s3.points.map(([t, d]) => `<li><strong>${t}</strong> ${d}</li>`).join("")}</ol></section>
<section class="band-cta"><div class="wrap band-cta__in"><div><h2>${p.s4.h2}</h2>${p.s4.body}</div><a class="btn" href="${FILES.how}">${p.s4.cta}</a></div></section>`;

  // HOW
  const w = P.how;
  b.how = `
<header class="pagehead wrap"><p class="eyebrow">${w.eyebrow}</p><h1>${w.h1}</h1><p class="lede">${w.lede}</p></header>
<section class="wrap how">
<ol class="steps">${w.steps.map((s, i) => `<li><span class="steps__n" aria-hidden="true">${i + 1}</span><div><h2>${s.t}</h2><p>${s.d}</p></div></li>`).join("")}</ol>
<figure class="how__screen">${appScreen(w.screen)}<figcaption>${w.screen.caption}</figcaption></figure>
</section>
${rule}
<section class="wrap split split--wide">
<div class="split__text note"><h2>${w.limits.h2}</h2>${w.limits.body}</div>
<div class="split__text"><h2>${w.more.h2}</h2>${w.more.body}<p class="small">${w.stage}</p></div>
</section>
<section class="band-cta"><div class="wrap band-cta__in"><div><h2>${P.home.cta.h2}</h2><p>${P.home.cta.body}</p></div>${btn()}</div></section>`;

  // WHO
  const o = P.who;
  b.who = `
<header class="pagehead wrap"><p class="eyebrow">${o.eyebrow}</p><h1>${o.h1}</h1><p class="lede">${o.lede}</p></header>
${o.groups.map((g, i) => `<section class="wrap split ${i % 2 ? "split--flip" : ""}"><div class="split__text"><h2>${g.t}</h2>${g.first ? `<p class="tag">${g.first}</p>` : ""}${g.body}</div><div class="split__img">${photo(g.photo)}</div></section>${i < o.groups.length - 1 ? rule : ""}`).join("")}
<section class="band-cta"><div class="wrap band-cta__in"><div><h2>${o.note}</h2></div>${btn()}</div></section>`;

  // ABOUT
  const a = P.about;
  b.about = `
<header class="pagehead wrap"><p class="eyebrow">${a.eyebrow}</p><h1>${a.h1}</h1></header>
<section class="wrap split"><div class="split__text"><h2>${a.who.h2}</h2>${a.who.body}<h2 class="gap">${a.why.h2}</h2>${a.why.body}</div><div class="split__img">${photo("town")}</div></section>
${rule}
<section class="wrap split split--wide">
<div class="split__text note"><h2>${a.stage.h2}</h2>${a.stage.body}</div>
<div class="split__text"><h2>${a.next.h2}</h2>${list(a.next.items)}</div>
</section>
${rule}
<section class="wrap"><h2>${a.founders.h2}</h2>
<div class="founders">${a.founders.people.map((f) => `<article>${photo(f.photo, "ph--portrait")}<h3>${f.n}</h3><p class="role">${f.role}</p>${f.d ? `<p>${f.d}</p>` : ""}</article>`).join("")}</div></section>
<section class="band-cta"><div class="wrap band-cta__in"><div><h2>${P.home.cta.h2}</h2></div>${btn()}</div></section>`;

  // CONTACT
  const c = P.contact;
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
  const quick = (site.phone || site.whatsapp) ? `<p class="contact__quick">${site.phone ? `<a class="btn" href="tel:${site.phone.replace(/[^+\d]/g, "")}">${c.find.callBtn}</a>` : ""}${site.whatsapp ? `<a class="btn btn--wa" href="https://wa.me/${site.whatsapp.replace(/\D/g, "")}">${c.find.whatsappBtn}</a>` : ""}</p>
${site.phone ? `<p class="small contact__num">${site.phone}</p>` : ""}` : "";
  b.contact = `
<header class="pagehead wrap"><p class="eyebrow">${c.eyebrow}</p><h1>${c.h1}</h1><p class="lede">${c.lede}</p></header>
<section class="wrap contact">
<div class="contact__main">
${quick}
<h2>${c.email.h2}</h2>
<p>${c.email.body}</p>
<p><a class="btn" href="mailto:${site.email}?subject=${encodeURIComponent(c.email.subject)}">${c.email.button}</a></p>
<p class="contact__addr"><a href="mailto:${site.email}">${site.email}</a></p>
<h2 class="gap">${c.find.h2}</h2>
<address>${site.name}<br>${site.address.join("<br>")}</address>
</div>
<aside class="contact__side">
<h2>${c.asks.h2}</h2>${list(c.asks.items)}<p class="small">${c.asks.note}</p>
</aside>
</section>
<section class="wrap map" data-src="${esc(mapEmbed)}" data-title="${esc(c.find.map)}">
<div class="map__frame"></div>
<div class="map__prompt">
<p class="small map__note">${c.find.mapNote}</p>
<p><button class="btn" type="button" data-map hidden>${c.find.showMap}</button> <a class="arrow" href="${mapLink}">${c.find.openMap}</a></p>
</div>
</section>
<script src="${ROOT}assets/map.js" defer></script>`;
  return b;
}

// ---------- write files ----------
for (const lang of ["en", "kn"]) {
  let P = pages;
  if (lang === "kn") {
    site = { ...siteEn, ...knSite };
    P = merge(pages, kn, "pages");
    photos = merge(photosEn, knPhotos, "photos");
    mkdirSync("kn", { recursive: true });
  } else { site = siteEn; photos = photosEn; }
  const root = lang === "kn" ? "../" : "";
  ROOT = root;
  const bs = bodies(P, lang);
  if (lang === "kn") for (const k of Object.keys(bs)) bs[k] = bs[k].replace(site.aflatoxin.plain, () => site.aflatoxin.first);
  for (const key of Object.keys(FILES)) {
    writeFileSync((lang === "kn" ? "kn/" : "") + FILES[key], layout({ lang, root, key, c: P[key], body: bs[key], isHome: key === "home" }));
  }
}
// ---------- 404, sitemap, robots ----------
{
  site = siteEn; photos = photosEn; ROOT = "/";
  const body404 = `
<header class="pagehead wrap"><p class="eyebrow">${notFound.eyebrow}</p><h1>${notFound.h1}</h1><p class="lede">${notFound.body}</p></header>
<section class="wrap"><p><a class="btn" href="/">${notFound.home}</a> <a class="textlink" href="mailto:${site.email}">${site.email}</a></p></section>`;
  writeFileSync("404.html", layout({ lang: "en", root: "/", key: "notfound", c: notFound, body: body404, isHome: false, abs: true }));
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(FILES).map((k) => site.url + "/" + (k === "home" ? "" : FILES[k]));
  const all = showKannada ? [...urls, ...Object.keys(FILES).map((k) => site.url + "/kn/" + (k === "home" ? "" : FILES[k]))] : urls;
  writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
}
if (missing.length) console.warn("Missing Kannada for " + missing.length + " strings: " + missing.join(", "));
console.log("Built 12 pages (6 English, 6 Kannada) + 404, sitemap, robots. Kannada switch " + (showKannada ? "ON" : "hidden") + ".");
