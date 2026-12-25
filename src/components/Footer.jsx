import { site, mapsQ } from '../data.js';
import Address from './Address.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <svg className="ribbon ribbon--top" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <g className="ribbon__a">
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170L1440,330C1200,320 1040,460 820,480C580,500 360,420 0,520Z" fill="url(#rbA)" opacity=".5" />
          <path d="M0,480C260,430 480,380 700,410C920,440 1120,330 1440,290L1440,360C1160,380 960,500 720,500C480,500 280,470 0,540Z" fill="url(#rbB)" />
        </g>
        <g className="ribbon__b">
          <image href="assets/img/rb-glow-blue.png" x="-40" y="0" width="1520" height="600" preserveAspectRatio="none" />
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170" fill="none" stroke="url(#rbL)" strokeWidth="1.4" />
          <path d="M0,525C300,475 560,425 820,452C1060,478 1240,402 1440,362" fill="none" stroke="url(#rbG)" strokeWidth="1.6" />
        </g>
      </svg>
      {" "}
      <div className="wrap">
        <div className="review" id="review">
          <div className="review__stars" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
          </div>
          {" "}
          <div className="review__txt">
            <p className="review__h">Happy with SAI Properties? Rate us on Google</p>
            {" "}
            <p className="review__p">Your review takes less than a minute and helps other buyers find an agent they can trust.</p>
          </div>
          {" "}
          <a className="review__btn" id="reviewLink" href={`${site.reviewLink}`} target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            Write a review
          </a>
        </div>
        {" "}
        <div className="footer__top">
          <div className="footer__brand">
            <a className="nav__logo" href="#home">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <use href="#mark" />
              </svg>
              <span>
                <b>SAI PROPERTIES</b>
                <small>FZ-LLC · Dubai</small>
              </span>
            </a>
            {" "}
            <p className="muted">Your gateway to luxury living in Dubai, connecting you to the finest properties and investment opportunities across the UAE.</p>
            {" "}
            <div className="footer__soc">
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
                <svg aria-hidden="true">
                  <use href="#i-wa" />
                </svg>
              </a>
              {" "}
              <a href={`tel:${site.phone}`} aria-label={`Call ${site.phoneDisplay}`}>
                <svg aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
              </a>
              {" "}
              <a href={`mailto:${site.email}`} aria-label="Email SAI Properties">
                <svg aria-hidden="true">
                  <use href="#i-mail" />
                </svg>
              </a>
              {" "}
              <a href={`https://maps.google.com/?q=${mapsQ}`} target="_blank" rel="noopener" aria-label="Office on Google Maps">
                <svg aria-hidden="true">
                  <use href="#i-pin" />
                </svg>
              </a>
            </div>
          </div>
          {" "}
          <div>
            <h4 aria-level="3">Quick links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#updates">Updates</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          {" "}
          <div>
            <h4 aria-level="3">Our services</h4>
            <ul>
              <li>
                <a href="#services">Residential Sales</a>
              </li>
              <li>
                <a href="#services">Commercial Properties</a>
              </li>
              <li>
                <a href="#services">Property Investment</a>
              </li>
              <li>
                <a href="#services">Property Management</a>
              </li>
              <li>
                <a href="#services">Buyer & Seller Advisory</a>
              </li>
              <li>
                <a href="#services">Legal & Documentation</a>
              </li>
            </ul>
          </div>
          {" "}
          <div>
            <h4 aria-level="3">Contact</h4>
            <ul>
              <li>
                <a href={`tel:${site.phone}`}>
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-wa" />
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-mail" />
                  </svg>
                  {site.email}
                </a>
              </li>
              <li>
                <a href="https://www.vaikunthan.com/" target="_blank" rel="noopener">
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-globe" />
                  </svg>
                  K. Vaikunthan's portfolio
                </a>
              </li>
              <li>
                <a href={`https://maps.google.com/?q=${mapsQ}`} target="_blank" rel="noopener">
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-pin" />
                  </svg>
                  <Address />
                </a>
              </li>
            </ul>
          </div>
        </div>
        {" "}
        <div className="fbrand">
          <svg className="fbrand__mark" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#mark" />
          </svg>
          {" "}
          <svg className="fwater" viewBox="0 0 1200 190" role="img" aria-label="SAI Properties">
            <defs>
              <clipPath id="fwClip">
                <text x="600" y="150" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600" fontSize="112" letterSpacing="24" textLength="1140" lengthAdjust="spacing">SAI PROPERTIES</text>
              </clipPath>
              {" "}
              <linearGradient id="fwGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7bc4ff" />
                <stop offset=".55" stopColor="#1796e4" />
                <stop offset="1" stopColor="#06649c" />
              </linearGradient>
              {" "}
              <linearGradient id="fwNavy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d5ebfe" />
                <stop offset="1" stopColor="#56b3f9" />
              </linearGradient>
            </defs>
            {" "}
            <text className="fw__ghost" x="600" y="150" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600" fontSize="112" letterSpacing="24" textLength="1140" lengthAdjust="spacing">SAI PROPERTIES</text>
            {" "}
            <g clipPath="url(#fwClip)">
              <g>
                <rect x="-10" y="40" width="1220" height="150" fill="#bfe2ff" />
                <path className="fv fv--1" fill="#7cc4ff" d="M-300 92Q-225 72 -150 92T0 92Q75 72 150 92T300 92Q375 72 450 92T600 92Q675 72 750 92T900 92Q975 72 1050 92T1200 92Q1275 72 1350 92T1500 92Q1575 72 1650 92T1800 92V230H-300Z" />
                <path className="fv fv--1" fill="none" stroke="#ffffff" strokeWidth="2.2" d="M-300 92Q-225 72 -150 92T0 92Q75 72 150 92T300 92Q375 72 450 92T600 92Q675 72 750 92T900 92Q975 72 1050 92T1200 92Q1275 72 1350 92T1500 92Q1575 72 1650 92T1800 92" />
                <path className="fv fv--2" fill="#3d9bf5" d="M-300 110Q-225 88 -150 110T0 110Q75 88 150 110T300 110Q375 88 450 110T600 110Q675 88 750 110T900 110Q975 88 1050 110T1200 110Q1275 88 1350 110T1500 110Q1575 88 1650 110T1800 110V230H-300Z" />
                <path className="fv fv--2" fill="none" stroke="#cfe9ff" strokeWidth="2.2" d="M-300 110Q-225 88 -150 110T0 110Q75 88 150 110T300 110Q375 88 450 110T600 110Q675 88 750 110T900 110Q975 88 1050 110T1200 110Q1275 88 1350 110T1500 110Q1575 88 1650 110T1800 110" />
                <path className="fv fv--3" fill="#1c66d6" d="M-300 129Q-225 111 -150 129T0 129Q75 111 150 129T300 129Q375 111 450 129T600 129Q675 111 750 129T900 129Q975 111 1050 129T1200 129Q1275 111 1350 129T1500 129Q1575 111 1650 129T1800 129V230H-300Z" />
                <path className="fv fv--3" fill="none" stroke="#8fcbff" strokeWidth="2.2" d="M-300 129Q-225 111 -150 129T0 129Q75 111 150 129T300 129Q375 111 450 129T600 129Q675 111 750 129T900 129Q975 111 1050 129T1200 129Q1275 111 1350 129T1500 129Q1575 111 1650 129T1800 129" />
                <path className="fv fv--4" fill="#0f3f9e" d="M-300 146Q-225 133 -150 146T0 146Q75 133 150 146T300 146Q375 133 450 146T600 146Q675 133 750 146T900 146Q975 133 1050 146T1200 146Q1275 133 1350 146T1500 146Q1575 133 1650 146T1800 146V230H-300Z" />
              </g>
            </g>
          </svg>
          {" "}
          <p className="fbrand__sub">FZ-LLC · Dubai, UAE</p>
        </div>
        {" "}
        <div className="footer__legal">
          <span>© 2026 SAI Properties FZ-LLC. All rights reserved.</span>
          <span>Photographs: Azizi Developments, Danube Properties, Object 1, Zoya Developments and Unsplash</span>
          <span className="footer__credit">
            Website designed &amp; developed by{" "}
            <a href="https://findoursmart.com/" target="_blank" rel="noopener">
              SMART (PVT) LTD
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
