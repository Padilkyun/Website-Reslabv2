'use client';

import { useEffect, useState } from 'react';

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

export default function CountUp({ end, duration = 2000, suffix = '', className = '' }: CountUpProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const startCount = 0;
    const stepTime = Math.abs(Math.floor(duration / (end - startCount)));
    let timer: NodeJS.Timeout;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed > duration) {
        setCount(end);
      } else {
        const newCount = Math.floor((end - startCount) * (elapsed / duration)) + startCount;
        setCount(newCount > end ? end : newCount);
        timer = setTimeout(() => requestAnimationFrame(updateCount), stepTime);
      }
    };

    requestAnimationFrame(updateCount);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [end, duration]);

  return (
    <span className={className}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}
