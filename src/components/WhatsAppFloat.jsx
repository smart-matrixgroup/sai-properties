import { site } from '../data.js';

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <span />
      <svg>
        <use href="#i-wa" />
      </svg>
    </a>
  );
}
