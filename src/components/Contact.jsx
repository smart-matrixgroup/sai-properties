import { site, mapsQ, placeLink, devNames, andList, area } from '../data.js';
import Address from './Address.jsx';

export default function Contact() {
  return (
    <section className="contact sec" id="contact" aria-labelledby="ct-h">
      <svg className="ribbon ribbon--flip" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <g className="ribbon__a">
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170L1440,330C1200,320 1040,460 820,480C580,500 360,420 0,520Z" fill="url(#rbA)" opacity=".5" />
          <path d="M0,480C260,430 480,380 700,410C920,440 1120,330 1440,290L1440,360C1160,380 960,500 720,500C480,500 280,470 0,540Z" fill="url(#rbB)" />
        </g>
        <g className="ribbon__b">
          <image href="assets/img/rb-glow-blue.webp" x="-40" y="0" width="1520" height="600" preserveAspectRatio="none" />
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170" fill="none" stroke="url(#rbL)" strokeWidth="1.4" />
          <path d="M0,525C300,475 560,425 820,452C1060,478 1240,402 1440,362" fill="none" stroke="url(#rbG)" strokeWidth="1.6" />
        </g>
      </svg>
      {" "}
      <svg className="cv cv--tab" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V64Q0 30 40 30H560Q600 30 620 10Q630 0 660 0H780Q810 0 820 10Q840 30 880 30H1400Q1440 30 1440 64V90Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">Contact SAI Properties</p>
            <h2 id="ct-h" className="h-big split-words">
              {"Let's find your "}
              <em>next property.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">Ready to find your next property? Our team is here to help. Reach out and we'll get back to you within 24 hours.</p>
        </div>
        {" "}
        <div className="ct__grid">
          <div className="ct__card">
            <div className="vcard" id="vcard" tabIndex="0" role="button" aria-label="Visiting card of K. Vaikunthan, press to flip">
              <div className="vcard__inner">
                <div className="bc">
                  <svg className="bc__art" viewBox="0 0 900 550" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="bcG1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#f9e3a4" />
                        <stop offset=".5" stopColor="#dba63f" />
                        <stop offset="1" stopColor="#a8700f" />
                      </linearGradient>
                      <linearGradient id="bcB1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#1d5cc4" />
                        <stop offset=".55" stopColor="#0d3585" />
                        <stop offset="1" stopColor="#07205a" />
                      </linearGradient>
                    </defs>
                    {" "}
                    <path className="bc__sh" fill="url(#bcB1)" d="M-20-20H280C205 22 196 92 152 146C108 198 34 188-20 300z" />
                    <path className="bc__ln" d="M280-20C205 22 196 92 152 146C108 198 34 188-20 300" />
                    {" "}
                    <path className="bc__sh" fill="url(#bcG1)" d="M920 250C880 368 792 352 738 428C700 482 690 548 600 570H920z" />
                    <path className="bc__ln bc__ln--lt" d="M920 250C880 368 792 352 738 428C700 482 690 548 600 570" />
                  </svg>
                  {" "}
                  <div className="bc__in bc__mid">
                    <img className="bc__logo" src="assets/img/logo-emblem.webp" alt="SAI Properties logo" width="256" height="256" />
                    <p className="bc__brand">SAI PROPERTIES</p>
                    <p className="bc__fz">FZ-LLC</p>
                    <p className="bc__tag">Premium Real Estate</p>
                  </div>
                  <div className="vcard__shine" />
                </div>
                {" "}
                <div className="bc bc--back">
                  <svg className="bc__art" viewBox="0 0 900 550" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="bcG2" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#f9e3a4" />
                        <stop offset=".5" stopColor="#dba63f" />
                        <stop offset="1" stopColor="#a8700f" />
                      </linearGradient>
                      <linearGradient id="bcB2" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#1d5cc4" />
                        <stop offset=".55" stopColor="#0d3585" />
                        <stop offset="1" stopColor="#07205a" />
                      </linearGradient>
                    </defs>
                    {" "}
                    <path className="bc__sh" fill="url(#bcB2)" d="M-20-20H232C330 18 372 108 348 206C330 276 280 304 290 390C300 476 356 536 430 570H-20z" />
                    <path className="bc__ln" d="M232-20C330 18 372 108 348 206C330 276 280 304 290 390C300 476 356 536 430 570" />
                  </svg>
                  {" "}
                  <div className="bc__in">
                    <div className="bc__left">
                      <img className="bc__logo" src="assets/img/logo-emblem.webp" alt="SAI Properties logo" width="256" height="256" />
                      <p className="bc__brand">SAI PROPERTIES</p>
                      <p className="bc__tag">Premium Real Estate</p>
                      {" "}
                      <svg className="bc__qr" viewBox="0 0 31 31" role="img" aria-label="QR code that opens WhatsApp">
                        <path fill="#f2cf7c" d="M0 0h31v31H0z" />
                        <path fill="#051640" shapeRendering="crispEdges" d="M3 3h7v1h-7zM11 3h3v1h-3zM17 3h1v1h-1zM21 3h7v1h-7zM3 4h1v1h-1zM9 4h1v1h-1zM11 4h2v1h-2zM19 4h1v1h-1zM21 4h1v1h-1zM27 4h1v1h-1zM3 5h1v1h-1zM5 5h3v1h-3zM9 5h1v1h-1zM13 5h1v1h-1zM16 5h2v1h-2zM19 5h1v1h-1zM21 5h1v1h-1zM23 5h3v1h-3zM27 5h1v1h-1zM3 6h1v1h-1zM5 6h3v1h-3zM9 6h1v1h-1zM11 6h4v1h-4zM16 6h1v1h-1zM18 6h2v1h-2zM21 6h1v1h-1zM23 6h3v1h-3zM27 6h1v1h-1zM3 7h1v1h-1zM5 7h3v1h-3zM9 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM18 7h1v1h-1zM21 7h1v1h-1zM23 7h3v1h-3zM27 7h1v1h-1zM3 8h1v1h-1zM9 8h1v1h-1zM13 8h1v1h-1zM17 8h1v1h-1zM21 8h1v1h-1zM27 8h1v1h-1zM3 9h7v1h-7zM11 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM19 9h1v1h-1zM21 9h7v1h-7zM11 10h1v1h-1zM13 10h1v1h-1zM17 10h3v1h-3zM3 11h1v1h-1zM5 11h2v1h-2zM8 11h3v1h-3zM12 11h2v1h-2zM21 11h1v1h-1zM24 11h1v1h-1zM26 11h2v1h-2zM5 12h2v1h-2zM10 12h3v1h-3zM14 12h2v1h-2zM17 12h1v1h-1zM22 12h1v1h-1zM26 12h1v1h-1zM3 13h3v1h-3zM8 13h2v1h-2zM14 13h3v1h-3zM19 13h2v1h-2zM22 13h1v1h-1zM3 14h6v1h-6zM11 14h2v1h-2zM14 14h1v1h-1zM16 14h2v1h-2zM19 14h2v1h-2zM24 14h2v1h-2zM5 15h1v1h-1zM9 15h2v1h-2zM12 15h5v1h-5zM19 15h1v1h-1zM21 15h3v1h-3zM25 15h3v1h-3zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM11 16h2v1h-2zM14 16h1v1h-1zM16 16h1v1h-1zM18 16h1v1h-1zM20 16h4v1h-4zM27 16h1v1h-1zM4 17h2v1h-2zM8 17h3v1h-3zM13 17h1v1h-1zM15 17h2v1h-2zM20 17h2v1h-2zM23 17h1v1h-1zM25 17h2v1h-2zM3 18h1v1h-1zM5 18h2v1h-2zM8 18h1v1h-1zM11 18h1v1h-1zM13 18h1v1h-1zM17 18h1v1h-1zM19 18h1v1h-1zM22 18h2v1h-2zM27 18h1v1h-1zM7 19h1v1h-1zM9 19h19v1h-19zM11 20h4v1h-4zM17 20h1v1h-1zM19 20h1v1h-1zM23 20h1v1h-1zM25 20h1v1h-1zM27 20h1v1h-1zM3 21h7v1h-7zM11 21h2v1h-2zM19 21h1v1h-1zM21 21h1v1h-1zM23 21h1v1h-1zM25 21h3v1h-3zM3 22h1v1h-1zM9 22h1v1h-1zM11 22h5v1h-5zM17 22h1v1h-1zM19 22h1v1h-1zM23 22h1v1h-1zM26 22h2v1h-2zM3 23h1v1h-1zM5 23h3v1h-3zM9 23h1v1h-1zM12 23h2v1h-2zM15 23h1v1h-1zM19 23h6v1h-6zM27 23h1v1h-1zM3 24h1v1h-1zM5 24h3v1h-3zM9 24h1v1h-1zM11 24h2v1h-2zM14 24h2v1h-2zM17 24h1v1h-1zM20 24h2v1h-2zM23 24h5v1h-5zM3 25h1v1h-1zM5 25h3v1h-3zM9 25h1v1h-1zM11 25h1v1h-1zM13 25h2v1h-2zM16 25h1v1h-1zM18 25h1v1h-1zM20 25h2v1h-2zM23 25h1v1h-1zM25 25h2v1h-2zM3 26h1v1h-1zM9 26h1v1h-1zM13 26h1v1h-1zM15 26h2v1h-2zM20 26h2v1h-2zM23 26h1v1h-1zM25 26h1v1h-1zM3 27h7v1h-7zM11 27h3v1h-3zM16 27h1v1h-1zM20 27h8v1h-8z" />
                      </svg>
                    </div>
                    {" "}
                    <i className="bc__dash bc__dash--t" />
                    <i className="bc__dash bc__dash--b" />
                    {" "}
                    <div className="bc__right">
                      <p className="bc__name">K. Vaikunthan</p>
                      <p className="bc__role">Director</p>
                      <i className="bc__rule" />
                      {" "}
                      <div className="bc__rows">
                        <i className="bc__pt bc__pt--t" />
                        <i className="bc__pt bc__pt--b" />
                        <div className="bc__row">
                          <svg className="bc__ic" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6.6 3.5 9 3l2 4.6-1.9 1.7a11 11 0 0 0 5.6 5.6l1.7-1.9L21 15l-.5 2.4c-.3 1.4-1.5 2.3-2.9 2.2A15.4 15.4 0 0 1 4.4 6.4c-.1-1.4.8-2.6 2.2-2.9z" />
                          </svg>
                          <span>{site.phoneDisplay}</span>
                        </div>
                        <div className="bc__row">
                          <svg className="bc__ic" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M3 6h18v12H3zM3.4 6.5 12 13l8.6-6.5" />
                          </svg>
                          <span>{site.email}</span>
                        </div>
                        <div className="bc__row">
                          <svg className="bc__ic" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
                          </svg>
                          <span>www.vaikunthan.com</span>
                        </div>
                        <div className="bc__row">
                          <svg className="bc__ic" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 21s7-6.4 7-11.5A7 7 0 0 0 5 9.500C5 14.600 12 21 12 21zM12 12a2.600 2.600 0 1 0 0-5.200 2.600 2.600 0 0 0 0 5.200z" />
                          </svg>
                          <Address />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="vcard__shine" />
                </div>
              </div>
            </div>
            {" "}
            <p className="vcard__turn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.700M20 4v4.700h-4.700M20 12a8 8 0 0 1-13.700 5.600L4 15.300M4 20v-4.700h4.700" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Press the card to turn it.
              <span>Scan the code to open WhatsApp.</span>
            </p>
            {" "}
            <ul className="ct__trust">
              <li>
                <i className="dot" />
                <span>
                  <b>Replies within 24 hours</b>
                  WhatsApp, phone or email
                </span>
              </li>
              {" "}
              <li>
                <svg>
                  <use href="#i-shield" />
                </svg>
                <span>
                  <b>{andList(devNames)}</b>
                  New launches and resale
                </span>
              </li>
              {" "}
              <li>
                <svg>
                  <use href="#i-pin" />
                </svg>
                <span>
                  <b>{`Office in ${area}`}</b>
                  Visits by appointment
                </span>
              </li>
            </ul>
            {" "}
            <div className="ct__actions">
              <a className="act act--wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
                <svg>
                  <use href="#i-wa" />
                </svg>
                WhatsApp
              </a>
              {" "}
              <a className="act" href={`tel:${site.phone}`}>
                <svg>
                  <use href="#i-phone" />
                </svg>
                Call
              </a>
              {" "}
              <a className="act" href={`mailto:${site.email}`}>
                <svg>
                  <use href="#i-mail" />
                </svg>
                Email
              </a>
              {" "}
              <a className="act" href="https://www.vaikunthan.com/" target="_blank" rel="noopener">
                <svg>
                  <use href="#i-globe" />
                </svg>
                Portfolio
              </a>
              {" "}
              <a className="act" href="assets/K-Vaikunthan-SAI-Properties.vcf" download="" id="saveContact">
                <svg>
                  <use href="#i-user" />
                </svg>
                Save contact
              </a>
            </div>
          </div>
          {" "}
          <form className="form" id="ctForm" noValidate>
            <h3>Send us a message</h3>
            {" "}
            <p className="muted">Write to us here and your message goes straight to our inbox. We reply within 24 hours.</p>
            {" "}
            <div className="f2">
              <div className="field">
                <input id="f-name" name="name" type="text" autoComplete="name" placeholder=" " required />
                <label htmlFor="f-name">Full name *</label>
                <p className="err" hidden>Please write your full name.</p>
              </div>
              {" "}
              <div className="field">
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder=" " required />
                <label htmlFor="f-email">Email address *</label>
                <p className="err" hidden>Please write an email address with an @.</p>
              </div>
            </div>
            {" "}
            <div className="f2">
              <div className="field">
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder=" " />
                <label htmlFor="f-phone">Phone number</label>
              </div>
              {" "}
              <div className="field field--sel">
                <select id="f-int" name="interest">
                  <option value="">Select option</option>
                  <option>Buying a Property</option>
                  <option>Selling a Property</option>
                  <option>Renting</option>
                  <option>Investment Property</option>
                  <option>Commercial Space</option>
                  <option>Other</option>
                </select>
                <label htmlFor="f-int">I'm interested in</label>
              </div>
            </div>
            {" "}
            <div className="field">
              <textarea id="f-msg" name="message" rows="4" placeholder=" " required />
              <label htmlFor="f-msg">Message *</label>
              <p className="err" hidden>Tell us a little about your requirements.</p>
            </div>
            {" "}
            <div className="btn-row">
              <button className="btn btn--gold magnetic" type="submit" id="sendMail" disabled data-wait="">
                <svg>
                  <use href="#i-mail" />
                </svg>
                {" "}
                <span>Send message</span>
              </button>
              {" "}
              <button className="btn btn--ghost" type="button" id="sendWa" disabled data-wait="">
                <svg>
                  <use href="#i-wa" />
                </svg>
                {" Send on WhatsApp"}
              </button>
            </div>
            {" "}
            <input className="hp" type="text" name="_honey" id="f-hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            {" "}
            <p className="form__status" role="status" id="fStatus" />
          </form>
        </div>
        {" "}
        <div className="map">
          <iframe title={`SAI Properties office location, ${area}`} data-src={`https://www.google.com/maps?q=${mapsQ}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          {" "}
          <div className="map__card">
            <p className="kicker">Our office</p>
            {" "}
            <h3>{area}</h3>
            {" "}
            <p>
              <Address />
            </p>
            {" "}
            <a className="btn btn--gold" href={placeLink} target="_blank" rel="noopener">
              <svg>
                <use href="#i-pin" />
              </svg>
              {" Get directions"}
            </a>
            {site.googleProfile && (
              <a className="map__g" href={site.googleProfile} target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" /></svg>
                Reviews and photos on our Google profile
              </a>)}
          </div>
        </div>
      </div>
    </section>
  );
}
