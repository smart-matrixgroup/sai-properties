import { site } from '../data.js';

export default function ProjectDialog() {
  return (
    <dialog className="pdlg" id="pdlg" aria-labelledby="dlgT">
      <button className="pdlg__x" id="dlgX" aria-label="Close details">✕</button>
      {" "}
      <div className="pdlg__in">
        <div className="pdlg__img">
          <img id="dlgImg" src="assets/img/florence-park.webp" alt="Park at Azizi Florence" />
        </div>
        {" "}
        <div className="pdlg__body">
          <p className="kicker" id="dlgK" />
          {" "}
          <h3 id="dlgT">Project details</h3>
          {" "}
          <p className="muted" id="dlgL" />
          {" "}
          <div className="pdlg__grid" id="dlgG" />
          {" "}
          <p id="dlgH" className="muted" />
          {" "}
          <div className="btn-row">
            <a className="btn btn--gold" id="dlgWa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
              <svg>
                <use href="#i-wa" />
              </svg>
              {" Enquire on WhatsApp"}
            </a>
            <a className="btn btn--line" id="dlgSite" href="https://www.azizidevelopments.com/en" target="_blank" rel="noopener">Official site</a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
