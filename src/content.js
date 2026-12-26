// The site's content. Visitors get the published content, built into the page from content/*.json.
// Inside the admin panel's live preview (the address has ?sm-preview), the content the editor is typing
// replaces it: the preview script keeps it in this browser tab only (sessionStorage), never on the live site.
import settingsJson from '../content/settings.json';
import projectsJson from '../content/projects.json';
import servicesJson from '../content/services.json';
import updatesJson from '../content/updates.json';
import awardsJson from '../content/awards.json';

export const previewMode = typeof window !== 'undefined' && new URLSearchParams(location.search).has('sm-preview');

let draft = null;
if (previewMode) {
  try {
    const d = JSON.parse(sessionStorage.getItem('sm-preview') || 'null');
    // only a complete set replaces the published content; anything else shows the published page
    if (d && d.settings && [d.projects, d.services, d.updates].every(a => Array.isArray(a) && a.length)) draft = d;
  } catch { /* unreadable: show the published content */ }
}

export const hasDraft = !!draft;
export const settings = draft ? draft.settings : settingsJson;
export const projects = draft ? draft.projects : projectsJson;
export const services = draft ? draft.services : servicesJson;
export const updates = draft ? draft.updates : updatesJson;
export const awards = draft && Array.isArray(draft.awards) && draft.awards.length ? draft.awards : awardsJson;

// the preview script reads which document each card shows from here
if (previewMode) window.__smContent = { settings, projects, services, updates, awards };
