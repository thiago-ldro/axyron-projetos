'use client';
import {t,type Locale} from '../lib/i18n';
import {useLocale} from './language';

import {useEffect, useRef, useState} from 'react';

const metrics: {label: string; value: number; suffix: string; unit?: string}[] = [
  {label: 'Clientes satisfeitos', value: 800, suffix: ''},
  {label: 'Alcance estimado', value: 15, suffix: ' mil', unit: 'acessos'},
  {label: 'Aumento de engajamento', value: 35, suffix: '%'},
  {label: 'Procura por agendamentos', value: 36.7, suffix: '%'},
];

function formatNumber(value:number,progress:number,locale:Locale){return new Intl.NumberFormat(locale,{minimumFractionDigits:value%1===0?0:1,maximumFractionDigits:value%1===0?0:1}).format(value*progress);}

export function ResultsBar() {
  const locale=useLocale();
  const bar = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = bar.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.2) return;
      observer.disconnect();
      if (reducedMotion.matches) return;

      const start = performance.now();
      setProgress(0);
      function advance(now: number) {
        const elapsed = Math.min(1, (now - start) / 1600);
        const done = elapsed === 1 || reducedMotion.matches;
        setProgress(done ? 1 : 1 - (1 - elapsed) ** 3);
        if (!done) frame = requestAnimationFrame(advance);
      }
      frame = requestAnimationFrame(advance);
    }, {threshold: 0.2});

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <section className="results-bar" id="resultados" aria-label={t(locale,"Indicadores de resultados")}>
    <dl className="shell results-grid" ref={bar}>
      {metrics.map(({label, value, suffix, unit}) => <div className="result" key={label}>
        <dt>{t(locale,label)}</dt>
        <dd>
          <span className="result-value" aria-hidden="true">
            +{formatNumber(value, progress, locale)}{t(locale,suffix)}{unit && <small>{t(locale,unit)}</small>}
          </span>
          <span className="result-accessible">+{formatNumber(value, 1, locale)}{t(locale,suffix)}{unit && ' ' + t(locale,unit)}</span>
        </dd>
      </div>)}
    </dl>
  </section>;
}
