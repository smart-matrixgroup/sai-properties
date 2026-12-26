import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export const render = () => renderToString(<App />);
// the build also writes the page head and the contact card from the same content
export { site, projects, services, awards, devNames, andList, fromPrice, vcard, addressOneLine } from './data.js';
