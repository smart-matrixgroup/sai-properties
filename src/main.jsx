import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/style.css';
import App from './App.jsx';
import { previewMode, hasDraft } from './content.js';

// No StrictMode: the motion layer attaches to the DOM once, like the original page.
// The published page already holds its full HTML (scripts/prerender.mjs), so React takes it over; `npm run dev` starts empty.
// In the admin preview with unpublished edits the HTML no longer matches, so the page is drawn afresh.
const root = document.getElementById('root');
if (root.firstElementChild && !hasDraft) hydrateRoot(root, <App />);
else { root.replaceChildren(); createRoot(root).render(<App />); }

// the admin panel's click-to-edit layer, built with the admin panel (studio/preview); never loaded for visitors
if (previewMode) {
  const s = document.createElement('script');
  s.type = 'module'; s.src = new URL('sm-preview/preview.js', document.baseURI).href;
  document.head.append(s);
}
