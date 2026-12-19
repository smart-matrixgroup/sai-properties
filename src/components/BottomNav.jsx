export default function BottomNav() {
  return (
    <nav className="bnav" aria-label="Quick">
      <a href="#home">
        <svg>
          <use href="#p-home" />
        </svg>
        Home
      </a>
      {" "}
      <a href="#services">
        <svg>
          <use href="#p-services" />
        </svg>
        Services
      </a>
      {" "}
      <a href="#projects">
        <svg>
          <use href="#p-projects" />
        </svg>
        Projects
      </a>
      {" "}
      <a href="#updates">
        <svg>
          <use href="#p-updates" />
        </svg>
        Updates
      </a>
      {" "}
      <a href="#contact">
        <svg>
          <use href="#p-call" />
        </svg>
        Contact
      </a>
    </nav>
  );
}
