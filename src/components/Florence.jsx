import { site } from '../data.js';

export default function Florence() {
  return (
    <section className="florence sec" id="florence" aria-labelledby="flo-h">
      <svg className="ribbon ribbon--light ribbon--fl1" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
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
      <svg className="ribbon ribbon--light ribbon--fl2" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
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
      <svg className="cv cv--ripple" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V50Q90 10 180 50T360 50T540 50T720 50T900 50T1080 50T1260 50T1440 50V90Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="fp__bar">
          <p>Featured projects</p>
          <div className="devtabs" id="fDev" role="group" aria-label="Choose a featured project">
            <button type="button" aria-pressed="true" data-fp="Azizi">Azizi Florence</button>
            <button type="button" aria-pressed="false" data-fp="Danube">Shahrukhz Residences</button>
            <button type="button" aria-pressed="false" data-fp="Object 1">V1TER</button>
            <button type="button" aria-pressed="false" data-fp="Zoya">Mirari Lagoon</button>
          </div>
        </div>
        {" "}
        <div data-fp="Azizi">
          <div className="flo__hero">
            <div className="flo__panels">
              <button type="button" className="panel p1" data-k="villas" aria-pressed="false">
                <img src="assets/img/florence-1.webp" alt="Azizi Florence standalone villa on a tree-lined street" loading="lazy" className="is-on" />
                <img src="assets/img/fl-v-c.webp" alt="Azizi Florence villa, second view" aria-hidden="true" loading="lazy" />
                <img src="assets/img/fl-v-b.webp" alt="Azizi Florence villa, third view" aria-hidden="true" loading="lazy" />
                <img src="assets/img/fl-v-a.webp" alt="Azizi Florence villa" aria-hidden="true" loading="lazy" />
                <span>Villas</span>
              </button>
              {" "}
              <button type="button" className="panel p2" data-k="townhouses" aria-pressed="false">
                <img src="assets/img/florence-2.webp" alt="Azizi Florence townhouses with carports and gardens" loading="lazy" className="is-on" />
                <img src="assets/img/fl-t-2.webp" alt="Azizi Florence townhouses, second view" aria-hidden="true" loading="lazy" />
                <img src="assets/img/fl-t-3.webp" alt="Azizi Florence townhouses, third view" aria-hidden="true" loading="lazy" />
                <span>Townhouses</span>
              </button>
              {" "}
              <button type="button" className="panel p3 is-active" data-k="masterplan" aria-pressed="true">
                <img src="assets/img/florence-3.webp" alt="Aerial view of the Azizi Florence masterplan" loading="lazy" className="is-on" />
                <img src="assets/img/fl-m-comm.webp" alt="Azizi Florence community" aria-hidden="true" loading="lazy" />
                <img src="assets/img/fl-m-park.webp" alt="Central park at Azizi Florence" aria-hidden="true" loading="lazy" />
                <img src="assets/img/florence-park.webp" srcSet="assets/img/florence-park-800.webp 800w, assets/img/florence-park.webp 1600w" sizes="(max-width: 900px) 60vw, 30vw" alt="Park at Azizi Florence" aria-hidden="true" loading="lazy" />
                <span>Masterplan</span>
              </button>
            </div>
            {" "}
            <div className="flo__intro" id="floIntro" aria-live="polite">
              <p className="tag" id="flTag">Off-Plan · Delivery Q3 2029</p>
              {" "}
              <p className="kicker" id="flKick">Sharjah's largest masterplan community</p>
              {" "}
              <h2 id="flo-h" className="h-big split-words">
                {"Azizi Florence. "}
                <em>A world of its own.</em>
              </h2>
              {" "}
              <p id="flP1">Sharjah's largest master-planned community: a destination where nature, family, architecture and a sense of belonging come together to create a life designed for lasting memories.</p>
              {" "}
              <p className="muted" id="flP2">
                {"Spanning "}
                <b>30 million sq. ft.</b>
                {", the community is anchored by the "}
                <b>1.7 million sq. ft. Azizi Bardini Park</b>
                , along with 100+ world-class amenities and an exceptional collection of apartments, townhouses and villas.
              </p>
              {" "}
              <div className="btn-row">
                <a className="btn btn--dark magnetic" id="flWa" href={`https://wa.me/${site.whatsapp}?text=I%20am%20interested%20in%20Azizi%20Florence%2C%20Sharjah`} target="_blank" rel="noopener">
                  <svg>
                    <use href="#i-wa" />
                  </svg>
                  {" Enquire on WhatsApp"}
                </a>
                {" "}
                <a className="btn btn--line" href="https://aziziflorence.com" target="_blank" rel="noopener">
                  {"Official site "}
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <dl className="flo__stats">
            <div>
              <dd>
                <span data-count="30">0</span>
                M
              </dd>
              <dt>Sq. ft. masterplan</dt>
            </div>
            {" "}
            <div>
              <dd>
                <span data-count="10000">0</span>
                +
              </dd>
              <dt>Homes</dt>
            </div>
            {" "}
            <div>
              <dd>
                <span data-count="1.7" data-dec="1">0</span>
                M
              </dd>
              <dt>Sq. ft. Bardini Park</dt>
            </div>
            {" "}
            <div>
              <dd>
                <span data-count="160000">0</span>
                +
              </dd>
              <dt>Trees & plants</dt>
            </div>
            {" "}
            <div>
              <dd>
                <span data-count="100">0</span>
                +
              </dd>
              <dt>Community amenities</dt>
            </div>
            {" "}
            <div>
              <dd>
                <span data-count="60">0</span>
                km
              </dd>
              <dt>Sikka pedestrian network</dt>
            </div>
          </dl>
          {" "}
          <div className="ftabs" id="ftabs">
            <div className="ftabs__bar" role="tablist" aria-label="Azizi Florence details">
              <button role="tab" id="ft0" aria-controls="fp0" aria-selected="true" tabIndex="0">Payment plan</button>
              <button role="tab" id="ft1" aria-controls="fp1" aria-selected="false" tabIndex="-1">Residences</button>
              <button role="tab" id="ft2" aria-controls="fp2" aria-selected="false" tabIndex="-1">Amenities</button>
              <button role="tab" id="ft3" aria-controls="fp3" aria-selected="false" tabIndex="-1">Location</button>
              <button role="tab" id="ft4" aria-controls="fp4" aria-selected="false" tabIndex="-1">Questions</button>
            </div>
            {" "}
            <div className="ftabs__panel" role="tabpanel" id="fp0" aria-labelledby="ft0">
              <div className="plan">
                <div className="plan__calc">
                  <div className="plan__top">
                    <h3 className="plan__h">Pay 30% while it's built, 70% when you get the keys.</h3>
                    {" "}
                    <div className="seg" role="group" aria-label="Choose a home type">
                      <button aria-pressed="true" data-p="2120000">Townhouse</button>
                      <button aria-pressed="false" data-p="4290000">Villa</button>
                    </div>
                  </div>
                  {" "}
                  <ol className="tl">
                    <li>
                      <i />
                      <b>Register your interest</b>
                      <span>Expression of Interest is open now</span>
                    </li>
                    {" "}
                    <li>
                      <i />
                      <b>30% during construction</b>
                      <span>Flexible instalments while it's built</span>
                    </li>
                    {" "}
                    <li>
                      <i />
                      <b>70% on handover</b>
                      <span>Expected in Q3 2029</span>
                    </li>
                  </ol>
                  {" "}
                  <div className="pbar" id="pbar">
                    <span className="pbar__a">
                      <b>30%</b>
                    </span>
                    <span className="pbar__b">
                      <b>70%</b>
                    </span>
                  </div>
                  {" "}
                  <dl className="pnums">
                    <div>
                      <dt>Starting price</dt>
                      <dd id="pT">AED 2,120,000</dd>
                    </div>
                    {" "}
                    <div>
                      <dt>During construction</dt>
                      <dd id="pA">AED 636,000</dd>
                    </div>
                    {" "}
                    <div>
                      <dt>On handover</dt>
                      <dd id="pB">AED 1,484,000</dd>
                    </div>
                  </dl>
                  {" "}
                  <div className="plan__foot">
                    <span className="ok">
                      <svg>
                        <use href="#i-shield" />
                      </svg>
                      100% freehold for all nationalities
                    </span>
                    {" "}
                    <span className="ok">
                      <svg>
                        <use href="#i-gem" />
                      </svg>
                      Golden Visa eligible from AED 2M
                    </span>
                    {" "}
                    <a className="btn btn--gold" href={`https://wa.me/${site.whatsapp}?text=Hello%20SAI%20Properties%2C%20please%20send%20me%20the%20full%20Azizi%20Florence%20payment%20schedule.`} target="_blank" rel="noopener">
                      <svg>
                        <use href="#i-wa" />
                      </svg>
                      {" Get the full schedule"}
                    </a>
                  </div>
                </div>
                {" "}
                <figure className="plan__img">
                  <img id="pImg" src="assets/img/florence-2.webp" alt="Azizi Florence townhouses with carports and gardens" loading="lazy" />
                  <span className="plan__chip">
                    <b id="pChip">Townhouse</b>
                    {" from "}
                    <span id="pFrom">AED 2.12M</span>
                  </span>
                </figure>
              </div>
            </div>
            {" "}
            <div className="ftabs__panel" role="tabpanel" id="fp1" aria-labelledby="ft1" hidden>
              <div className="homes3">
                <article className="rcard">
                  <div className="rcard__img">
                    <img src="assets/img/florence-1.webp" alt="Azizi Florence standalone villa" loading="lazy" />
                    <span className="pill">Golden Visa eligible</span>
                  </div>
                  <div className="rcard__b">
                    <h4>Villas</h4>
                    <p className="rcard__beds">4 – 6 Bedrooms</p>
                    <p className="rcard__price">
                      <small>From</small>
                      AED 4,290,000
                    </p>
                    <p>Signature G+2 family villas with double height living, internal courtyards, expansive master suites and dual rooftop terraces.</p>
                    <a className="btn btn--dark" href={`https://wa.me/${site.whatsapp}?text=I%20am%20interested%20in%20villas%20at%20Azizi%20Florence`} target="_blank" rel="noopener">
                      <svg>
                        <use href="#i-wa" />
                      </svg>
                      {" Enquire"}
                    </a>
                  </div>
                </article>
                {" "}
                <article className="rcard">
                  <div className="rcard__img">
                    <img src="assets/img/florence-2.webp" alt="Azizi Florence townhouses" loading="lazy" />
                    <span className="pill">Golden Visa eligible</span>
                  </div>
                  <div className="rcard__b">
                    <h4>Townhouses</h4>
                    <p className="rcard__beds">3 – 4 Bedrooms</p>
                    <p className="rcard__price">
                      <small>From</small>
                      AED 2,120,000
                    </p>
                    <p>Spacious G+1 townhouses with indoor living, outdoor space and elevated balconies, curated to make everyday life feel lavish.</p>
                    <a className="btn btn--dark" href={`https://wa.me/${site.whatsapp}?text=I%20am%20interested%20in%20townhouses%20at%20Azizi%20Florence`} target="_blank" rel="noopener">
                      <svg>
                        <use href="#i-wa" />
                      </svg>
                      {" Enquire"}
                    </a>
                  </div>
                </article>
                {" "}
                <article className="rcard">
                  <div className="rcard__img">
                    <img src="assets/img/florence-3.webp" alt="Azizi Florence masterplan with apartment buildings" loading="lazy" />
                  </div>
                  <div className="rcard__b">
                    <h4>Apartments</h4>
                    <p className="rcard__beds">Studio – 3 Bedrooms</p>
                    <p className="rcard__price">
                      <small>From</small>
                      AED 1,890,000
                    </p>
                    <p>Contemporary apartments designed for modern family life with premium finishes and community access.</p>
                    <a className="btn btn--dark" href={`https://wa.me/${site.whatsapp}?text=I%20am%20interested%20in%20apartments%20at%20Azizi%20Florence`} target="_blank" rel="noopener">
                      <svg>
                        <use href="#i-wa" />
                      </svg>
                      {" Enquire"}
                    </a>
                  </div>
                </article>
              </div>
            </div>
            {" "}
            <div className="ftabs__panel" role="tabpanel" id="fp2" aria-labelledby="ft2" hidden>
              <div className="amen">
                <h3>100+ amenities across 3 levels</h3>
                {" "}
                <div className="tabs" role="tablist" aria-label="Amenity groups">
                  <button role="tab" aria-selected="true" data-tab="0">Central Park</button>
                  <button role="tab" aria-selected="false" data-tab="1">Cluster Facilities</button>
                  <button role="tab" aria-selected="false" data-tab="2">Community Mall</button>
                </div>
                {" "}
                <ul className="amen__list" id="amenList" />
              </div>
            </div>
            {" "}
            <div className="ftabs__panel" role="tabpanel" id="fp3" aria-labelledby="ft3" hidden>
              <div className="conn">
                <h3>Well connected</h3>
                {" "}
                <p className="muted">Set in Um Fanain, Sharjah, directly across Sheikh Mohammed Bin Zayed Road (E311).</p>
                {" "}
                <ul>
                  <li>
                    <svg>
                      <use href="#i-road" />
                    </svg>
                    <span>Sheikh Mohammed Bin Zayed Road</span>
                    <b>Direct access</b>
                  </li>
                  {" "}
                  <li>
                    <svg>
                      <use href="#i-road" />
                    </svg>
                    <span>Emirates Road</span>
                    <b>10 min</b>
                  </li>
                  {" "}
                  <li>
                    <svg>
                      <use href="#i-plane" />
                    </svg>
                    <span>Sharjah International Airport</span>
                    <b>10 min</b>
                  </li>
                  {" "}
                  <li>
                    <svg>
                      <use href="#i-plane" />
                    </svg>
                    <span>Dubai International Airport</span>
                    <b>20 min</b>
                  </li>
                  {" "}
                  <li>
                    <svg>
                      <use href="#i-cap" />
                    </svg>
                    <span>University City, Sharjah</span>
                    <b>10 min</b>
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="ftabs__panel" role="tabpanel" id="fp4" aria-labelledby="ft4" hidden>
              <div className="faq">
                <details>
                  <summary>Is Azizi Florence the largest community in Sharjah?</summary>
                  <p>Yes. Spanning 30 million sq. ft., Azizi Florence is the largest lifestyle community in Sharjah, master-planned around a 1.7 million sq. ft. Signature Central Park with 49,000 planned residents.</p>
                </details>
                {" "}
                <details>
                  <summary>What payment plan is available?</summary>
                  <p>30/70 payment plan: 30% during construction and 70% on handover. Townhouses from AED 2.12M, Villas from AED 4.29M. Handover expected Q3 2029.</p>
                </details>
                {" "}
                <details>
                  <summary>Can foreign nationals buy freehold property here?</summary>
                  <p>Yes. Under Sharjah's 2022 ownership reforms, buyers of all nationalities can own on a 100% freehold basis, registered through SRERD.</p>
                </details>
                {" "}
                <details>
                  <summary>Does buying qualify me for a UAE Golden Visa?</summary>
                  <p>Yes. A property purchase of AED 2M or more qualifies for the 10-year UAE Golden Visa. Every townhouse (from AED 2.12M) and villa (from AED 4.29M) qualifies.</p>
                </details>
                {" "}
                <details>
                  <summary>Are there schools and mosques inside?</summary>
                  <p>Yes. On-site school for ~1,000 students, two main Jumma mosques and six cluster mosques are within walking distance.</p>
                </details>
              </div>
            </div>
          </div>
          {" "}
          <p className="src">Content sourced from aziziflorence.com, the official Azizi Developments website.</p>
        </div>
        {" "}
        <div className="fp" data-fp="Danube" hidden>
          <div className="fp__top">
            <div className="fp__gal">
              <figure>
                <img className="fp__big" src="assets/img/partners/srk-lagoon.webp" alt="Couple walking beside the beach lagoon with the sea behind" loading="lazy" />
                <figcaption>Beach lagoon</figcaption>
              </figure>
              {" "}
              <div className="fp__th">
                <button type="button" aria-pressed="true" aria-label="Show beach lagoon" data-alt="Couple walking beside the beach lagoon with the sea behind" data-cap="Beach lagoon">
                  <img src="assets/img/partners/srk-lagoon.webp" alt="Couple walking beside the beach lagoon with the sea behind" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show living room" data-alt="Bright living room with blue armchairs and a sea view" data-cap="Living room">
                  <img src="assets/img/partners/srk-living.webp" alt="Living room at Shahrukhz Residences" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show bedroom suite" data-alt="Bedroom suite with open wardrobes and a sea view" data-cap="Bedroom suite">
                  <img src="assets/img/partners/srk-suite.webp" alt="Bedroom suite at Shahrukhz Residences" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show king's club deck" data-alt="Rooftop club lounge overlooking the sea at sunset" data-cap="King's Club deck">
                  <img src="assets/img/partners/srk-club.webp" alt="Rooftop club at Shahrukhz Residences" loading="lazy" />
                </button>
              </div>
            </div>
            {" "}
            <div className="fp__txt">
              <p className="fp__by">Danube Properties, Dubai Maritime City</p>
              <h3>Shahrukhz Residences</h3>
              <p>A furnished waterfront tower with ocean views, a beach lagoon and a private rooftop club above the sea.</p>
              {" "}
              <dl>
                <div>
                  <dt>Starting price</dt>
                  <dd>AED 1.65M</dd>
                </div>
                <div>
                  <dt>Handover</dt>
                  <dd>Q4 2029</dd>
                </div>
                <div>
                  <dt>Payment plan</dt>
                  <dd>30/70</dd>
                </div>
                <div>
                  <dt>Homes</dt>
                  <dd>Studio to 3 bed, penthouses</dd>
                </div>
              </dl>
              {" "}
              <div className="btn-row">
                <a className="btn btn--dark magnetic" href={`https://wa.me/${site.whatsapp}?text=Hello%20SAI%20Properties%2C%20I%20am%20interested%20in%20Shahrukhz%20Residences.`} target="_blank" rel="noopener">
                  <svg>
                    <use href="#i-wa" />
                  </svg>
                  {" Enquire on WhatsApp"}
                </a>
                <a className="btn btn--line" href="https://danubeproperties.com/portfolio/shahrukhz-residences/" target="_blank" rel="noopener">
                  {"Official site "}
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="fp__more">
            <div>
              <h4>Over 40 amenities</h4>
              <ul className="fp__am">
                <li>Beach lagoon</li>
                <li>Infinity pool</li>
                <li>Rooftop club</li>
                <li>Indoor gym</li>
                <li>Longevity lounge</li>
                <li>Padel tennis</li>
                <li>Golf simulator</li>
                <li>Kids day care</li>
                <li>Spa</li>
                <li>Running track</li>
              </ul>
            </div>
            {" "}
            <div>
              <h4>Minutes away</h4>
              <ul className="fp__near">
                <li>
                  <span>Port Rashid boat station</span>
                  <b>2 min</b>
                </li>
                <li>
                  <span>Dubai Cruise Terminal 2</span>
                  <b>3 min</b>
                </li>
                <li>
                  <span>Dubai World Trade Centre</span>
                  <b>8 min</b>
                </li>
                <li>
                  <span>Jumeirah Beach</span>
                  <b>8 min</b>
                </li>
                <li>
                  <span>Burj Khalifa</span>
                  <b>10 min</b>
                </li>
                <li>
                  <span>Dubai International Airport</span>
                  <b>15 min</b>
                </li>
              </ul>
            </div>
          </div>
          {" "}
          <p className="src">Details from danubeproperties.com, checked in December 2026.</p>
        </div>
        {" "}
        <div className="fp" data-fp="Object 1" hidden>
          <div className="fp__top">
            <div className="fp__gal">
              <figure>
                <img className="fp__big" src="assets/img/partners/v1ter-pool.webp" alt="Pool terrace with palms and a pergola at dusk" loading="lazy" />
                <figcaption>Pool terrace</figcaption>
              </figure>
              {" "}
              <div className="fp__th">
                <button type="button" aria-pressed="true" aria-label="Show pool terrace" data-alt="Pool terrace with palms and a pergola at dusk" data-cap="Pool terrace">
                  <img src="assets/img/partners/v1ter-pool.webp" alt="Pool terrace with palms and a pergola at dusk" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show pool deck from above" data-alt="View down onto the landscaped pool deck" data-cap="Pool deck from above">
                  <img src="assets/img/partners/v1ter-aerial.webp" alt="Aerial view of V1TER in Jumeirah Village Circle" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show garden seating" data-alt="Shaded garden seating under a white pergola" data-cap="Garden seating">
                  <img src="assets/img/partners/v1ter-garden.webp" alt="Garden at V1TER" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show lobby" data-alt="Lobby with stone walls and green armchairs" data-cap="Lobby">
                  <img src="assets/img/partners/v1ter-lobby.webp" alt="Lobby at V1TER" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show shared lounge" data-alt="Shared lounge with blue sofas and work tables" data-cap="Shared lounge">
                  <img src="assets/img/partners/v1ter-lounge.webp" alt="Lounge at V1TER" loading="lazy" />
                </button>
              </div>
            </div>
            {" "}
            <div className="fp__txt">
              <p className="fp__by">Object 1, Jumeirah Village Circle</p>
              <h3>V1TER</h3>
              <p>A 25-storey building with furnished apartments, green terraces and a pool, close to the main attractions but away from the busy tourist routes.</p>
              {" "}
              <dl>
                <div>
                  <dt>Starting price</dt>
                  <dd>AED 560,000</dd>
                </div>
                <div>
                  <dt>Handover</dt>
                  <dd>Ask us</dd>
                </div>
                <div>
                  <dt>Building</dt>
                  <dd>25 storeys</dd>
                </div>
                <div>
                  <dt>Homes</dt>
                  <dd>Studio to 3 bed</dd>
                </div>
              </dl>
              {" "}
              <div className="btn-row">
                <a className="btn btn--dark magnetic" href={`https://wa.me/${site.whatsapp}?text=Hello%20SAI%20Properties%2C%20I%20am%20interested%20in%20V1TER.`} target="_blank" rel="noopener">
                  <svg>
                    <use href="#i-wa" />
                  </svg>
                  {" Enquire on WhatsApp"}
                </a>
                <a className="btn btn--line" href="https://object-1.com/project/v1ter/" target="_blank" rel="noopener">
                  {"Official site "}
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="fp__more">
            <div>
              <h4>In the building</h4>
              <ul className="fp__am">
                <li>Swimming pool</li>
                <li>Gym</li>
                <li>Sauna</li>
                <li>Steam room</li>
                <li>Clubhouse</li>
                <li>Lobby</li>
                <li>Covered parking</li>
              </ul>
            </div>
            {" "}
            <div>
              <h4>The neighbourhood</h4>
              <p>Jumeirah Village Circle is a well-connected community of apartments, villas and townhouses, with parks, schools, malls and clinics close by and easy access to the main roads.</p>
            </div>
          </div>
          {" "}
          <p className="src">Details from object-1.com, checked in December 2026.</p>
        </div>
        {" "}
        <div className="fp" data-fp="Zoya" hidden>
          <div className="fp__top">
            <div className="fp__gal">
              <figure>
                <img className="fp__big" src="assets/img/partners/mirari.webp" alt="Mirari Lagoon at dusk with palms along the street" loading="lazy" />
                <figcaption>Exterior</figcaption>
              </figure>
              {" "}
              <div className="fp__th">
                <button type="button" aria-pressed="true" aria-label="Show exterior" data-alt="Mirari Lagoon at dusk with palms along the street" data-cap="Exterior">
                  <img src="assets/img/partners/mirari.webp" alt="Mirari Lagoon at dusk with palms along the street" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show living room" data-alt="Living and dining room with a cream sofa" data-cap="Living room">
                  <img src="assets/img/partners/mirari-living.webp" alt="Living and dining room with a cream sofa" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show studio" data-alt="Furnished studio with a kitchen and a desk" data-cap="Studio">
                  <img src="assets/img/partners/mirari-studio.webp" alt="Furnished studio with a kitchen and a desk" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show reception" data-alt="Reception lounge with a tall stone wall and a chandelier" data-cap="Reception">
                  <img src="assets/img/partners/mirari-reception.webp" alt="Reception lounge with a tall stone wall and a chandelier" loading="lazy" />
                </button>
                <button type="button" aria-pressed="false" aria-label="Show gym" data-alt="Gym with garden views" data-cap="Gym">
                  <img src="assets/img/partners/mirari-gym.webp" alt="Gym with garden views" loading="lazy" />
                </button>
              </div>
            </div>
            {" "}
            <div className="fp__txt">
              <p className="fp__by">Zoya Developments, Dubai Industrial City</p>
              <h3>Mirari Lagoon</h3>
              <p>Furnished apartments planned around lagoon pools, landscaped gardens and places to meet, with a resort-style infinity pool.</p>
              {" "}
              <dl>
                <div>
                  <dt>Starting price</dt>
                  <dd>AED 565,000</dd>
                </div>
                <div>
                  <dt>Handover</dt>
                  <dd>Q4 2028</dd>
                </div>
                <div>
                  <dt>Payment plan</dt>
                  <dd>20% down, then 1% monthly</dd>
                </div>
                <div>
                  <dt>Homes</dt>
                  <dd>Studio to 2 bed</dd>
                </div>
              </dl>
              {" "}
              <div className="btn-row">
                <a className="btn btn--dark magnetic" href={`https://wa.me/${site.whatsapp}?text=Hello%20SAI%20Properties%2C%20I%20am%20interested%20in%20Mirari%20Lagoon.`} target="_blank" rel="noopener">
                  <svg>
                    <use href="#i-wa" />
                  </svg>
                  {" Enquire on WhatsApp"}
                </a>
                <a className="btn btn--line" href="https://www.zoyadevelopments.ae/mirari-lagoon-by-zoya/" target="_blank" rel="noopener">
                  {"Official site "}
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="fp__more">
            <div>
              <h4>In the building</h4>
              <ul className="fp__am">
                <li>Lagoon pools</li>
                <li>Infinity pool</li>
                <li>Gym</li>
                <li>Landscaped gardens</li>
                <li>Running track</li>
                <li>Multipurpose hall</li>
              </ul>
            </div>
            {" "}
            <div>
              <h4>Minutes away</h4>
              <ul className="fp__near">
                <li>
                  <span>Sapphire Mall</span>
                  <b>8 min</b>
                </li>
                <li>
                  <span>Al Maktoum International Airport</span>
                  <b>10 min</b>
                </li>
                <li>
                  <span>IMG Worlds of Adventure</span>
                  <b>14 min</b>
                </li>
                <li>
                  <span>Expo City Dubai</span>
                  <b>25 min</b>
                </li>
                <li>
                  <span>Palm Jebel Ali</span>
                  <b>30 min</b>
                </li>
              </ul>
            </div>
          </div>
          {" "}
          <p className="src">Details from zoyadevelopments.ae, checked in December 2026.</p>
        </div>
      </div>
    </section>
  );
}
