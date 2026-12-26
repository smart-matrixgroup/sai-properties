// What the admin panel may write, and the limits that keep the layout intact.
// One file used by the build check (scripts/check-content.mjs), the admin panel (forms and counters)
// and the admin server (worker/), so the three can never disagree.

export const STATUS = ['Off-Plan', 'Ready'];
export const UPDATE_STATUS = ['Under Construction', 'Advanced Construction', 'New Launch', 'Completed'];
// films that can play in the Awards section (files in public/assets/video); a photo item leaves it empty
export const VIDEOS = { 'assets/video/sai-azizi-award-highlights.mp4': 'Award highlights (23 s)', 'assets/video/sai-azizi-award-evening.mp4': 'Award evening (18 s)' };
const ALT = ['alt', 'Photo description for Google', 'text', 125, true, 'Say what the photo shows and where, e.g. "Elinor by Zoya, furnished apartments in Dubai South". Left empty, the name is used.'];

// [key, label, kind, max or options, optional, help]
export const FIELDS = {
  project: [
    ['name', 'Project name', 'text', 24],
    ['developer', 'Developer', 'developer', 12],
    ['location', 'Location', 'text', 36, false, 'Area, city. e.g. "Business Bay, Dubai".'],
    ['type', 'Property type', 'text', 32, false, 'e.g. "Apartment / Penthouse".'],
    ['bedrooms', 'Bedrooms', 'text', 10, false, 'e.g. "1–3" or "Studio–2".'],
    ['area', 'Size', 'text', 12, true, 'e.g. "650 sq ft". Leave empty if unknown.'],
    ['priceFrom', 'Starting price in AED', 'number', 999999999, false, 'Numbers only, e.g. 1650000. Put 0 to show "Price on request".'],
    ['status', 'Status', 'select', STATUS],
    ['handover', 'Handover', 'text', 12, false, 'e.g. "Q4 2027".'],
    ['highlights', 'Highlights', 'text', 90, false, 'Short points separated by " · ".'],
    ['officialLink', 'Official website', 'url'],
    ['image', 'Photo', 'image', 1200],
    ALT
  ],
  update: [
    ['project', 'Project name', 'text', 28],
    ['developer', 'Developer', 'developer', 12],
    ['location', 'Location', 'text', 36],
    ['status', 'Status', 'select', UPDATE_STATUS],
    ['progress', 'Built so far (%)', 'percent', 100, true, 'Leave empty when there is only a site video.'],
    ['stage', 'Stage', 'text', 14, true, 'e.g. "Foundations".'],
    ['handover', 'Handover', 'text', 24],
    ['text', 'What is happening on site', 'textarea', 210],
    ['updated', 'Updated on', 'text', 12, true, 'e.g. "30 Nov 2026".'],
    ['officialLink', 'Official page or video', 'url'],
    ['image', 'Photo', 'image', 1400],
    ALT
  ],
  service: [
    ['title', 'Service name', 'text', 24],
    ['category', 'Category', 'text', 20],
    ['description', 'Description', 'textarea', 130],
    ['badge', 'Badge', 'text', 14, true, 'A short tag such as "Popular". Leave empty for none.'],
    ['image', 'Photo', 'image', 1920],
    ALT
  ],
  award: [
    ['caption', 'Caption', 'text', 60, false, 'Shown on the photo, e.g. "Receiving the award from Azizi".'],
    ['image', 'Photo (or the cover of the film)', 'image', 1200],
    ['video', 'Film', 'video', VIDEOS, true, 'Pick a film to make this item play it. Leave on "No film" for a photo.'],
    ALT
  ],
  settings: [
    ['company', 'Company name', 'text', 40],
    ['phone', 'Phone for calls', 'phone', 16, false, 'International format without spaces, e.g. +971567986455.'],
    ['phoneDisplay', 'Phone as shown', 'text', 20, false, 'e.g. +971 56 798 6455.'],
    ['whatsapp', 'WhatsApp number', 'digits', 15, false, 'Digits only with the country code, e.g. 971567986455.'],
    ['email', 'Email shown on the website', 'email', 60],
    ['formKey', 'Contact form key (Web3Forms)', 'key', 36, true, 'Form messages go to the email this key belongs to.'],
    ['address', 'Office address', 'textarea', 180, false, 'One line per line as it should show on the website and the visiting card.'],
    ['area', 'Office area (short)', 'text', 30, false, 'e.g. "Hor Al Anz, Deira".'],
    ['mapsSearch', 'Address for Google Maps', 'text', 110, false, 'The words you would type into Google Maps to find the office.'],
    ['reviewLink', 'Google review link', 'url', undefined, false, 'The link behind "Write a review" in the footer.'],
    ['googleProfile', 'Google Business Profile link', 'url', undefined, true, 'The share link of the Google profile, e.g. https://share.google/…'],
    ['awardsKicker', 'Awards: small title', 'text', 40],
    ['awardsTitle', 'Awards: heading', 'text', 70],
    ['awardsText', 'Awards: text', 'textarea', 320]
  ]
};
// the Awards tab shows these settings above its photos
export const AWARD_HEAD = ['awardsKicker', 'awardsTitle', 'awardsText'];
export const COUNTS = { projects: [3, 60], updates: [1, 40], services: [3, 8], awards: [1, 16] };
export const PHOTO_PATH = /^assets\/img\/cms\/[a-z0-9-]+\.(webp|jpg)$/;

const isUrl = v => /^https?:\/\/[^\s]+\.[^\s]+$/.test(v);
const empty = v => v === undefined || v === null || v === '';

// the message for one field, or '' when it is fine
export function checkField([key, label, kind, max, optional], v) {
  if (empty(v)) return optional ? '' : `${label} is empty`;
  if (typeof v === 'string' && typeof max === 'number' && kind !== 'number' && kind !== 'percent' && v.length > max) return `${label} is ${v.length} characters; the most that fits is ${max}`;
  switch (kind) {
    case 'number': return Number.isFinite(v) && v >= 0 && v <= max ? '' : `${label} must be a number`;
    case 'percent': return Number.isFinite(v) && v >= 0 && v <= 100 ? '' : `${label} must be 0 to 100`;
    case 'select': return max.includes(v) ? '' : `${label} must be one of: ${max.join(', ')}`;
    case 'video': return max[v] ? '' : `${label} is not one of the films on the website`;
    case 'url': return isUrl(v) ? '' : `${label} must be a full link starting with https://`;
    case 'email': return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? '' : `${label} is not an email address`;
    case 'phone': return /^\+\d{8,15}$/.test(v) ? '' : `${label}: use + and digits only`;
    case 'digits': return /^\d{8,15}$/.test(v) ? '' : `${label}: digits only, with the country code`;
    case 'key': return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v) ? '' : `${label} is not a whole key`;
    case 'image': return PHOTO_PATH.test(v) || /^(blob:|data:image\/)/.test(v) ? '' : `${label} is missing`;
    default: return '';
  }
}

// every problem in a full set of content, each named so the editor can find it
export function validate(c) {
  const errors = [];
  const list = (name, arr) => { const [min, max] = COUNTS[name]; if (!Array.isArray(arr) || arr.length < min) errors.push(`At least ${min} ${name} are needed`); else if (arr.length > max) errors.push(`At most ${max} ${name} fit on the page`); };
  const item = (type, o, where) => FIELDS[type].forEach(f => { const m = checkField(f, o[f[0]]); if (m) errors.push(`${where}: ${m}`); });
  if (!c || typeof c !== 'object') return ['No content'];
  item('settings', c.settings || {}, 'Contact details');
  list('projects', c.projects); list('updates', c.updates); list('services', c.services); list('awards', c.awards);
  (c.projects || []).forEach((p, i) => item('project', p, `Project ${i + 1} "${p.name || ''}"`));
  (c.updates || []).forEach((u, i) => item('update', u, `Update ${i + 1} "${u.project || ''}"`));
  (c.services || []).forEach((s, i) => item('service', s, `Service ${i + 1} "${s.title || ''}"`));
  (c.awards || []).forEach((a, i) => item('award', a, `Award photo ${i + 1} "${a.caption || ''}"`));
  const names = (c.projects || []).map(p => p.name);
  const twice = names.filter((n, i) => n && names.indexOf(n) !== i);
  if (twice.length) errors.push('Two projects share the name ' + [...new Set(twice)].join(', '));
  return errors;
}

// the figures the page derives from what the editor typed
export const priceLabel = n => n > 0 ? `From AED ${n.toLocaleString('en-US')}` : 'Price on request';
