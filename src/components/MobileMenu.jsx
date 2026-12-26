import { site } from '../data.js';

export default function MobileMenu() {
  return (
    <div className="menu" id="menu" aria-hidden="true">
      <nav aria-label="Mobile">
        <a href="#home">
          <i>01</i>
          Home
        </a>
        <a href="#about">
          <i>02</i>
          About
        </a>
        <a href="#awards">
          <i>03</i>
          Awards
        </a>
        <a href="#services">
          <i>04</i>
          Services
        </a>
        <a href="#projects">
          <i>05</i>
          Projects
        </a>
        <a href="#updates">
          <i>06</i>
          Updates
        </a>
        <a href="#contact">
          <i>07</i>
          Contact
        </a>
      </nav>
      {" "}
      <div className="menu__foot">
        <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </div>
  );
}
