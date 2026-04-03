'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './StatsCard.module.css';

interface StatsCardProps {
  icon: string;
  label: string;
  value: string | number;
  subtitle?: string;
  trend?: { value: number; label: string };
  color?: 'primary' | 'accent' | 'success' | 'warning' | 'danger';
  animateValue?: boolean;
}

export default function StatsCard({
  icon,
  label,
  value,
  subtitle,
  trend,
  color = 'primary',
  animateValue = true,
}: StatsCardProps) {
  const [displayed, setDisplayed] = useState(animateValue ? '0' : String(value));
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animateValue || typeof value !== 'number') {
      setDisplayed(String(value));
      return;
    }

    let start = 0;
    const end = value;
    const duration = 1200;
    const startTime = performance.now();

    function animate(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * eased);
      setDisplayed(current.toLocaleString('id-ID'));
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [value, animateValue]);

  return (
    <div className={`${styles.card} ${styles[color]}`} ref={cardRef}>
      <div className={styles.iconWrap}>
        <span className={styles.icon}>{icon}</span>
      </div>
      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        <div className={styles.valueRow}>
          <span className={styles.value}>{typeof value === 'number' ? displayed : value}</span>
          {trend && (
            <span className={`${styles.trend} ${trend.value >= 0 ? styles.trendUp : styles.trendDown}`}>
              {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
          )}
        </div>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
      <div className={styles.glowOrb} />
    </div>
  );
}
