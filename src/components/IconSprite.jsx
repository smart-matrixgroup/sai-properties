export default function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rbA" x1="0" x2="1">
          <stop offset="0" stopColor="#0a3fb0" stopOpacity="0" />
          <stop offset=".55" stopColor="#1f78ff" stopOpacity=".6" />
          <stop offset="1" stopColor="#6fd0ff" stopOpacity=".35" />
        </linearGradient>
        {" "}
        <linearGradient id="rbB" x1="0" x2="1">
          <stop offset="0" stopColor="#2f8bff" stopOpacity="0" />
          <stop offset=".5" stopColor="#3fb4ff" stopOpacity=".32" />
          <stop offset="1" stopColor="#2f8bff" stopOpacity="0" />
        </linearGradient>
        {" "}
        <linearGradient id="rbL" x1="0" x2="1">
          <stop offset="0" stopColor="#7fd0ff" stopOpacity="0" />
          <stop offset=".5" stopColor="#9fdcff" />
          <stop offset="1" stopColor="#7fd0ff" stopOpacity=".3" />
        </linearGradient>
        {" "}
        <linearGradient id="rbG" x1="0" x2="1">
          <stop offset="0" stopColor="#56b3f9" stopOpacity="0" />
          <stop offset=".45" stopColor="#c8e5fe" />
          <stop offset="1" stopColor="#56b3f9" stopOpacity=".25" />
        </linearGradient>
        {" "}
        <filter id="rbGlow" x="-5%" y="-60%" width="110%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
    </svg>
  );
}
