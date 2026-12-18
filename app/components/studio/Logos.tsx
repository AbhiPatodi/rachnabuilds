import type { CSSProperties } from 'react';
import { pickTech, type Tech } from '@/content/work/tech';

/* Official marks (Simple Icons, CC0; card brands from /logos/pay) of the tools
   found on a live store. Shown as "runs on" facts, never as endorsements. */
function Mark({ t }: { t: Tech }) {
  if (t.pay) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/logos/pay/${t.logo}.svg`} alt="" width={30} height={19} className="c-logo-pay" />;
  }
  if (t.png) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/logos/${t.logo}.png`} alt="" width={18} height={18} />;
  }
  return <i aria-hidden="true" style={{ ['--m' as string]: `url(/logos/${t.logo}.svg)`, ['--c' as string]: t.color ?? 'var(--ink)' } as CSSProperties} />;
}

export function StudioLogos({ ids, label }: { ids: string[]; label?: string }) {
  const items = pickTech(ids);
  if (!items.length) return null;
  return (
    <div className="c-logos">
      {label && <p className="c-logos-label">{label}</p>}
      <ul>
        {items.map(([id, t]) => (
          <li key={id} className={t.pay ? 'is-pay' : ''}>
            <Mark t={t} />
            <span>{t.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
