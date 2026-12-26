// Site content. The JSON files in /content are the only place it lives; the admin panel writes them.
import { projects, services, updates, awards, settings as site } from './content.js';

export { projects, services, updates, awards, site };

// plain-text versions of the cards, in the page before the script draws the cards (search engines read these)
export const projectSummary = p => `${p.type} by ${p.developer} in ${p.location}. ${p.priceLabel}. Bedrooms: ${p.bedrooms}. ${p.status === 'Ready' ? 'Ready' : 'Off-plan, handover ' + p.handover}. ${p.highlights}.`;
export const updateSummary = u => `${u.location}. ${u.status ? u.status + '. ' : ''}${u.progress == null ? '' : u.progress + '% built. '}Handover: ${u.handover}. ${u.text}`;
export const updateCount = dev => dev === 'All' ? updates.length : updates.filter(u => u.developer === dev).length;

// the address as Google Maps expects it in a link (spaces become +)
export const mapsQ = encodeURIComponent(site.mapsSearch).replace(/%20/g, '+');
// every "find us" link opens the Google Business Profile; without one, a Google Maps search for the address
export const placeLink = site.googleProfile || `https://maps.google.com/?q=${mapsQ}`;

// figures the copy quotes, worked out from the content so they stay right when projects change
const priced = list => list.map(p => p.priceFrom).filter(n => n > 0);
export const devNames = [...new Set(projects.map(p => p.developer))];
export const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
export const projectsOf = dev => dev ? projects.filter(p => p.developer === dev) : projects;
export const minPrice = dev => { const n = priced(projectsOf(dev)); return n.length ? Math.min(...n) : 0; };
export const aed = n => 'AED ' + n.toLocaleString('en-US');
export const aedShort = n => n >= 1e6 ? `AED ${+(n / 1e6).toFixed(1)}M` : `AED ${Math.round(n / 1000)}K`;
export const fromPrice = minPrice() ? `from ${aed(minPrice())}` : 'with prices on request';
export const devFrom = dev => minPrice(dev) ? aedShort(minPrice(dev)) : 'On request';
export const updateDevs = [...new Set([...devNames, ...updates.map(u => u.developer)])].filter(d => updates.some(u => u.developer === d));
// the office address: as lines (website, visiting card), and in one line (contact card file, Google)
export const addressLines = site.address.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
export const addressOneLine = addressLines.map((l, i, a) => i < a.length - 1 && !/[,;]$/.test(l) ? l + ',' : l).join(' ');
export const vcard = () => ['BEGIN:VCARD', 'VERSION:3.0', 'N:Vaikunthan;K.;;;', 'FN:K. Vaikunthan', 'ORG:' + site.company, 'TITLE:Director', 'TEL;TYPE=CELL:' + site.phone, 'EMAIL:' + site.email, 'ADR;TYPE=WORK:;;' + addressOneLine.replace(/;/g, ',') + ';;;;', 'URL:https://www.vaikunthan.com/', 'END:VCARD'].join('\r\n');
const WORD = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
// "Three developers", from the developers the projects name
export const countWord = n => WORD[n] || String(n);
export const devCount = () => `${WORD[devNames.length] || devNames.length} developer${devNames.length === 1 ? '' : 's'}`;
// the office area in a few words
export const area = site.area || 'Hor Al Anz, Deira';
// the areas the projects are in, for the property finder: the first part of each location, Sharjah as one choice
export const finderAreas = [...new Set(projects.map(p => /sharjah/i.test(p.location) ? 'Sharjah' : p.location.split(/[,—]/)[0].trim()))].sort((a, b) => a === 'Sharjah' ? 1 : b === 'Sharjah' ? -1 : a.localeCompare(b));
