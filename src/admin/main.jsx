// The website admin at <site>/sm-admin: sign in, change the content on the real website, publish.
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './admin.css';

createRoot(document.getElementById('admin')).render(<App />);
