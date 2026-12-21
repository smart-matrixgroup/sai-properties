import { projects, projectSummary, devNames, andList, minPrice, aed } from '../data.js';

export default function Projects() {
  return (
    <section className="proj sec" id="projects" aria-labelledby="projects-h">
      <svg className="cv cv--sky" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V58H120V40H200V58H330V22H390V10H420V22H470V58H610V34H700V58H820V4H850V-6H866V4H896V58H1020V30H1110V46H1230V18H1300V58H1440V90Z" />
      </svg>
      {" "}
      <div className="pbg" id="pBg" aria-hidden="true">
        <img alt="Project background" />
        <img alt="Project background" />
      </div>
      {" "}
      <div className="wrap proj__head proj__head--c">
        <h2 id="projects-h" className="h-big split-words">
          {"Find the home that "}
          <em>fits your life.</em>
        </h2>
        {" "}
        <p className="proj__lead reveal">{`${projects.length} projects by ${andList(devNames)}. ${minPrice() ? `Start from ${aed(minPrice())}` : "Ask us for prices"}${projects.some(p => /palm jumeirah/i.test(p.location)) ? ", or wake up beside the sea on Palm Jumeirah" : ""}.`}</p>
        {" "}
        <div className="chips" role="group" aria-label="Highlight projects">
          <button className="chip is-on" data-f="All">All</button>
          {devNames.map(d => <button key={d} className="chip" data-f={d}>{d}</button>)}
          <button className="chip" data-f="Ready">Ready</button>
        </div>
      </div>
      {" "}
      <div className="ring" id="cflow" tabIndex="0" role="group" aria-roledescription="carousel" aria-label="Featured projects, use the arrow keys to browse">
        {projects.map(p => <article key={p.name}><p>{p.name}</p><p>{projectSummary(p)}</p></article>)}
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
