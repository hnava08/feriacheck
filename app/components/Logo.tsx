type LogoProps = {
  className?: string;
  showWordmark?: boolean;
};

/** Mark: ticket stub + check. Check uses page ground so it reads on any tint. */
export function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <span className={`fc-logo ${className}`.trim()} aria-label="FeriaCheck">
      <svg
        className="fc-logo__mark"
        viewBox="0 0 256 256"
        width="28"
        height="28"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M48 64h112c11.046 0 20 8.954 20 20v16.5c-9.941 0-18 8.059-18 18s8.059 18 18 18V188c0 11.046-8.954 20-20 20H48c-11.046 0-20-8.954-20-20V84c0-11.046 8.954-20 20-20z"
        />
        <path
          fill="currentColor"
          d="M180 100.5c9.941 0 18 8.059 18 18s-8.059 18-18 18V100.5z"
        />
        <path
          fill="var(--bg, #9c1220)"
          d="M90 138l22 22 44-52 12 10-56 66-34-34 12-12z"
        />
      </svg>
      {showWordmark ? (
        <span className="fc-logo__word">FeriaCheck</span>
      ) : null}
    </span>
  );
}
