export default function Logo({ dark = false }) {
  return (
    <span className={`logo ${dark ? "logo--dark" : ""}`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <defs>
            <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f4f5f7" />
              <stop offset="100%" stopColor="#b8bcc4" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#logoGradient)" />
          <path
            d="M15 33V16h4.6v6.6h8.8V16H33v17h-4.6v-6.6h-8.8V33H15Z"
            fill="#26282d"
          />
          <path d="M13 37.5h22" stroke="#26282d" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">Hashel Car Sales</span>
      </span>
    </span>
  );
}
