/* Small country flags, drawn by hand as inline SVG (flags are public designs;
   emoji flags show as letters on Windows, so we draw our own). */
const CODE: Record<string, string> = {
  UK: 'gb', 'United Kingdom': 'gb', US: 'us', 'United States': 'us', USA: 'us',
  India: 'in', Germany: 'de', Netherlands: 'nl', 'South Africa': 'za', Canada: 'ca', Australia: 'au',
};

function Svg({ code }: { code: string }) {
  switch (code) {
    case 'de':
      return <svg viewBox="0 0 30 20"><rect width="30" height="7" fill="#000" /><rect y="6.67" width="30" height="6.67" fill="#DD0000" /><rect y="13.33" width="30" height="6.67" fill="#FFCE00" /></svg>;
    case 'nl':
      return <svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff" /><rect width="30" height="6.67" fill="#AE1C28" /><rect y="13.33" width="30" height="6.67" fill="#21468B" /></svg>;
    case 'in':
      return <svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff" /><rect width="30" height="6.67" fill="#FF9933" /><rect y="13.33" width="30" height="6.67" fill="#138808" /><circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth=".8" /><circle cx="15" cy="10" r=".6" fill="#000080" /></svg>;
    case 'us':
      return (
        <svg viewBox="0 0 30 20">
          <rect width="30" height="20" fill="#fff" />
          {[0, 2, 4, 6, 8, 10, 12].map(i => <rect key={i} y={i * 1.54} width="30" height="1.54" fill="#B22234" />)}
          <rect width="12" height="10.77" fill="#3C3B6E" />
          {[[2, 2], [5, 2], [8, 2], [3.5, 4.5], [6.5, 4.5], [2, 7], [5, 7], [8, 7], [3.5, 9], [6.5, 9]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x + 1} cy={y - .3} r=".55" fill="#fff" />)}
        </svg>
      );
    case 'gb':
      return (
        <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice">
          <clipPath id="flag-gb-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#flag-gb-t)" stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      );
    case 'ca':
      return (
        <svg viewBox="0 0 40 20">
          <rect width="40" height="20" fill="#fff" />
          <rect width="10" height="20" fill="#D52B1E" /><rect x="30" width="10" height="20" fill="#D52B1E" />
          <path d="M20 3.2l1.2 2.4 1.6-.6-.5 3.3 2-2.1.5 1.2 2.1-.4-.7 2.3 1 .5-3.4 2.8.4 1.3-3.3-.4.1 3.4h-1l.1-3.4-3.3.4.4-1.3-3.4-2.8 1-.5-.7-2.3 2.1.4.5-1.2 2 2.1-.5-3.3 1.6.6z" fill="#D52B1E" />
        </svg>
      );
    case 'au':
      return (
        <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice">
          <clipPath id="flag-au-c"><rect width="30" height="15" /></clipPath>
          <rect width="60" height="30" fill="#012169" />
          <g clipPath="url(#flag-au-c)">
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#fff" strokeWidth="3" />
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#C8102E" strokeWidth="1.5" />
            <path d="M15,0 v15 M0,7.5 h30" stroke="#fff" strokeWidth="5" />
            <path d="M15,0 v15 M0,7.5 h30" stroke="#C8102E" strokeWidth="3" />
          </g>
          {[[15, 23, 2.6], [45, 24, 1.6], [39, 13, 1.6], [45, 5, 1.6], [51, 11, 1.6], [48, 16, 1]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" />)}
        </svg>
      );
    case 'za':
      return (
        <svg viewBox="0 0 90 60">
          <rect width="90" height="30" fill="#E03C31" /><rect y="30" width="90" height="30" fill="#001489" />
          <path d="M0,0 L45,30 L0,60 M45,30 H90" stroke="#fff" strokeWidth="20" fill="none" />
          <path d="M0,0 L45,30 L0,60 M45,30 H90" stroke="#007749" strokeWidth="12" fill="none" />
          <path d="M0,10 L30,30 L0,50 Z" fill="#FFB81C" />
          <path d="M0,15 L22.5,30 L0,45 Z" fill="#000" />
        </svg>
      );
    default:
      return null;
  }
}

/* Flag + country name. Unknown countries fall back to the name alone. */
export function Country({ name, className = '' }: { name: string; className?: string }) {
  const code = CODE[name];
  return (
    <span className={`c-country ${className}`.trim()}>
      {code && <span className="c-flag" aria-hidden="true"><Svg code={code} /></span>}
      {name}
    </span>
  );
}
