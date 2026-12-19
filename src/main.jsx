import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/style.css';
import App from './App.jsx';

// No StrictMode: the motion layer attaches to the DOM once, like the original page.
// The published page already holds its full HTML (scripts/prerender.mjs), so React takes it over; `npm run dev` starts empty.
const root = document.getElementById('root');
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
