export default function Updates() {
  return (
    <section className="updates sec" id="updates" aria-labelledby="up-h">
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">Live progress</p>
            <h2 id="up-h" className="h-big split-words">
              {"Construction "}
              <em>updates.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">See how Azizi, Danube and Object 1 projects are moving on site: progress, stage and expected handover.</p>
        </div>
        {" "}
        <div className="cu" id="ub">
          <article className="cu__spot" id="uSpot" aria-live="polite">
            <img className="cu__img" id="sImg" src="assets/img/u2.webp" alt="Project under construction" />
            {" "}
            <div className="cu__top">
              <span className="cu__st" id="sSt" />
              <span className="cu__date" id="sDate" />
            </div>
            {" "}
            <div className="cu__glass">
              <div className="cu__ring">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" />
                  <circle cx="60" cy="60" r="52" id="sArc" />
                </svg>
                <b>
                  <span id="sPct">0</span>
                  <i>%</i>
                </b>
                <small>built</small>
              </div>
              {" "}
              <div className="cu__info">
                <h3 id="sName">Shahrukhz Residences site progress</h3>
                {" "}
                <p className="cu__loc">
                  <svg>
                    <use href="#i-pin" />
                  </svg>
                  <span id="sLoc">Dubai Maritime City, Dubai</span>
                </p>
                {" "}
                <dl className="cu__facts">
                  <div>
                    <dt>Handover</dt>
                    <dd id="sDel">Q4 2029</dd>
                  </div>
                  <div>
                    <dt>Stage</dt>
                    <dd id="sStage" />
                  </div>
                </dl>
              </div>
              {" "}
              <p className="cu__txt" id="sTxt">Shoring is complete, piling is nearly done and excavation is in progress. The main contractor is on board and has started work.</p>
              {" "}
              <a className="cu__link" id="sLink" href="https://danubeproperties.com/construction/shahrukhz/" target="_blank" rel="noopener">
                {"Official progress page "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </article>
          {" "}
          <div className="cu__panel">
            <div className="cu__fil" id="uTabs" role="group" aria-label="Filter updates by developer">
              <button aria-pressed="true" data-f="All">
                <b>19</b>
                <span>All sites</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Azizi">
                <b>9</b>
                <span>Azizi</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Danube">
                <b>6</b>
                <span>Danube</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Object 1">
                <b>4</b>
                <span>Object 1</span>
              </button>
            </div>
            {" "}
            <div className="cu__rows" id="urows">
              <article>
                <p>Burj Azizi</p>
                <p>Sheikh Zayed Road, Dubai. Under Construction. 18% built. Handover: Q4 2028. As of May 2026: Raft foundation & 9-basement automated car park underway with ~750 workers on site daily. Extensive foundation & structural work progressing. Tower to reach 725m — world's 2nd tallest.</p>
              </article>
              <article>
                <p>RA1N</p>
                <p>Jumeirah Village Circle, Dubai. Completed. 100% built. Handover: Completed. The 25-storey building in JVC is finished. Ask us which homes are available now.</p>
              </article>
              <article>
                <p>Oceanz</p>
                <p>Dubai Maritime City, Dubai. Advanced Construction. 56% built. Handover: Q1 2027. Tower 1 slabs are complete. Tower 2 has reached level 41 and Tower 3 level 18, with block work, plaster and paint following behind.</p>
              </article>
              <article>
                <p>Azizi Venice</p>
                <p>Dubai South, Dubai. Under Construction. 50% built. Handover: Q4 2025 – 2027 (Phases). 24/7 round-the-clock construction schedule. 1,503 homes sold in August 2026 alone (13.5% of all Dubai home sales). Won Best Luxury Residential Development — Luxury Lifestyle Awards 2025.</p>
              </article>
              <article>
                <p>1WOOD</p>
                <p>Jumeirah Village Circle, Dubai. Under Construction. Handover: Ask us. Work is under way on the 17-storey building. Object 1 shares progress by video, so you can see the site for yourself.</p>
              </article>
              <article>
                <p>Fashionz</p>
                <p>Jumeirah Village Triangle, Dubai. Advanced Construction. 50% built. Handover: July 2027. The 29th floor slab is being cast. Block work has reached the 23rd floor and internal finishes have started.</p>
              </article>
              <article>
                <p>Azizi Riviera Beachfront I</p>
                <p>Meydan, MBR City, Dubai. Advanced Construction. 58% built. Handover: Q4 2027. Official milestone: 58% construction complete. Mediterranean-inspired community advancing rapidly with KONE elevator installations underway across multiple buildings.</p>
              </article>
              <article>
                <p>LUM1NAR Towers</p>
                <p>Jumeirah Village Triangle, Dubai. Under Construction. Handover: Ask us. Work is under way on the LUM1NAR towers. Watch the latest site video from Object 1.</p>
              </article>
              <article>
                <p>Diamondz</p>
                <p>Jumeirah Lake Towers, Dubai. Under Construction. 35% built. Handover: Nov 2027. Foundations are complete. Podium 10 of Wing A and podium 6 of Wing B are cast, with all major subcontractors on board.</p>
              </article>
              <article>
                <p>Azizi Creek Views III</p>
                <p>Dubai Healthcare City, Dubai. Under Construction. 55% built. Handover: Q3 2027. KONE elevator systems being installed. Panoramic Creek Views III advancing in Dubai Healthcare City. Modern finishes and premium interiors taking shape.</p>
              </article>
              <article>
                <p>EVERGR1N House</p>
                <p>Jumeirah Garden City, Dubai. Under Construction. Handover: Ask us. Work is under way in Jumeirah Garden City. Watch the latest site video from Object 1.</p>
              </article>
              <article>
                <p>Bayz101</p>
                <p>Business Bay, Dubai. Under Construction. 27% built. Handover: June 2028. Shoring, piling and excavation are complete. The main contractor is building the substructure.</p>
              </article>
              <article>
                <p>Azizi Rivière Rêve</p>
                <p>Meydan, MBR City, Dubai. Advanced Construction. 62% built. Handover: Q2 2027. Advancing rapidly alongside Riviera Beachfront. Hotel-inspired luxury development with KONE elevator integration confirmed. Infinity pool & five-star amenities installation in progress.</p>
              </article>
              <article>
                <p>Sparklz</p>
                <p>Al Furjan, Dubai. Under Construction. 18% built. Handover: Q2 2028. Enabling works are complete, the substructure is nearly finished and the first podium slab is partly cast.</p>
              </article>
              <article>
                <p>Azizi Central</p>
                <p>Dubai Sports City, Dubai. Under Construction. 35% built. Handover: Q2 2027. Official milestone: 35% construction complete. Structure and interiors progressing in Dubai Sports City with commissioning, landscaping and quality audits commencing.</p>
              </article>
              <article>
                <p>Azizi Florence</p>
                <p>Um Fanain, Sharjah. New Launch. 5% built. Handover: Q3 2029. Sharjah's largest masterplan — New Launch 2026. Site preparation underway across 30M sqft. Expression of Interest phase open. 30/70 payment plan. Golden Visa eligible.</p>
              </article>
              <article>
                <p>Azizi Mina</p>
                <p>Palm Jumeirah, Dubai. Completed. 100% built. Handover: Completed. 178 apartments & 4 penthouses fully handed over. Residents enjoying beachfront lifestyle on Palm Jumeirah. Ready to move in units available for resale.</p>
              </article>
              <article>
                <p>Azizi Royal Bay</p>
                <p>Palm Jumeirah, Dubai. Completed. 100% built. Handover: Completed. 90 luxury units & 2 penthouses successfully handed over. Iconic 45° rotated tower offering exclusive sea views. Ready to move in units available for resale.</p>
              </article>
            </div>
          </div>
        </div>
        {" "}
        <p className="src">
          {"Progress figures from "}
          <a href="https://www.azizidevelopments.com/construction-updates" target="_blank" rel="noopener">Azizi Developments</a>
          {" (October 2026) and "}
          <a href="https://danubeproperties.com/" target="_blank" rel="noopener">Danube Properties</a>
          {" (30 November 2026). Object 1 publishes site videos instead of percentages."}
        </p>
      </div>
    </section>
  );
}
