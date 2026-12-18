// Writes the service pages, the contact page and sitemap.xml. The header,
// footer, icons and enquiry form are taken from index.html, so change them
// there and run:  node build-pages.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SITE = "https://www.weddingbellodisha.in";
/** Change this only when the words or photos really changed: Google reads it. */
const UPDATED = "2026-12-18";

const home = readFileSync("index.html", "utf8").replace(/\r\n/g, "\n");
const cut = (from, to) => {
  const a = home.indexOf(from);
  const b = home.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`index.html no longer has: ${from}`);
  return home.slice(a, b + to.length);
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
/** Links and files that work from a folder below the home page. */
const below = (html) =>
  html
    .replace(/href="#(top|main)"/g, (m, id) => (id === "top" ? 'href="/"' : m))
    .replace(/href="#book"/g, 'href="/contact/"')
    .replace(/href="#(?!i-|main)([a-z]+)"/g, 'href="/#$1"')
    .replace(/(src|srcset|href)="assets\//g, '$1="/assets/')
    .replace(/, assets\//g, ", /assets/")
    .replace("WeddingBellOdisha, back to top", "WeddingBellOdisha, home");

const icons = cut('<svg width="0" height="0"', "</svg>\n\n");
const top = below(cut('<header class="nav"', "<main").replace(/<main$/, ""));
const foot = below(cut('<footer class="foot">', "</footer>"));
const dock = below(cut('<div class="dock"', "</div>"));
const light = cut('<dialog class="lb"', "</dialog>");
const script = cut('<script src="script.js', "</script>").replace('src="', 'src="/');
const style = cut('<link rel="stylesheet" href="style.css', ">").replace('href="', 'href="/');
const fonts = cut('<link rel="stylesheet" href="https://fonts', ">");
const book = below(cut('<section class="section book"', "</section>"))
  .replace('<h2 id="book-h">Check your date</h2>', '<h1 id="book-h">Contact us and check your date</h1>')
  .replaceAll(" reveal", "");

/** A photo already on the home page, with its own size and description. */
const photo = (name) => {
  const link = home.match(new RegExp(`<a class="(?:tile|album__page)[^>]*href="assets/img/${name}-[^>]*>.*?</a>`));
  if (!link) throw new Error(`No photo ${name} on the home page.`);
  return below(link[0]).replace(/class="(?:tile|album__page)[^"]*"/, 'class="tile"');
};

const pages = [
  {
    path: "wedding-photography",
    name: "Wedding Photography",
    title: "Wedding Photography in Balasore & Odisha | WeddingBellOdisha",
    about: "Candid and traditional wedding photography from Balasore, across Odisha: haldi, mehendi, baraat, the mandap, bidaai and reception. Check your date.",
    h1: "Wedding photography in Balasore and across Odisha",
    lead: "Candid joy and traditional grandeur, from the first ritual to the bidaai.",
    photos: ["g02", "g07", "g09"],
    parts: [
      ["Candid and traditional, together", "A wedding needs both kinds of picture. Traditional photography makes sure that every ritual, every elder and every family group is properly recorded. Candid photography catches what nobody posed for: a parent’s face during the bidaai, friends in the baraat, a look between the two of you at the mandap. We cover both, so you do not have to choose one over the other."],
      ["Every function, not only the wedding day", "We photograph the haldi and mehendi, the barajatri, the wedding rituals, the bidaai and the reception. You can book us for one function or for the whole celebration. Tell us which rituals your family follows and the order of the day, and we plan crew and timings for each of them."],
      ["Photos, film and album from one team", "Photography can be booked on its own or with a cinematic film and drone. With one team on one plan, the photographers and the film crew are not working against each other. After the shoot we edit your photos and design your album."],
    ],
    faq: [
      ["Can we book photography for only one function?", "Yes. You can book a single function, such as the reception, or the complete wedding."],
      ["Do you travel outside Balasore for weddings?", "Yes. We are based in Balasore and travel for weddings across Odisha, including Bhubaneswar. For a wedding outside Odisha, send us the place and the dates."],
    ],
    more: ["wedding-films", "wedding-albums", "pre-wedding-shoot"],
  },
  {
    path: "pre-wedding-shoot",
    name: "Pre-Wedding Shoot",
    title: "Pre-Wedding Shoot in Balasore & Odisha | WeddingBellOdisha",
    about: "Styled, story-led pre-wedding photo and video shoots in Balasore, Bhubaneswar and across Odisha. Book on its own or with your wedding. Check your date online.",
    h1: "Pre-wedding shoots in Odisha",
    lead: "Styled, story-led shoots that celebrate the two of you before the big day.",
    photos: ["g06", "g12", "g10"],
    parts: [
      ["A day for just the two of you", "A wedding day belongs to both families. A pre-wedding shoot is the one day with no guests and no rituals to hurry for. It is also a good way to get used to the camera, so that you are more at ease with us at the wedding."],
      ["Planning the location and the look", "Odisha gives you beaches, temples, lakes, hills and old city streets. Tell us how you met and what you enjoy, and we talk through the location, the outfits and the time of day with you. Early morning and late afternoon give the softest light. Some monuments and private properties ask for permission or a fee for photography, so it helps to settle the place early."],
      ["Photos, a film, or both", "The shoot can be photographs, a short cinematic film, or the two together. Couples often use the pictures for the invitation, the welcome board and the album."],
    ],
    faq: [
      ["Can we book only a pre-wedding shoot?", "Yes. A pre-wedding shoot can be booked on its own or along with your wedding."],
      ["When should we plan it?", "Leave a few weeks between the shoot and the date you need the pictures, especially if you want them on the invitation."],
    ],
    more: ["engagement-photography", "wedding-photography", "wedding-films"],
  },
  {
    path: "engagement-photography",
    name: "Engagement Photography",
    title: "Engagement & Ring Ceremony Photography in Odisha | WeddingBellOdisha",
    about: "Engagement and ring ceremony photography in Balasore and across Odisha, with couple portraits, family photos and a designed album. Check your date.",
    h1: "Engagement and ring ceremony photography",
    lead: "Ring ceremony coverage for the beginning of your forever.",
    photos: ["g04", "g11", "g05", "g08", "g03"],
    parts: [
      ["The rings, the families, the two of you", "An engagement is short, and the main moment lasts only seconds. We cover the arrival, the decoration, the exchange of rings and the family groups, and keep time aside for portraits of the couple while the flowers and the light are still fresh."],
      ["See a recent engagement", "The pictures on this page are all from one engagement we photographed: the rings, the floral arch, and portraits of the couple in gold and black. The same shoot was then designed as an album, which you can see on our album page."],
      ["On its own or with the wedding", "You can book us for the engagement alone. If you are planning the wedding too, tell us both dates in the same enquiry so that we can check them together."],
    ],
    faq: [
      ["Do you cover only the ring ceremony?", "Yes. Engagement and ring ceremony coverage can be booked on its own."],
      ["Can we have a couple shoot on the same day?", "Yes. Ask for it in your enquiry, so that we plan time for portraits before the guests arrive."],
    ],
    more: ["wedding-albums", "pre-wedding-shoot", "wedding-photography"],
  },
  {
    path: "wedding-films",
    name: "Wedding Films & Drone",
    title: "Cinematic Wedding Films & Drone in Odisha | WeddingBellOdisha",
    about: "Cinematic wedding videography in Balasore and across Odisha: edited wedding films, teasers, reels and drone views of the venue and baraat.",
    h1: "Cinematic wedding films and drone in Odisha",
    lead: "Your day edited as a film, with teasers and reels to share.",
    photos: ["g09", "g02", "g07"],
    parts: [
      ["A film, not a recording", "A cinematic wedding film is edited to tell the story of the day. The rituals, the voices, the music and the small glances are put together so that you want to watch it again, and so that family who could not come can feel they were there."],
      ["Teasers and reels", "A long film is for the family. A teaser is for everyone else. We edit shorter pieces that are easy to share on WhatsApp and Instagram."],
      ["Drone views", "From the air you see what guests never do: the whole venue lit up, the baraat moving down the road, the mandap from above. Drone flying depends on the weather and on the rules at the place, so tell us your venue in the enquiry and we will check."],
    ],
    faq: [
      ["Can we book video without photography?", "Yes. Photography, cinematic film and drone can be booked together or separately."],
      ["Can drone be added to any wedding?", "Usually, but not everywhere. Places near airports and some other areas do not allow it. Share your venue and we will tell you."],
    ],
    more: ["wedding-photography", "pre-wedding-shoot", "wedding-albums"],
  },
  {
    path: "wedding-albums",
    name: "Wedding Albums & Frames",
    title: "Wedding Album Design & Photo Frames in Odisha | WeddingBellOdisha",
    about: "Designed and printed wedding albums and wall frames from WeddingBellOdisha. See real album pages from a recent engagement and ask about yours.",
    h1: "Wedding albums and photo frames",
    lead: "Designed albums and wall frames, printed to last generations.",
    photos: ["a01", "a02", "a03", "a04", "a06", "a09"],
    parts: [
      ["Pages that tell the story in order", "Phones get replaced and files get lost. An album stays in the house. We design it so that the pages follow your story, with large pictures given room and smaller ones grouped around them."],
      ["Real pages, not samples", "The pages above are from one engagement album: the cover, full-page portraits, black and white spreads and short lines of text. Tap any page to see it full screen."],
      ["Frames for the wall", "Your favourite pictures can also be printed as wall frames, for your own home or as a gift for both sets of parents."],
    ],
    faq: [
      ["Is the album made after the shoot?", "Yes. We shoot and edit first, deliver your photos and films, and the album follows."],
      ["Can we ask for frames as well as an album?", "Yes. Choose Album / frames in the enquiry form and tell us what you have in mind."],
    ],
    more: ["engagement-photography", "wedding-photography", "wedding-films"],
  },
  {
    path: "contact",
    name: "Contact & Booking",
    title: "Contact & Book Your Date | WeddingBellOdisha Photography",
    about: "Call, WhatsApp or send an enquiry to WeddingBellOdisha for wedding photography and films in Odisha. Phone +91 79783 25313. We usually call back within 24 hours.",
  },
];
const named = (path) => pages.find((p) => p.path === path);

function data(p) {
  const url = `${SITE}/${p.path}/`;
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: p.name, item: url },
      ],
    },
    p.h1
      ? {
          "@type": "Service",
          name: p.name,
          description: p.about,
          url,
          areaServed: { "@type": "State", name: "Odisha" },
          provider: { "@type": "ProfessionalService", "@id": `${SITE}/#studio`, name: "WeddingBellOdisha", url: `${SITE}/` },
        }
      : { "@type": "ContactPage", name: p.name, url, about: { "@id": `${SITE}/#studio` } },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

const crumbs = (p) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(p.name)}</span></nav>`;

const service = (p) => `    <section class="page__top">
        <div class="wrap">
            ${crumbs(p)}
            <h1>${esc(p.h1)}</h1>
            <p class="page__lead">${esc(p.lead)}</p>
            <a class="btn btn--gold" href="/contact/">Check your date <svg class="ic"><use href="#i-arrow"/></svg></a>
        </div>
    </section>
    <section class="page__photos" aria-label="Photos">
        <div class="wrap"><div class="grid-gallery">
            ${p.photos.map(photo).join("\n            ")}
        </div></div>
    </section>
    <section class="page__text">
        <div class="wrap">
${p.parts.map(([h, t]) => `            <h2>${esc(h)}</h2>\n            <p>${esc(t)}</p>`).join("\n")}
        </div>
    </section>
    <section class="section section--alt" aria-labelledby="faq-h">
        <div class="wrap faq">
            <header class="head head--left"><p class="eyebrow">FAQ</p><h2 id="faq-h">Good to know</h2></header>
            <div class="faq__list">
${p.faq.map(([q, a]) => `                <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
            </div>
        </div>
    </section>
    <section class="page__more">
        <div class="wrap">
            <h2>More from our studio</h2>
            <ul>
${p.more.map(named).map((m) => `                <li><a href="/${m.path}/">${esc(m.name)}</a></li>`).join("\n")}
            </ul>
        </div>
    </section>`;

for (const p of pages) {
  const url = `${SITE}/${p.path}/`;
  const html = `<!DOCTYPE html>
<!-- Made by build-pages.mjs. Change it there, not here. -->
<html lang="en-IN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.about)}">
    <meta name="theme-color" content="#0b0a09">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <link rel="canonical" href="${url}">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="WeddingBellOdisha">
    <meta property="og:title" content="${esc(p.title)}">
    <meta property="og:description" content="${esc(p.about)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${SITE}/assets/img/og.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">

    <link rel="icon" href="/assets/favicon/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32x32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/favicon/apple-touch-icon.png">
    <link rel="manifest" href="/manifest.json">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    ${fonts}
    ${style}
    <script>document.documentElement.classList.add('js')</script>
    <script type="application/ld+json">
${data(p)}
    </script>
</head>
<body class="page">
<a class="skip" href="#main">Skip to content</a>

${icons}${top}<main id="main">
${p.h1 ? service(p) : `    <div class="wrap page__crumbs">${crumbs(p)}</div>\n    ${book}`}
</main>

${foot}

${dock}

${light}

${script}
</body>
</html>
`;
  mkdirSync(p.path, { recursive: true });
  writeFileSync(`${p.path}/index.html`, html);
}

const urls = ["", ...pages.map((p) => `${p.path}/`), "privacy.html"];
writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `    <url><loc>${SITE}/${u}</loc><lastmod>${UPDATED}</lastmod></url>`).join("\n")}
</urlset>
`,
);
console.log(`${pages.length} pages and sitemap.xml written.`);
