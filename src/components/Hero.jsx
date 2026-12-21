import { devNames, andList, minPrice, aed } from '../data.js';

export default function Hero() {
  return (
    <section className="journey" id="home" aria-labelledby="hero-h">
      <div className="journey__stage">
        <div className="scene is-on" data-level="0" data-name="Street Level">
          <video className="scene__vid" id="heroVid" muted loop playsInline preload="none" poster="assets/img/u1.webp" aria-label="Tour of an Azizi waterfront residence: exterior, living room, bedroom, bathroom and kitchen">
            <source src="assets/video/hero.mp4" type="video/mp4" />
          </video>
        </div>
        {" "}
        <div className="scene" data-level="24" data-name="Private Villas">
          <picture>
            <source media="(max-aspect-ratio: 3/4)" srcSet="assets/img/hero-villas-p.webp" />
            <img src="assets/img/hero-villas.webp" alt="Modern two-storey villa with glass walls and an infinity pool at blue hour" decoding="async" width="1672" height="941" />
          </picture>
          {" "}
          <span className="hot" style={{ "--x": "52%", "--y": "70%" }}>
            <i />
            Private pool
          </span>
          {" "}
          <span className="hot" style={{ "--x": "30%", "--y": "30%" }}>
            <i />
            Rooftop terrace
          </span>
        </div>
        {" "}
        <div className="scene scene--time" data-level="48" data-name="The Residence">
          <picture>
            <source media="(max-aspect-ratio: 3/4)" srcSet="assets/img/hero-residence-p.webp" />
            <img src="assets/img/hero-residence.webp" alt="Penthouse living room with gold ring chandeliers and a view of the Dubai skyline at dusk" decoding="async" fetchpriority="low" width="1672" height="941" />
          </picture>
          {" "}
          <span className="hot" style={{ "--x": "28%", "--y": "44%" }}>
            <i />
            Open-plan living
          </span>
          {" "}
          <span className="hot" style={{ "--x": "72%", "--y": "36%" }}>
            <i />
            Floor-to-ceiling light
          </span>
        </div>
        {" "}
        <div className="scene scene--camp" data-level="96" data-name="Maritime City">
          <img src="assets/img/partners/shahrukhz-campaign.webp" fetchpriority="low" alt="Shahrukhz Residences by Danube, Dubai Maritime City: the official campaign with the waterfront tower" decoding="async" width="1920" height="1080" />
        </div>
        {" "}
        <div className="scene" data-level="131" data-name="Sky Level">
          <picture>
            <source media="(max-aspect-ratio: 3/4)" srcSet="assets/img/hero-sky-p.webp" />
            <img src="assets/img/hero-sky.webp" alt="Sheikh Zayed Road towers and light trails at night" decoding="async" fetchpriority="low" width="1672" height="941" />
          </picture>
        </div>
        {" "}
        <div className="journey__shade" />
        {" "}
        <canvas className="dust" id="dust" aria-hidden="true" />
        {" "}
        <div className="jtext is-on" data-step="0">
          <p className="eyebrow">SAI Properties FZ-LLC · Dubai, UAE</p>
          {" "}
          <h1 id="hero-h" className="h-hero">
            <span className="line">
              <span>Your gateway</span>
            </span>
            {" "}
            <span className="line">
              <span>to luxury living</span>
            </span>
            {" "}
            <span className="line">
              <span>
                <em className="gold-text">in Dubai.</em>
              </span>
            </span>
          </h1>
          {" "}
          <p className="lead">Residential and commercial property across the UAE, with new launches and ready homes from {andList(devNames)}. {minPrice() ? `Apartments from ${aed(minPrice())}.` : ""}</p>
        </div>
        {" "}
        <div className="jtext" data-step="1">
          <p className="eyebrow">Level 24 · Villas & townhouses</p>
          <h2 className="h-scene">
            {"Trusted property experts "}
            <br />
            <em className="gold-text">since day one.</em>
          </h2>
        </div>
        {" "}
        <div className="jtext" data-step="2">
          <p className="eyebrow">Level 48 · Residences</p>
          <h2 className="h-scene">
            {"Homes made for "}
            <br />
            <em className="gold-text">everyday luxury.</em>
          </h2>
        </div>
        {" "}
        <div className="jtext jtext--camp" data-step="3">
          <div className="camp">
            <div className="camp__ttl">
              <p>Now selling in Dubai Maritime City</p>
              <h2>
                {"Shahrukhz Residences "}
                <em>by Danube</em>
              </h2>
            </div>
            {" "}
            <dl className="camp__facts">
              <div>
                <dt>From</dt>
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
            </dl>
          </div>
        </div>
        {" "}
        <div className="jtext" data-step="4">
          <p className="eyebrow">Sky Level · Sheikh Zayed Road</p>
          <h2 className="h-scene">
            {"Invest smart. "}
            <br />
            <em className="gold-text">Live better.</em>
          </h2>
        </div>
        {" "}
        <div className="rail" aria-hidden="true">
          <span className="rail__top">131</span>
          {" "}
          <div className="rail__line">
            <span id="railFill" />
            <i id="railDot" />
          </div>
          {" "}
          <span className="rail__bot">G</span>
        </div>
        {" "}
        <div className="level" aria-hidden="true">
          <small id="levelName">Street Level</small>
          <span>
            {"Level "}
            <b id="levelNum">00</b>
          </span>
        </div>
        {" "}
        <div className="scroll-cue" aria-hidden="true">
          <span />
          Scroll to ascend
        </div>
      </div>
    </section>
  );
}
