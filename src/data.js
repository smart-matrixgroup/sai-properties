// Site content. The JSON files in /content are the only place it lives; the admin panel writes them.
import projects from '../content/projects.json';
import services from '../content/services.json';
import updates from '../content/updates.json';

export { projects, services, updates };

// plain-text versions of the cards, in the page before the script draws the cards (search engines read these)
export const projectSummary = p => `${p.type} by ${p.developer} in ${p.location}. ${p.priceLabel}. Bedrooms: ${p.bedrooms}. ${p.status === 'Ready' ? 'Ready' : 'Off-plan, handover ' + p.handover}. ${p.highlights}.`;
export const updateSummary = u => `${u.location}. ${u.status ? u.status + '. ' : ''}${u.progress == null ? '' : u.progress + '% built. '}Handover: ${u.handover}. ${u.text}`;
export const updateCount = dev => dev === 'All' ? updates.length : updates.filter(u => u.developer === dev).length;

import site from '../content/settings.json';
export { site };
// the address as Google Maps expects it in a link (spaces become +)
export const mapsQ = encodeURIComponent(site.mapsSearch).replace(/%20/g, '+');
