interface BrandMarkProps {
  className?: string;
  accentColor?: string;
}

export function BrandMark({ className = 'w-7 h-7', accentColor = 'var(--bw-accent)' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Structural Silver Wing */}
      <path d="M27 8C30.5 11.5 32.5 18 32.5 28L27 42V8Z" fill="#A1A1AA" />
      <path d="M33.5 18C36 21 37 26.5 36.2 34L27 42L33.5 18Z" fill="#B4B4BC" />
      <path d="M37.5 29C38.5 31.8 38.2 35.5 36.5 39L27 42L37.5 29Z" fill="#C4C4CC" />
      {/* Right Kinetic Crimson Wing */}
      <path d="M27 42L60 12C57 21 51 29 41 35L27 42Z" fill={accentColor} />
      <path d="M27 42L55 27C51.5 34 45.5 39.5 37 43L27 42Z" fill={accentColor} />
      <path d="M27 42L48 39C44 44.5 38 47.5 31 48.5L27 42Z" fill={accentColor} />
    </svg>
  );
}
