import { devNames, andList, projectsOf, devFrom, devCount } from '../data.js';

export default function Block1() {
  return (
    <section className="devs sec" id="developers" aria-labelledby="dev-h">
      <div className="wrap">
        <div className="devs__head">
          <h2 id="dev-h" className="h-big split-words">
            {`${devCount()}, `}
            <em>one trusted agent.</em>
          </h2>
          {" "}
          <p className="muted reveal">Compare {andList(devNames)} side by side, then let one team handle the viewing, the paperwork and the keys.</p>
        </div>
        {" "}
        <div className="devs__row">
          <button className="dv rv is-open" type="button" data-dev="Azizi">
            <img src="assets/img/p-royalbay.webp" alt="Azizi Royal Bay apartments on Palm Jumeirah" loading="lazy" />
            {" "}
            <span className="dv__in">
              <b className="dv__n">
                Azizi
                <i>Developments</i>
              </b>
              {" "}
              <span className="dv__more">
                <span className="dv__mask">
                  <span className="dv__txt">
                    <span className="dv__p">From Palm Jumeirah beachfront to Burj Azizi on Sheikh Zayed Road.</span>
                    <span className="dv__a">Palm Jumeirah, Meydan, Dubai South</span>
                  </span>
                  <span className="dv__f">
                    <span>
                      <b>{projectsOf("Azizi").length}</b>
                      projects
                    </span>
                    <span>
                      <b>{devFrom("Azizi")}</b>
                      starting from
                    </span>
                  </span>
                </span>
              </span>
            </span>
            {" "}
            <span className="dv__go">
              <span className="dv__gt">View Azizi projects</span>
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </span>
          </button>
          {" "}
          <button className="dv rv" type="button" data-dev="Danube">
            <img src="assets/img/partners/shahrukhz.webp" srcSet="assets/img/partners/shahrukhz-800.webp 800w, assets/img/partners/shahrukhz.webp 1300w" sizes="(max-width: 900px) 100vw, 60vw" alt="Shahrukhz Residences tower beside the sea in Dubai Maritime City" loading="lazy" />
            {" "}
            <span className="dv__in">
              <b className="dv__n">
                Danube
                <i>Properties</i>
              </b>
              {" "}
              <span className="dv__more">
                <span className="dv__mask">
                  <span className="dv__txt">
                    <span className="dv__p">Furnished waterfront and city towers with step-by-step payment plans.</span>
                    <span className="dv__a">Maritime City, Business Bay, JLT</span>
                  </span>
                  <span className="dv__f">
                    <span>
                      <b>{projectsOf("Danube").length}</b>
                      projects
                    </span>
                    <span>
                      <b>{devFrom("Danube")}</b>
                      starting from
                    </span>
                  </span>
                </span>
              </span>
            </span>
            {" "}
            <span className="dv__go">
              <span className="dv__gt">View Danube projects</span>
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </span>
          </button>
          {" "}
          <button className="dv rv" type="button" data-dev="Object 1">
            <img src="assets/img/partners/lum1nar.webp" alt="LUM1NAR towers in Jumeirah Village Triangle at dusk" loading="lazy" />
            {" "}
            <span className="dv__in">
              <b className="dv__n">Object 1</b>
              {" "}
              <span className="dv__more">
                <span className="dv__mask">
                  <span className="dv__txt">
                    <span className="dv__p">Contemporary apartments with resort-style pools in Jumeirah Village.</span>
                    <span className="dv__a">JVC, Jumeirah Village Triangle</span>
                  </span>
                  <span className="dv__f">
                    <span>
                      <b>{projectsOf("Object 1").length}</b>
                      projects
                    </span>
                    <span>
                      <b>{devFrom("Object 1")}</b>
                      starting from
                    </span>
                  </span>
                </span>
              </span>
            </span>
            {" "}
            <span className="dv__go">
              <span className="dv__gt">View Object 1 projects</span>
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </span>
          </button>
          {" "}
          <button className="dv rv" type="button" data-dev="Zoya">
            <img src="assets/img/partners/elinor.webp" srcSet="assets/img/partners/elinor-800.webp 800w, assets/img/partners/elinor.webp 1429w" sizes="(max-width: 900px) 100vw, 60vw" alt="Elinor by Zoya in Dubai South at sunset" loading="lazy" />
            {" "}
            <span className="dv__in">
              <b className="dv__n">
                Zoya
                <i>Developments</i>
              </b>
              {" "}
              <span className="dv__more">
                <span className="dv__mask">
                  <span className="dv__txt">
                    <span className="dv__p">Fully furnished apartments, with 1% monthly payment plans on selected projects.</span>
                    <span className="dv__a">Dubai South, Industrial City, Al Furjan</span>
                  </span>
                  <span className="dv__f">
                    <span>
                      <b>{projectsOf("Zoya").length}</b>
                      projects
                    </span>
                    <span>
                      <b>{devFrom("Zoya")}</b>
                      starting from
                    </span>
                  </span>
                </span>
              </span>
            </span>
            {" "}
            <span className="dv__go">
              <span className="dv__gt">View Zoya projects</span>
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
