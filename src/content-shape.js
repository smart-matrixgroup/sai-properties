// One place that turns admin panel (Sanity) documents into the site's content: used by the build
// (scripts/fetch-content.mjs, photos saved with the site) and by the admin preview (studio/preview, photos from Sanity).

// Without a drafts filter: the build reads published documents only (no login), the preview gets the editor's drafts.
export const CONTENT_QUERY = `{
  "settings": *[_type == "settings" && _id == "settings"][0]{_id, company, phone, phoneDisplay, whatsapp, email, formKey, address, area, mapsSearch, reviewLink},
  "projects": *[_type == "project"] | order(orderRank){_id, name, "developer": developer->name, location, type, bedrooms, area, priceFrom, status, handover, highlights, officialLink, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot},
  "updates": *[_type == "update"] | order(orderRank){_id, project, "developer": developer->name, location, progress, status, stage, handover, text, updated, officialLink, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot},
  "services": *[_type == "service"] | order(orderRank){_id, title, category, description, badge, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot}
}`;

const focus = h => h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : '';
const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined));
const id = d => ({ ...d, _id: String(d._id || '').replace(/^drafts\./, '') });

// pic(url, width) gives the picture's address on the site
export function shapeContent(c, pic) {
  return {
    settings: clean(id(c.settings || {})),
    projects: (c.projects || []).map(p => clean({ ...id(p), area: p.area || '', priceLabel: p.priceFrom > 0 ? `From AED ${p.priceFrom.toLocaleString('en-US')}` : 'Price on request', image: pic(p.image, 1200), focus: focus(p.focus) })),
    updates: (c.updates || []).map(u => clean({ ...id(u), progress: u.progress ?? null, image: pic(u.image, 1400), focus: focus(u.focus) })),
    services: (c.services || []).map(s => clean({ ...id(s), badge: s.badge || '', image: pic(s.image, 1920), focus: focus(s.focus) }))
  };
}
