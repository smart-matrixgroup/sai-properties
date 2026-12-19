export default function Projects() {
  return (
    <section className="proj sec" id="projects" aria-labelledby="projects-h">
      <svg className="cv cv--sky" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V58H120V40H200V58H330V22H390V10H420V22H470V58H610V34H700V58H820V4H850V-6H866V4H896V58H1020V30H1110V46H1230V18H1300V58H1440V90Z" />
      </svg>
      {" "}
      <div className="pbg" id="pBg" aria-hidden="true">
        <img alt="" />
        <img alt="" />
      </div>
      {" "}
      <div className="wrap proj__head proj__head--c">
        <h2 id="projects-h" className="h-big split-words">
          {"Find the home that "}
          <em>fits your life.</em>
        </h2>
        {" "}
        <p className="proj__lead reveal">20 projects by Azizi, Danube and Object 1. Start from AED 538,000, or wake up beside the sea on Palm Jumeirah.</p>
        {" "}
        <div className="chips" role="group" aria-label="Highlight projects">
          <button className="chip is-on" data-f="All">All</button>
          <button className="chip" data-f="Azizi">Azizi</button>
          <button className="chip" data-f="Danube">Danube</button>
          <button className="chip" data-f="Object 1">Object 1</button>
          <button className="chip" data-f="Ready">Ready</button>
        </div>
      </div>
      {" "}
      <div className="ring" id="cflow" tabIndex="0" role="group" aria-roledescription="carousel" aria-label="Featured projects, use the arrow keys to browse">
        <article>
          <h3>Azizi Florence</h3>
          <p>Villa / Townhouse / Apartment by Azizi in Um Fanain, Sharjah — E311. From AED 2,120,000. Bedrooms: 3–6. Off-plan, handover Q3 2029. Sharjah's Largest Masterplan · 10,000+ Homes · 1.7M sqft Park · 30/70 Payment Plan.</p>
        </article>
        <article>
          <h3>Burj Azizi</h3>
          <p>Suites / Apartments / Hotel by Azizi in Sheikh Zayed Road, Dubai. From AED 7,500,000. Bedrooms: 1–5+. Off-plan, handover Q4 2028. World's 2nd Tallest Tower · 725m · 131+ Floors · 7-Star Hotel · 1,047 Residences.</p>
        </article>
        <article>
          <h3>Azizi Venice</h3>
          <p>Apartment / Villa by Azizi in Dubai South, Dubai. From AED 600,000. Bedrooms: Studio–3. Off-plan, handover Q4 2026. Crystal Lagoon · 36,000+ Units · Opera House · Waterfront Boulevard.</p>
        </article>
        <article>
          <h3>Azizi Riviera</h3>
          <p>Apartment by Azizi in Meydan, MBR City, Dubai. From AED 538,000. Bedrooms: Studio–3. Off-plan, handover Q4 2027. Mediterranean Community · 75 Buildings · Crystal Lagoon · 5-Star Hotel.</p>
        </article>
        <article>
          <h3>Azizi Creek Views III</h3>
          <p>Apartment by Azizi in Dubai Healthcare City, Al Jaddaf. From AED 538,000. Bedrooms: Studio–3. Off-plan, handover Q3 2027. Panoramic Creek Views · Modern Finishes · Near Downtown Dubai.</p>
        </article>
        <article>
          <h3>Azizi Rivière Rêve</h3>
          <p>Apartment by Azizi in Meydan, MBR City, Dubai. From AED 900,000. Bedrooms: Studio–3. Off-plan, handover Q2 2027. 5-Star Hotel-Inspired · Infinity Pool · Crystal Lagoon · Retail Boulevard.</p>
        </article>
        <article>
          <h3>Azizi Mina</h3>
          <p>Apartment / Penthouse by Azizi in Palm Jumeirah, Dubai. From AED 3,200,000. Bedrooms: 1–4. Ready. 178 Apartments · 4 Penthouses · Beachfront · Ready to Move.</p>
        </article>
        <article>
          <h3>Azizi Royal Bay</h3>
          <p>Apartment / Penthouse by Azizi in Palm Jumeirah, Dubai. From AED 2,500,000. Bedrooms: 1–4. Ready. 90 Units · Sea Views · Private Beach · Gym & Pool.</p>
        </article>
        <article>
          <h3>Shahrukhz Residences</h3>
          <p>Apartment by Danube in Dubai Maritime City, Dubai. From AED 1,650,000. Bedrooms: Studio–3. Off-plan, handover Q4 2029. Furnished waterfront homes and penthouses · 30/70 payment plan.</p>
        </article>
        <article>
          <h3>Bayz101</h3>
          <p>Apartment by Danube in Business Bay, Dubai. From AED 1,175,000. Bedrooms: Studio–4. Off-plan, handover June 2028. 1,346 apartments · 30/60 payment plan.</p>
        </article>
        <article>
          <h3>Diamondz</h3>
          <p>Apartment by Danube in Jumeirah Lake Towers, Dubai. From AED 1,100,000. Bedrooms: Studio–4. Off-plan, handover Nov 2027. 1,219 apartments · 30/60 payment plan.</p>
        </article>
        <article>
          <h3>Oceanz</h3>
          <p>Apartment by Danube in Dubai Maritime City, Dubai. From AED 1,200,000. Bedrooms: Studio–4. Off-plan, handover Q1 2027. 1,705 apartments · 30/70 payment plan.</p>
        </article>
        <article>
          <h3>Fashionz</h3>
          <p>Apartment by Danube in Jumeirah Village Triangle, Dubai. From AED 1,513,000. Bedrooms: Studio–3. Off-plan, handover July 2027. 788 apartments · 30/70 payment plan.</p>
        </article>
        <article>
          <h3>Sparklz</h3>
          <p>Apartment by Danube in Al Furjan, Dubai. From AED 900,000. Bedrooms: Studio–3. Off-plan, handover Q2 2028. 356 apartments · 30/60 payment plan.</p>
        </article>
        <article>
          <h3>V1TER</h3>
          <p>Apartment by Object 1 in Jumeirah Village Circle, Dubai. From AED 560,000. Bedrooms: Studio–3. Off-plan, handover Ask us. 25-storey tower with furnished apartments.</p>
        </article>
        <article>
          <h3>1WOOD</h3>
          <p>Apartment by Object 1 in Jumeirah Village Circle, Dubai. From AED 635,136. Bedrooms: Studio–2. Off-plan, handover Ask us. 17 storeys · Furnished apartments · Coworking space · Pool.</p>
        </article>
        <article>
          <h3>Sky Level 1</h3>
          <p>Apartment by Object 1 in Jumeirah Village Circle, Dubai. From AED 945,000. Bedrooms: 1. Off-plan, handover Ask us. Contemporary one-bedroom homes in JVC.</p>
        </article>
        <article>
          <h3>RA1N</h3>
          <p>Apartment by Object 1 in Jumeirah Village Circle, Dubai. From AED 959,936. Bedrooms: 1–2. Ready. 25-storey building in a quiet part of JVC.</p>
        </article>
        <article>
          <h3>LUM1NAR Tower 1</h3>
          <p>Apartment by Object 1 in Jumeirah Village Triangle, Dubai. Price on request. Bedrooms: Ask us. Off-plan, handover Ask us. Modern apartments in JVT.</p>
        </article>
        <article>
          <h3>IR1DIAN Park</h3>
          <p>Apartment by Object 1 in Jumeirah Village Circle, Dubai. Price on request. Bedrooms: Ask us. Off-plan, handover Ask us. Low-rise homes with landscaped gardens, pool and gym.</p>
        </article>
      </div>
      {" "}
      <div className="wrap dockrow">
        <button className="ibtn ibtn--prev" id="pPrev" aria-label="Previous project">
          <svg>
            <use href="#i-arrow" />
          </svg>
        </button>
        {" "}
        <div className="dots" id="pDots" />
        {" "}
        <button className="ibtn" id="pNext" aria-label="Next project">
          <svg>
            <use href="#i-arrow" />
          </svg>
        </button>
      </div>
    </section>
  );
}
