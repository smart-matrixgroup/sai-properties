export default function IconSprite2() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cde7fe" />
          <stop offset=".45" stopColor="#4ab0fb" />
          <stop offset="1" stopColor="#0071b0" />
        </linearGradient>
        {" "}
        <symbol id="mark" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="32" fill="#fff" />
          <image href="assets/img/logo-emblem.webp" x="0" y="0" width="64" height="64" />
        </symbol>
      </defs>
    </svg>
  );
}
