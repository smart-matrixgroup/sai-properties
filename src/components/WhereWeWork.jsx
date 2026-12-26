export default function WhereWeWork() {
  return (
    <section className="where sec" id="where" aria-labelledby="where-h">
      <svg className="cv cv--slant" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V40L1440 0V90Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">Where we work</p>
            <h2 id="where-h" className="h-big split-words">
              {"Where the UAE grows, "}
              <em>we're there.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">
            <b>Innovating connectivity across global markets.</b>
            {" Residential and commercial properties across Dubai and key UAE locations."}
          </p>
        </div>
        {" "}
        <div className="xp" id="xp" role="group" aria-label="Locations, choose one to bring it to the centre">
          <a className="xp__p is-open" href="#projects" data-i="0">
            <img src="assets/img/p-royalbay.webp" alt="Azizi Royal Bay on Palm Jumeirah" loading="lazy" />
            {" "}
            <span className="xp__tab">Palm Jumeirah</span>
            {" "}
            <span className="xp__body">
              <span className="xp__brand">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#mark" />
                </svg>
                SAI Properties
              </span>
              {" "}
              <span className="xp__chip">Ready</span>
              {" "}
              <b>Palm Jumeirah</b>
              {" "}
              <span>Beachfront homes, ready to move in: Azizi Mina and Royal Bay.</span>
              {" "}
              <span className="xp__go">
                {"See projects "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </span>
            </span>
          </a>
          {" "}
          <a className="xp__p" href="#projects" data-i="1">
            <img src="assets/img/u2.webp" srcSet="assets/img/u2-720.webp 720w, assets/img/u2.webp 1067w" sizes="(max-width: 900px) 92vw, 40vw" alt="Sheikh Zayed Road towers at night" loading="lazy" />
            {" "}
            <span className="xp__tab">Sheikh Zayed Road</span>
            {" "}
            <span className="xp__body">
              <span className="xp__brand">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#mark" />
                </svg>
                SAI Properties
              </span>
              {" "}
              <span className="xp__chip">Off-plan</span>
              {" "}
              <b>Sheikh Zayed Road</b>
              {" "}
              <span>Burj Azizi: 725 m, the world's second tallest tower.</span>
              {" "}
              <span className="xp__go">
                {"See projects "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </span>
            </span>
          </a>
          {" "}
          <a className="xp__p" href="#projects" data-i="2">
            <img src="assets/img/p-riviera.webp" alt="Azizi Riviera beachfront in Meydan" loading="lazy" />
            {" "}
            <span className="xp__tab">Meydan</span>
            {" "}
            <span className="xp__body">
              <span className="xp__brand">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#mark" />
                </svg>
                SAI Properties
              </span>
              {" "}
              <span className="xp__chip">Off-plan</span>
              {" "}
              <b>Meydan</b>
              {" "}
              <span>Crystal lagoon living at Riviera and Rivière Rêve in MBR City.</span>
              {" "}
              <span className="xp__go">
                {"See projects "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </span>
            </span>
          </a>
          {" "}
          <a className="xp__p" href="#projects" data-i="3">
            <img src="assets/img/p-venice.webp" alt="Azizi Venice opera house and lagoon" loading="lazy" />
            {" "}
            <span className="xp__tab">Dubai South</span>
            {" "}
            <span className="xp__body">
              <span className="xp__brand">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#mark" />
                </svg>
                SAI Properties
              </span>
              {" "}
              <span className="xp__chip">Off-plan</span>
              {" "}
              <b>Dubai South</b>
              {" "}
              <span>Azizi Venice, a lagoon-front community built on a 24/7 schedule.</span>
              {" "}
              <span className="xp__go">
                {"See projects "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </span>
            </span>
          </a>
          {" "}
          <a className="xp__p" href="#florence" data-i="4">
            <img src="assets/img/florence-2.webp" alt="Azizi Florence townhouses in Sharjah" loading="lazy" />
            {" "}
            <span className="xp__tab">Sharjah</span>
            {" "}
            <span className="xp__body">
              <span className="xp__brand">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#mark" />
                </svg>
                SAI Properties
              </span>
              {" "}
              <span className="xp__chip">New launch</span>
              {" "}
              <b>Sharjah</b>
              {" "}
              <span>Azizi Florence, the emirate's largest masterplan, on the E311.</span>
              {" "}
              <span className="xp__go">
                {"See projects "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
