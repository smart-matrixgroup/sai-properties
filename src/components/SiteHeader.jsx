import { site, projects, devNames, andList, fromPrice, devCount } from '../data.js';

export default function SiteHeader() {
  return (
    <header className="mast" id="nav">
      <a className="skip" href="#about">Skip to content</a>
      {" "}
      <div className="nav">
        <div className="wrap nav__in">
          <a className="nav__logo" href="#home" aria-label="SAI Properties home">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <use href="#mark" />
            </svg>
            {" "}
            <span>
              <b>SAI PROPERTIES</b>
              <small>FZ-LLC · Dubai</small>
            </span>
          </a>
          {" "}
          <nav className="nav__links nav__links--l" aria-label="Main">
            <a href="#home">
              <svg className="ni" aria-hidden="true">
                <use href="#i-home" />
              </svg>
              Home
            </a>
            <a href="#about">
              <svg className="ni" aria-hidden="true">
                <use href="#p-about" />
              </svg>
              About
            </a>
            <a href="#services">
              <svg className="ni" aria-hidden="true">
                <use href="#p-services" />
              </svg>
              Services
            </a>
            {" "}
            <div className="nav__has">
              <a href="#projects">
                <svg className="ni" aria-hidden="true">
                  <use href="#p-projects" />
                </svg>
                {"Projects "}
                <svg className="chev" viewBox="0 0 12 12">
                  <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </a>
              {" "}
              <div className="mega">
                <div className="wrap mega__in">
                  <div className="mega__side">
                    <p className="mega__h">{devCount()}</p>
                    {" "}
                    <p className="muted">{`${andList(devNames)}: ${projects.length} projects across Dubai and Sharjah, ${fromPrice}.`}</p>
                    {" "}
                    <a className="link" href="#projects">See all projects</a>
                    {" "}
                    <a className="link" href="#florence">Azizi Florence details</a>
                    {" "}
                    <a className="link" href="#updates">Construction progress</a>
                  </div>
                  {" "}
                  <a className="mcard" href="#florence">
                    <img src="assets/img/florence-park-480.webp" alt="Azizi Florence park and townhouses in Sharjah" loading="lazy" />
                    <b>Azizi Florence</b>
                    {" "}
                    <span>
                      {"Sharjah "}
                      <br />
                      From AED 2.12M
                    </span>
                  </a>
                  {" "}
                  <a className="mcard" href="#projects">
                    <img src="assets/img/u2-480.webp" alt="Burj Azizi tower on Sheikh Zayed Road, Dubai" loading="lazy" />
                    <b>Burj Azizi</b>
                    {" "}
                    <span>
                      {"Sheikh Zayed Road "}
                      <br />
                      From AED 7.5M
                    </span>
                  </a>
                  {" "}
                  <a className="mcard" href="#projects">
                    <img src="assets/img/partners/shahrukhz-480.webp" alt="Shahrukhz Residences by Danube in Dubai Maritime City" loading="lazy" />
                    <b>Shahrukhz by Danube</b>
                    {" "}
                    <span>
                      {"Maritime City "}
                      <br />
                      From AED 1.65M
                    </span>
                  </a>
                  {" "}
                  <a className="mcard" href="#projects">
                    <img src="assets/img/partners/sky-level-1-480.webp" alt="Sky Level 1 by Object 1 in Jumeirah Village Circle, Dubai" loading="lazy" />
                    <b>Sky Level 1 by Object 1</b>
                    {" "}
                    <span>
                      {"JVC "}
                      <br />
                      From AED 945K
                    </span>
                  </a>
                  {" "}
                  <a className="mcard" href="#projects">
                    <img src="assets/img/partners/elinor-480.webp" alt="Elinor by Zoya, furnished apartments in Dubai South" loading="lazy" />
                    <b>Elinor by Zoya</b>
                    {" "}
                    <span>
                      {"Dubai South "}
                      <br />
                      From AED 647K
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </nav>
          {" "}
          <div className="nav__r">
          <nav className="nav__links nav__links--r" aria-label="More">
            <a href="#updates">
              <svg className="ni" aria-hidden="true">
                <use href="#p-updates" />
              </svg>
              Updates
            </a>
            <a href="#contact">
              <svg className="ni" aria-hidden="true">
                <use href="#p-call" />
              </svg>
              Contact
            </a>
          </nav>
          {" "}
          <div className="nav__actions">
            <a className="nav__tel" href={`tel:${site.phone}`}>
              <svg aria-hidden="true">
                <use href="#i-phone" />
              </svg>
              <span>{site.phoneDisplay}</span>
            </a>
            {" "}
            <a className="btn btn--gold magnetic nav__cta" href="#contact">
              <svg className="ni" aria-hidden="true">
                <use href="#p-enquire" />
              </svg>
              Enquire
            </a>
            {" "}
            <button className="nav__toggle" id="navToggle" aria-expanded="false" aria-label="Open menu">
              <span />
              <span />
            </button>
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}
