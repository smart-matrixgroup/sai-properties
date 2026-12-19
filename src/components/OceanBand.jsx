export default function OceanBand() {
  return (
    <div className="oband" id="oband" aria-hidden="true">
      <div className="oband__blobs">
        <i />
        <i />
        <i />
        <i />
      </div>
      {" "}
      <div className="oband__card">
        <div className="oband__lock">
          <svg className="oband__mark" viewBox="0 0 64 64">
            <use href="#mark" />
          </svg>
          {" "}
          <svg className="owater" viewBox="0 54 1200 108" preserveAspectRatio="xMidYMid meet">
            <defs>
              <clipPath id="obClip">
                <text x="600" y="150" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600" fontSize="112" letterSpacing="24" textLength="1140" lengthAdjust="spacing">SAI PROPERTIES</text>
              </clipPath>
              {" "}
              <linearGradient id="obDeep" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1d4f9e" />
                <stop offset=".45" stopColor="#0f2a5c" />
                <stop offset="1" stopColor="#060d1f" />
              </linearGradient>
              {" "}
              <linearGradient id="obGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d5ebfe" />
                <stop offset=".5" stopColor="#7bc4ff" />
                <stop offset="1" stopColor="#0e8dd8" />
              </linearGradient>
              {" "}
              <linearGradient id="obLight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5a8fd6" />
                <stop offset="1" stopColor="#1d4f9e" />
              </linearGradient>
            </defs>
            {" "}
            <text className="ob__ghost" x="600" y="150" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600" fontSize="112" letterSpacing="24" textLength="1140" lengthAdjust="spacing">SAI PROPERTIES</text>
            {" "}
            <g clipPath="url(#obClip)">
              <g className="ob__level">
                <path className="ob__w ob__w--back" fill="url(#obLight)" d="M0 86 Q75 71 150 86 T300 86 Q375 71 450 86 T600 86 Q675 71 750 86 T900 86 Q975 71 1050 86 T1200 86 Q1275 71 1350 86 T1500 86 Q1575 71 1650 86 T1800 86 Q1875 71 1950 86 T2100 86 Q2175 71 2250 86 T2400 86 V260 H0Z" />
                {" "}
                <path className="ob__w ob__w--front" fill="url(#obDeep)" d="M0 96 Q75 84 150 96 T300 96 Q375 84 450 96 T600 96 Q675 84 750 96 T900 96 Q975 84 1050 96 T1200 96 Q1275 84 1350 96 T1500 96 Q1575 84 1650 96 T1800 96 Q1875 84 1950 96 T2100 96 Q2175 84 2250 96 T2400 96 V260 H0Z" />
                {" "}
                <circle className="ob__b" cx="140" cy="175" r="6" style={{ animationDelay: "-0s" }} />
                <circle className="ob__b" cx="300" cy="175" r="4" style={{ animationDelay: "-1.4s" }} />
                <circle className="ob__b" cx="470" cy="175" r="5" style={{ animationDelay: "-0.6s" }} />
                <circle className="ob__b" cx="650" cy="175" r="3" style={{ animationDelay: "-2.2s" }} />
                <circle className="ob__b" cx="820" cy="175" r="6" style={{ animationDelay: "-1s" }} />
                <circle className="ob__b" cx="990" cy="175" r="4" style={{ animationDelay: "-2.8s" }} />
                <circle className="ob__b" cx="1100" cy="175" r="5" style={{ animationDelay: "-1.8s" }} />
              </g>
            </g>
          </svg>
          {" "}
          <span className="oband__fz">FZ-LLC</span>
        </div>
      </div>
    </div>
  );
}
