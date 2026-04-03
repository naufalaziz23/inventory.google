'use client';

// Lightweight, custom SVG line chart
interface LineChartProps {
  data: number[];
  labels: string[];
  height?: number;
  color?: string;
}

export function LineChart({ data, labels, height = 200, color = 'var(--primary)' }: LineChartProps) {
  if (!data || data.length === 0) return <div style={{ height }} className="flex items-center justify-center text-muted">No data</div>;

  const width = 100; // Percentage based
  const padding = { top: 20, right: 10, bottom: 30, left: 10 };
  
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1; // Avoid div by 0

  // Points mapped to 0-100% width and 0-height coordinates
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100 || 50; // handle single point case
    const y = height - padding.bottom - ((val - min) / range) * (height - padding.top - padding.bottom);
    return `${x},${y}`;
  }).join(' ');

  // Area path logic
  const areaPath = `M0,${height - padding.bottom} L${points.replace(/,/g, ' ')} L100,${height - padding.bottom} Z`;

  return (
    <div style={{ height, width: '100%', position: 'relative' }}>
      <svg width="100%" height={height} style={{ overflow: 'visible' }} preserveAspectRatio="none" viewBox={`0 0 100 ${height}`}>
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        
        {/* Grid lines (simplified) */}
        <line x1="0" y1={height - padding.bottom} x2="100" y2={height - padding.bottom} stroke="var(--border)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        
        {/* Area */}
        <path d={areaPath} fill={`url(#gradient-${color})`} />
        
        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          style={{ filter: `drop-shadow(0px 4px 6px ${color}40)` }}
        />
        
        {/* Data points */}
        {data.map((val, i) => {
          const x = (i / (data.length - 1)) * 100 || 50;
          const y = height - padding.bottom - ((val - min) / range) * (height - padding.top - padding.bottom);
          return (
            <circle
              key={i}
              cx={`${x}%`}
              cy={y}
              r="4"
              fill="var(--bg-secondary)"
              stroke={color}
              strokeWidth="2"
            />
          );
        })}
      </svg>
      {/* Labels */}
      <div className="flex justify-between mt-sm text-muted" style={{ fontSize: '0.7rem' }}>
        {labels.map((label, i) => (
          <span key={i}>{label}</span>
        ))}
      </div>
    </div>
  );
}

// Custom simple Bar Chart
interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  formatValue?: (val: number) => string;
}

export function BarChart({ data, height = 250, color = 'var(--accent)', formatValue }: BarChartProps) {
  if (!data || data.length === 0) return <div style={{ height }} className="flex items-center justify-center text-muted">No data</div>;

  const max = Math.max(...data.map(d => d.value));
  
  return (
    <div style={{ height, display: 'flex', flexDirection: 'column', paddingBottom: '10px' }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '10px', width: '100%' }}>
        {data.map((item, i) => {
          const percentage = max > 0 ? (item.value / max) * 100 : 0;
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }} className="tooltip-wrapper group">
              <div 
                style={{ 
                  height: `${Math.max(percentage, 2)}%`, 
                  width: '100%', 
                  background: color, 
                  borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
                  opacity: 0.8,
                  transition: 'height var(--transition-bounce), opacity var(--transition-fast)'
                }}
                className="group-hover:opacity-100 relative"
              >
                {/* Tooltip */}
                <div 
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
                  style={{ background: 'var(--surface-active)', border: '1px solid var(--border)' }}
                >
                  {formatValue ? formatValue(item.value) : item.value}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '10px', width: '100%', marginTop: '8px' }}>
        {data.map((item, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-tertiary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.label}>
             {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
