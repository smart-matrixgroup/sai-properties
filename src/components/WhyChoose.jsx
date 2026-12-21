import { devNames } from '../data.js';

export default function WhyChoose() {
  return (
    <section className="start" id="start" aria-labelledby="start-h">
      <svg className="ribbon ribbon--light ribbon--deep ribbon--st1" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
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
      <svg className="ribbon ribbon--light ribbon--deep ribbon--st2" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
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
      <svg className="wave-top" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 100V52C170 14 350 2 560 32s430 58 640 28c100-14 170-34 240-52V100z" />
      </svg>
      {" "}
      <div className="wrap">
        <form className="finder" id="finder" aria-label="Find a property">
          <label className="ff">
            <span>Location</span>
            <select id="fLoc">
              <option value="">All of the UAE</option>
              <option>Palm Jumeirah</option>
              <option>Sheikh Zayed Road</option>
              <option>Meydan</option>
              <option>Dubai South</option>
              <option>Dubai Healthcare City</option>
              <option>Dubai Maritime City</option>
              <option>Business Bay</option>
              <option>Jumeirah Village Circle</option>
              <option>Jumeirah Village Triangle</option>
              <option>Al Furjan</option>
              <option>Sharjah</option>
            </select>
          </label>
          {" "}
          <label className="ff">
            <span>Property type</span>
            <select id="fType">
              <option value="">Any type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Townhouse</option>
              <option>Penthouse</option>
            </select>
          </label>
          {" "}
          <label className="ff">
            <span>Starting price</span>
            <select id="fBud">
              <option value="">Any budget</option>
              <option value="1">Up to AED 1M</option>
              <option value="2">AED 1M to 3M</option>
              <option value="3">AED 3M and above</option>
            </select>
          </label>
          {" "}
          <button className="btn btn--gold magnetic" type="submit">
            <svg>
              <use href="#i-search" />
            </svg>
            {" Find properties"}
          </button>
        </form>
        {" "}
        <p className="finder__msg" id="fMsg" role="status" />
        {" "}
        <div className="why">
          <figure className="why__img">
            <img src="assets/img/u5.webp" alt="Glass towers in Dubai against a clear sky" loading="lazy" />
            <div className="gw gw--a">
              <b>10+</b>
              <span>
                {"years in UAE "}
                <br />
                real estate
              </span>
            </div>
            {" "}
            <div className="gw gw--b">
              <span className="gw__ic">
                <svg>
                  <use href="#i-key" />
                </svg>
              </span>
              <span>
                <b>200+</b>
                <small>properties sold</small>
              </span>
            </div>
            {" "}
            <div className="gw gw--c">
              <span className="gw__dot" />
              <span>
                <b>{devNames.length} developers</b>
                <small>{devNames.join(", ")}</small>
              </span>
            </div>
          </figure>
          {" "}
          <div className="why__right">
            <div className="start__head">
              <p className="kicker reveal">Why SAI Properties</p>
              {" "}
              <h2 id="start-h" className="h-big split-words">
                {"Why choose "}
                <em>SAI Properties.</em>
              </h2>
              {" "}
              <p className="muted reveal">Premium real estate solutions in the UAE, connecting you to the finest properties and investment opportunities across Dubai and global markets.</p>
            </div>
            {" "}
            <div className="waves" id="waves">
              <article className="wv">
                <div className="wv__in">
                  <span className="wv__ic">
                    <svg>
                      <use href="#i-shield" />
                    </svg>
                  </span>
                  <h3>Trusted Expertise</h3>
                  <p>Over a decade of navigating the UAE real estate market with integrity and deep local knowledge.</p>
                </div>
              </article>
              {" "}
              <article className="wv">
                <div className="wv__in">
                  <span className="wv__ic">
                    <svg>
                      <use href="#i-user" />
                    </svg>
                  </span>
                  <h3>Client-First Approach</h3>
                  <p>Every decision we make is guided by your goals, whether buying, selling, or investing.</p>
                </div>
              </article>
              {" "}
              <article className="wv">
                <div className="wv__in">
                  <span className="wv__ic">
                    <svg>
                      <use href="#i-chart" />
                    </svg>
                  </span>
                  <h3>Market Intelligence</h3>
                  <p>Data-driven insights and global market connectivity to maximise your property returns.</p>
                </div>
              </article>
              {" "}
              <article className="wv">
                <div className="wv__in">
                  <span className="wv__ic">
                    <svg>
                      <use href="#i-gem" />
                    </svg>
                  </span>
                  <h3>Premium Portfolio</h3>
                  <p>Curated residential and commercial properties across Dubai and key UAE locations.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
