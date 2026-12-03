import { useEffect, useRef, useState } from 'react';
import { Text } from '../Text';
import './Chart.css';

interface ChartProps {
  title: string;
  height?: number;
}

export interface BarChartProps extends ChartProps {
  data: { label: string; value: number }[];
  valueFormat?: (value: number) => string;
}

export interface LineChartProps extends ChartProps {
  series: { name: string; points: { x: string; y: number }[]; style?: 'solid' | 'dashed' }[];
}

function usePlotWidth() {
  const ref = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(480);
  useEffect(() => {
    const plot = ref.current;
    if (!plot) return;
    const measure = () => {
      const measured = plot.getBoundingClientRect().width;
      if (measured > 0) setWidth(measured);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(plot);
    return () => observer.disconnect();
  }, []);
  return { ref, width };
}

function valueScale(values: number[], top: number, bottom: number) {
  const min = values.reduce((result, value) => Math.min(result, value), 0);
  const max = values.reduce((result, value) => Math.max(result, value), 0);
  return (value: number) => bottom - ((value - min) / (max - min || 1)) * (bottom - top);
}

const defaultFormat = (value: number) => String(value);

export function BarChart({ data, title, valueFormat = defaultFormat, height = 160 }: BarChartProps) {
  const { ref, width } = usePlotWidth();
  const values = data.filter(item => Number.isFinite(item.value));
  const step = width / Math.max(1, values.length);
  const barWidth = step * 0.8;
  const bottom = Math.max(20, height - 20);
  const y = valueScale(values.map(item => item.value), 18, bottom);
  const zero = y(0);

  return (
    <figure className="mono-chart">
      <Text as="figcaption" style="body-2">{title}</Text>
      <svg ref={ref} className="mono-chart__plot" role="img" aria-label={title} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        {values.map(({ label, value }, index) => {
          const center = step * (index + 0.5);
          const edge = y(value);
          const barTop = Math.min(edge, zero);
          return (
            <g key={index}>
              <rect className="mono-chart__bar" x={center - barWidth / 2} y={barTop} width={barWidth} height={Math.abs(edge - zero)} />
              <text x={center} y={barTop - 5} textAnchor="middle">{valueFormat(value)}</text>
              <text x={center} y={height - 4} textAnchor="middle">{label}</text>
            </g>
          );
        })}
      </svg>
      <table className="mono-chart__table">
        <caption>{title}</caption>
        <thead><tr><th scope="col">Category</th><th scope="col">Value</th></tr></thead>
        <tbody>
          {values.map(({ label, value }, index) => <tr key={index}><th scope="row">{label}</th><td>{valueFormat(value)}</td></tr>)}
        </tbody>
      </table>
    </figure>
  );
}

export function LineChart({ series, title, height = 160 }: LineChartProps) {
  const { ref, width } = usePlotWidth();
  const lines = series.slice(0, 3).map((line, index) => ({
    ...line,
    points: line.points.filter(point => Number.isFinite(point.y)),
    dash: index === 2 ? '1 4' : (line.style ?? (index === 1 ? 'dashed' : 'solid')) === 'dashed' ? '6 4' : undefined,
  }));
  const categories = [...new Set(lines.flatMap(line => line.points.map(point => point.x)))];
  const positions = new Map(categories.map((category, index) => [category, categories.length === 1 ? width / 2 : 1 + index / (categories.length - 1) * (width - 2)]));
  const y = valueScale(lines.flatMap(line => line.points.map(point => point.y)), 2, Math.max(2, height - 2));

  return (
    <figure className="mono-chart">
      <Text as="figcaption" style="body-2">{title}</Text>
      <svg ref={ref} className="mono-chart__plot" role="img" aria-label={title} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <line className="mono-chart__baseline" x1={0} x2={width} y1={y(0)} y2={y(0)} />
        {lines.map(({ points, dash }, index) => points.length === 1
          ? <circle key={index} cx={positions.get(points[0].x)} cy={y(points[0].y)} r={2} fill="currentColor" />
          : <polyline key={index} className="mono-chart__line" strokeDasharray={dash}
              points={points.map(point => `${positions.get(point.x)},${y(point.y)}`).join(' ')} />)}
      </svg>
      <ul className="mono-chart__legend" aria-hidden="true">
        {lines.map(({ name, dash }, index) => (
          <li key={index}>
            <svg width="24" height="8" aria-hidden="true">
              <line className="mono-chart__line" x1="1" x2="23" y1="4" y2="4" strokeDasharray={dash} />
            </svg>
            {name}
          </li>
        ))}
      </ul>
      <table className="mono-chart__table">
        <caption>{title}</caption>
        <thead><tr><th scope="col">Category</th>{lines.map(({ name }, index) => <th scope="col" key={index}>{name}</th>)}</tr></thead>
        <tbody>
          {categories.map(category => <tr key={category}><th scope="row">{category}</th>
            {lines.map(({ points }, index) => <td key={index}>{points.find(point => point.x === category)?.y ?? ''}</td>)}
          </tr>)}
        </tbody>
      </table>
    </figure>
  );
}
