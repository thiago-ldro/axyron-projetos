'use client';

import {useEffect, useRef, useState} from 'react';

const metrics: {label: string; value: number; suffix: string; unit?: string}[] = [
  {label: 'Clientes (exemplo ilustrativo)', value: 800, suffix: ''},
  {label: 'Alcance estimado', value: 15, suffix: ' mil', unit: 'acessos'},
  {label: 'Aumento de engajamento', value: 35, suffix: '%'},
  {label: 'Procura por agendamentos', value: 36.7, suffix: '%'},
];

const integer = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 0});
const decimal = new Intl.NumberFormat('pt-BR', {minimumFractionDigits: 1, maximumFractionDigits: 1});

function formatNumber(value: number, progress: number) {
  return (value % 1 === 0 ? integer : decimal).format(value * progress);
}

export function ResultsBar() {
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

  return <section className="results-bar" id="resultados" aria-label="Indicadores ilustrativos"><p className="shell results-note">Indicadores ilustrativos — valores não verificados como resultados reais da AXYRON.</p>
    <dl className="shell results-grid" ref={bar}>
      {metrics.map(({label, value, suffix, unit}) => <div className="result" key={label}>
        <dt>{label}</dt>
        <dd>
          <span className="result-value" aria-hidden="true">
            +{formatNumber(value, progress)}{suffix}{unit && <small>{unit}</small>}
          </span>
          <span className="result-accessible">+{formatNumber(value, 1)}{suffix}{unit && ' ' + unit}</span>
        </dd>
      </div>)}
    </dl>
  </section>;
}
