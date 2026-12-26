import React, { useEffect, useRef, useState } from 'react';

const BULB_COLORS = ['#ff6584', '#ffc85c', '#7de8ac', '#63d5f4', '#96a2ff', '#db8cfa', '#ff9a68', '#fff0ba'];
const BULB_TOPS = [2, 12.5, 16, 12.5];

const makeBulbs = width => {
  const count = Math.max(8, Math.ceil(((width || 0) + 22) / 22));
  return Array.from({ length: count }, (_, i) => {
    const colorIndex = (i * 5 + Math.floor(i / 7)) % BULB_COLORS.length;
    return {
      i,
      left: i * 22 - 4,
      top: BULB_TOPS[i % 4],
      color: BULB_COLORS[colorIndex],
      nextColor: BULB_COLORS[(colorIndex + 3 + i % 3) % BULB_COLORS.length],
      duration: `${5.7 + ((i * 17) % 37) / 10}s`,
      delay: `${-((i * 31) % 89) / 10}s`,
      shimmer: `${2.8 + ((i * 13) % 23) / 10}s`,
    };
  });
};

export const NyGarland = () => {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const bulbs = makeBulbs(width);

  return (
    <div className="ny-garland" ref={ref} aria-hidden="true">
      {bulbs.map(b => (
        <span
          key={b.i}
          className="ny-garland__bulb"
          style={{
            left: `${b.left}px`,
            top: `${b.top}px`,
            '--bulb-color': b.color,
            '--bulb-next': b.nextColor,
            '--bulb-duration': b.duration,
            '--bulb-delay': b.delay,
            '--bulb-shimmer': b.shimmer,
          }}
        >
          <span className="ny-garland__glass" />
        </span>
      ))}
    </div>
  );
};
