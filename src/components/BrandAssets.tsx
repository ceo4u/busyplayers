import React, { useEffect, useState } from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

// Track first mount per page session so sheen runs once only, never on hover or route swaps
let hasPlayedLogoSheen = false;

export const BusyPlayersLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = 'h-[34px] sm:h-[38px] w-auto',
}) => {
  const [playSheen, setPlaySheen] = useState(false);

  useEffect(() => {
    if (!hasPlayedLogoSheen) {
      hasPlayedLogoSheen = true;
      setPlaySheen(true);
    }
  }, []);

  // 'light' variant uses bright metallic logo on black backgrounds; 'dark' uses slate/blue logo on white backgrounds
  const src =
    variant === 'light'
      ? '/images/busyplayers-logo-dark.png'
      : '/images/busyplayers-logo-light.png';

  return (
    <span className={playSheen ? 'logo-sheen-active' : 'inline-flex'}>
      <img
        src={src}
        alt="Busy Players"
        className={`select-none object-contain ${className}`}
      />
    </span>
  );
};

export interface CrestStyle {
  bg: string;
  accent: string;
  text: string;
  monogram: string;
  shape?: 'shield' | 'circle' | 'rounded';
}

export const TeamCrest: React.FC<{
  crest: CrestStyle;
  size?: number;
  className?: string;
}> = ({ crest, size = 48, className = '' }) => {
  const isCircle = crest.shape === 'circle';
  const isShield = crest.shape === 'shield';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {isCircle ? (
        <>
          <circle cx="40" cy="40" r="37" fill={crest.bg} stroke={crest.accent} strokeWidth="3.5" />
          <circle cx="40" cy="40" r="29" fill="none" stroke={crest.text} strokeOpacity="0.25" strokeWidth="1.5" />
        </>
      ) : isShield ? (
        <>
          <path
            d="M12 14C12 10.6863 14.6863 8 18 8H62C65.3137 8 68 10.6863 68 14V38C68 55.5 53.5 67.5 40 73C26.5 67.5 12 55.5 12 38V14Z"
            fill={crest.bg}
            stroke={crest.accent}
            strokeWidth="3.5"
          />
          <path
            d="M18 15H62V37C62 50.5 50.5 60.5 40 65.5C29.5 60.5 18 50.5 18 37V15Z"
            fill="none"
            stroke={crest.text}
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
        </>
      ) : (
        <>
          <rect x="6" y="6" width="68" height="68" rx="14" fill={crest.bg} stroke={crest.accent} strokeWidth="3" />
          <path d="M6 26H74" stroke={crest.accent} strokeOpacity="0.3" strokeWidth="1.5" />
        </>
      )}
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill={crest.text}
        fontSize={crest.monogram.length > 3 ? '17' : '22'}
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.03em"
      >
        {crest.monogram}
      </text>
    </svg>
  );
};
