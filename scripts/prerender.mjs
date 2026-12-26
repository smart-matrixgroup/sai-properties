// Writes the full page text into dist/index.html, so search engines and link previews can read it without running scripts.
// It also fills the page head (descriptions, the structured data Google reads) and the contact card from the content,
// so they follow every change made in the admin panel.
import fs from 'node:fs';
import { SITE_URL } from '../site-url.mjs';
import { render, site, projects, services, awards, devNames, andList, fromPrice, vcard, addressOneLine } from '../dist-ssr/entry-server.js';

const file = 'dist/index.html', slot = '<div id="root"></div>';
let page = fs.readFileSync(file, 'utf8');
if (page.split(slot).length !== 2) throw new Error('prerender: the root element was not found once in ' + file);
const html = render();
if (!html.includes('<h1')) throw new Error('prerender: the page came out without its h1');

// text in the head
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
page = page.replace(/__SITE__/g, SITE_URL).replace(/__DEVS__/g, esc(andList(devNames))).replace(/__FROM__/g, esc(fromPrice)).replace(/__PHONE__/g, esc(site.phoneDisplay));
if (/__[A-Z]+__/.test(page)) throw new Error('prerender: a placeholder in the head was left unfilled');

// structured data: contact details, the project list and the services follow the content
const ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
const m = page.match(ld);
if (!m) throw new Error('prerender: the structured data block was not found');
const data = JSON.parse(m[1]), graph = data['@graph'], node = t => graph.find(n => n['@type'] === t);
const agent = node('RealEstateAgent'), list = node('ItemList'), base = agent.url;
agent.telephone = site.phone; agent.email = site.email;
// the street part of the address: without the company name line and the closing "Dubai, United Arab Emirates"
const street = addressOneLine.replace(/^\s*SAI PROPERTIES[^,]*,\s*/i, '').replace(/[,\s-]*Dubai\.?([,\s-]*(UAE|United Arab Emirates)\.?)?\s*$/i, '');
agent.address = { ...agent.address, streetAddress: street };
agent.hasMap = site.googleProfile || `https://maps.google.com/?q=${encodeURIComponent(site.mapsSearch)}`;
agent.contactPoint = { ...agent.contactPoint, telephone: site.phone, url: 'https://wa.me/' + site.whatsapp };
// the Google profile and the award, so Google ties the website to the business listing
agent.sameAs = [site.googleProfile, 'https://www.vaikunthan.com/'].filter(Boolean);
agent.award = 'Azizi Channel Partnership Award (Honoring Your Journey)';
agent.knowsAbout = ['Dubai real estate', 'Off-plan property in Dubai', 'Ready homes in Dubai', 'UAE Golden Visa property', ...devNames.map(d => `${d} projects`)];
// the award films, so they can show in Google video results
const filmDate = '2026-12-25';
graph.push(...awards.filter(a => a.video).map(a => ({ '@type': 'VideoObject', name: `${a.caption} | SAI Properties FZ-LLC`, description: a.alt || a.caption, thumbnailUrl: base + a.image, contentUrl: base + a.video, uploadDate: filmDate, publisher: { '@id': base + '#agent' } })));
graph.push({ '@type': 'ImageGallery', name: site.awardsTitle, description: site.awardsText, url: base + '#awards', image: awards.filter(a => !a.video).map(a => ({ '@type': 'ImageObject', contentUrl: base + a.image, caption: a.alt || a.caption })) });
agent.hasOfferCatalog.itemListElement = services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.description } }));
const region = loc => (/sharjah/i.test(loc) ? 'Sharjah' : /abu dhabi/i.test(loc) ? 'Abu Dhabi' : /ras al khaimah/i.test(loc) ? 'Ras Al Khaimah' : 'Dubai');
list.numberOfItems = projects.length;
list.itemListElement = projects.map((p, i) => ({
  '@type': 'ListItem', position: i + 1,
  item: {
    '@type': 'Residence', name: p.name,
    description: `${p.type} by ${p.developer} in ${p.location}. ${p.priceLabel}. ${p.highlights}`,
    image: base + p.image,
    address: { '@type': 'PostalAddress', streetAddress: p.location.split(/[,—]/)[0].trim(), addressRegion: region(p.location), addressCountry: 'AE' },
    ...(p.officialLink ? { url: p.officialLink } : {})
  }
}));
page = page.replace(ld, () => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);

fs.writeFileSync(file, page.replace(slot, () => `<div id="root">${html}</div>`));
fs.writeFileSync('dist/assets/K-Vaikunthan-SAI-Properties.vcf', vcard());
// files copied from public/ that carry the site address
// the sitemap lists the page and every photo the content uses, dated today
const imgs = [...new Set([...projects, ...awards, ...services].map(x => x.image).filter(Boolean))];
const xe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${imgs.map(i => `    <image:image><image:loc>${xe(SITE_URL + i)}</image:loc></image:image>`).join('\n')}
  </url>
</urlset>
`);
for (const f of ['dist/404.html', 'dist/robots.txt']) {
  const t = fs.readFileSync(f, 'utf8').replace(/__SITE__/g, SITE_URL);
  if (t.includes('__SITE__')) throw new Error('prerender: the site address was left unfilled in ' + f);
  fs.writeFileSync(f, t);
}
fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${(html.length / 1024).toFixed(0)} kB into ${file}, head filled: ${projects.length} projects, ${services.length} services`);
