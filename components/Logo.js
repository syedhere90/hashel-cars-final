export default function Logo({ dark = false }) {
  return (
    <span className={`logo ${dark ? "logo--dark" : ""}`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <defs>
            <linearGradient id="hcBadgeBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#262a33" />
              <stop offset="100%" stopColor="#121418" />
            </linearGradient>
            <linearGradient id="hcCrimson" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="11"
            fill="url(#hcBadgeBg)"
            stroke="#3f4552"
            strokeWidth="1.5"
          />
          {/* Minimalist geometric H */}
          <path
            d="M12.5 14.5h3.2v6.6h6.6v-6.6h3.2v16.5h-3.2v-6.9h-6.6v6.9h-3.2V14.5Z"
            fill="#f8fafc"
          />
          {/* Sleek geometric C */}
          <path
            d="M36.5 18.8a6.2 6.2 0 1 0 0 7.9l2.4 2.1a9.2 9.2 0 1 1 0-12.1l-2.4 2.1Z"
            fill="#f8fafc"
          />
          {/* Crimson showroom accent line */}
          <path
            d="M12.5 36.2h23"
            stroke="url(#hcCrimson)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">Hashel Car Sales</span>
      </span>
    </span>
  );
}
