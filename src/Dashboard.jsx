import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';

// ═══════════════════════════════════════════════
// Dashboard Data (from dashboard_data.json)
// ═══════════════════════════════════════════════
const DASHBOARD_DATA = {
  byYear: { "2019": 6881.01, "2020": 6454.00, "2021": 6486.42, "2022": 12681.80 },
  bySourceYear: {
    Fleet: { "2019": 5036.87, "2020": 4489.49, "2021": 4898.36, "2022": 4631.48 },
    PSE: { "2019": 0, "2020": 0, "2021": 0, "2022": 6348.65 },
    SCL: { "2019": 0, "2020": 0, "2021": 0, "2022": 250.64 },
    Landfill: { "2019": 1844.14, "2020": 1964.51, "2021": 1588.06, "2022": 1451.02 }
  },
  byCommodityYear: {
    "2019": { B20: 3400.56, UNL: 787.93, R9B: 444.62, DSL: 371.69 },
    "2020": { B20: 2378.08, R9B: 1116.91, UNL: 739.04, R8B: 142.24 },
    "2021": { B20: 3925.31, UNL: 937.48, PRO: 16.97, DSL: 16.55 },
    "2022": { B20: 3745.40, UNL: 860.63, DSL: 17.70, PRO: 7.28 }
  },
  totals: { Fleet: 19056.20, PSE: 6348.65, SCL: 250.64, Landfill: 6847.73, Total: 32503.23 }
};

const ACTIVITY_MAPPING = {
  'Fossil Fuel': ['Fleet'],
  'Gas': ['Fleet'],
  'Electricity': ['PSE', 'SCL'],
  'Landfill': ['Landfill'],
  'Fleet': ['Fleet']
};

// ═══════════════════════════════════════════════
// Icons
// ═══════════════════════════════════════════════
const Icon = ({ d, className, viewBox = "0 0 24 24" }) => (
  <svg className={className} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {typeof d === 'string' ? <path d={d}/> : d}
  </svg>
);

const SearchIcon = ({ className }) => <Icon className={className} d={<><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></>}/>;
const FilterIcon = ({ className }) => <Icon className={className} d={<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" strokeLinejoin="round"/>}/>;
const XIcon = ({ className }) => <Icon className={className} d={<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>}/>;
const ChevronLeftIcon = ({ className }) => <Icon className={className} d="M15 18l-6-6 6-6"/>;
const ChevronRightIcon = ({ className }) => <Icon className={className} d="M9 18l6-6-6-6"/>;
const PlusIcon = ({ className }) => <Icon className={className} d={<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>}/>;
const TrashIcon = ({ className }) => <Icon className={className} d={<><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>}/>;
const BarChartIcon = ({ className }) => <Icon className={className} d={<><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></>}/>;
const LineChartIcon = ({ className }) => <Icon className={className} d="M22 12 18 12 15 21 9 3 6 12 2 12"/>;
const PieChartIcon = ({ className }) => <Icon className={className} d={<><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></>}/>;
const StackedBarIcon = ({ className }) => <Icon className={className} d={<><rect x="4" y="14" width="4" height="6" rx="0.5"/><rect x="4" y="8" width="4" height="5" rx="0.5"/><rect x="10" y="10" width="4" height="10" rx="0.5"/><rect x="10" y="4" width="4" height="5" rx="0.5"/><rect x="16" y="12" width="4" height="8" rx="0.5"/><rect x="16" y="6" width="4" height="5" rx="0.5"/></>}/>;
const AreaChartIcon = ({ className }) => <Icon className={className} d={<><path d="M3 20 7 14 11 16 16 8 21 12 21 20Z" fill="currentColor" opacity="0.2"/><polyline points="3 20 7 14 11 16 16 8 21 12"/></>}/>;
const GridIcon = ({ className }) => <Icon className={className} d={<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>}/>;
const TrendUpIcon = ({ className }) => <Icon className={className} d={<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>}/>;

// ═══════════════════════════════════════════════
// Color Palettes
// ═══════════════════════════════════════════════
const COLOR_PALETTES = {
  teal: ['#2A9D8F', '#40B4A6', '#6ECCC1', '#A8E0DA', '#D4F0ED'],
  gold: ['#E6A817', '#F0B429', '#F5C94D', '#F9DD7A', '#FDF2A8'],
  purple: ['#7B2D8E', '#9B59B6', '#AF7AC5', '#C39BD3', '#D7BDE2'],
  rose: ['#C2185B', '#E91E63', '#F06292', '#F48FB1', '#F8BBD0'],
};

// ═══════════════════════════════════════════════
// SVG Chart Renderers
// ═══════════════════════════════════════════════
function PieChartSVG({ labels, values, colors, size = 180, donut = false, onHover }) {
  if (!labels?.length) return <p className="text-[#7E7E7E] text-sm">No data</p>;
  const total = values.reduce((s, v) => s + v, 0);
  let angle = -90;
  const r = size / 2 - 10;
  const ir = donut ? r * 0.55 : 0;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full" style={{ maxHeight: size }}>
      <g transform={`translate(${size/2}, ${size/2})`}>
        {values.map((value, idx) => {
          const pct = total > 0 ? value / total : 0;
          const sweep = pct * 360;
          const r1 = (angle * Math.PI) / 180;
          const r2 = ((angle + sweep) * Math.PI) / 180;
          const x1o = r * Math.cos(r1), y1o = r * Math.sin(r1);
          const x2o = r * Math.cos(r2), y2o = r * Math.sin(r2);
          const x1i = ir * Math.cos(r1), y1i = ir * Math.sin(r1);
          const x2i = ir * Math.cos(r2), y2i = ir * Math.sin(r2);
          const large = sweep > 180 ? 1 : 0;
          const path = donut
            ? `M ${x1o} ${y1o} A ${r} ${r} 0 ${large} 1 ${x2o} ${y2o} L ${x2i} ${y2i} A ${ir} ${ir} 0 ${large} 0 ${x1i} ${y1i} Z`
            : `M 0 0 L ${x1o} ${y1o} A ${r} ${r} 0 ${large} 1 ${x2o} ${y2o} Z`;
          angle += sweep;
          return (
            <path key={idx} d={path} fill={colors[idx % colors.length]} stroke="white" strokeWidth="2"
              className="cursor-pointer transition-opacity hover:opacity-80"
              onMouseEnter={() => onHover?.({ label: labels[idx], value, pct: pct * 100 })}
              onMouseLeave={() => onHover?.(null)}/>
          );
        })}
        {donut && <text textAnchor="middle" dy="6" className="text-[14px] font-bold fill-[#365D60]">{total.toFixed(0)}</text>}
      </g>
    </svg>
  );
}

function BarChartSVG({ labels, values, colors, stacked, stackData, onHover }) {
  if (!labels?.length) return <p className="text-[#7E7E7E] text-sm">No data</p>;
  const W = 400, H = 200, PL = 50, PR = 20, PT = 10, PB = 40;
  if (stacked && stackData) {
    const maxVal = Math.max(...labels.map((_, i) => Object.values(stackData).reduce((s, src) => s + (src[labels[i]] || 0), 0)), 1);
    const sources = Object.keys(stackData);
    const barW = (W - PL - PR) / labels.length - 8;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: H }}>
        <line x1={PL} y1={PT} x2={PL} y2={H-PB} stroke="#D9D9D9" strokeWidth="1"/>
        <line x1={PL} y1={H-PB} x2={W-PR} y2={H-PB} stroke="#D9D9D9" strokeWidth="1"/>
        {labels.map((label, i) => {
          const x = PL + 4 + i * ((W - PL - PR) / labels.length);
          let cumY = 0;
          return (<g key={i}>
            {sources.map((src, si) => {
              const val = stackData[src]?.[label] || 0;
              const barH = (val / maxVal) * (H - PT - PB);
              const y = H - PB - cumY - barH;
              cumY += barH;
              return (<rect key={si} x={x} y={y} width={barW} height={Math.max(barH, 0)} fill={colors[si % colors.length]} rx="1"
                className="cursor-pointer transition-opacity hover:opacity-80"
                onMouseEnter={() => onHover?.({ label: `${src} (${label})`, value: val })}
                onMouseLeave={() => onHover?.(null)}/>);
            })}
            <text x={x + barW / 2} y={H-PB+14} textAnchor="middle" className="text-[9px] fill-[#575757]">{label}</text>
          </g>);
        })}
        <text x="6" y={H/2} className="text-[8px] fill-[#7E7E7E]" transform={`rotate(-90,6,${H/2})`}>mtCO2e</text>
      </svg>
    );
  }
  const maxVal = Math.max(...values, 1);
  const barW = (W - PL - PR) / values.length - 8;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: H }}>
      <line x1={PL} y1={PT} x2={PL} y2={H-PB} stroke="#D9D9D9" strokeWidth="1"/>
      <line x1={PL} y1={H-PB} x2={W-PR} y2={H-PB} stroke="#D9D9D9" strokeWidth="1"/>
      {values.map((v, i) => {
        const barH = (v / maxVal) * (H - PT - PB);
        const x = PL + 4 + i * ((W - PL - PR) / values.length);
        return (<g key={i}>
          <rect x={x} y={H-PB-barH} width={barW} height={barH} fill={colors[i % colors.length]} rx="2"
            className="cursor-pointer transition-opacity hover:opacity-80"
            onMouseEnter={() => onHover?.({ label: labels[i], value: v })}
            onMouseLeave={() => onHover?.(null)}/>
          <text x={x + barW/2} y={H-PB+14} textAnchor="middle" className="text-[9px] fill-[#575757]">{labels[i]}</text>
        </g>);
      })}
      <text x="6" y={H/2} className="text-[8px] fill-[#7E7E7E]" transform={`rotate(-90,6,${H/2})`}>mtCO2e</text>
    </svg>
  );
}

function LineChartSVG({ labels, values, colors, area = false, onHover }) {
  if (!labels?.length) return <p className="text-[#7E7E7E] text-sm">No data</p>;
  const W = 400, H = 200, PL = 50, PR = 20, PT = 20, PB = 40;
  const maxVal = Math.max(...values, 1);
  const cx = i => PL + (i / Math.max(values.length - 1, 1)) * (W - PL - PR);
  const cy = v => PT + (H - PT - PB) * (1 - v / maxVal);
  const pts = values.map((v, i) => `${cx(i)},${cy(v)}`).join(' ');
  const color = colors[0];
  const areaPath = area ? `M ${cx(0)},${H-PB} ${values.map((v, i) => `L ${cx(i)},${cy(v)}`).join(' ')} L ${cx(values.length-1)},${H-PB} Z` : '';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: H }}>
      <line x1={PL} y1={PT} x2={PL} y2={H-PB} stroke="#D9D9D9" strokeWidth="1"/>
      <line x1={PL} y1={H-PB} x2={W-PR} y2={H-PB} stroke="#D9D9D9" strokeWidth="1"/>
      {area && <path d={areaPath} fill={color} opacity="0.15"/>}
      <polyline fill="none" stroke={color} strokeWidth="2.5" points={pts} strokeLinejoin="round"/>
      {values.map((v, i) => (
        <g key={i}>
          <circle cx={cx(i)} cy={cy(v)} r="5" fill={color} stroke="white" strokeWidth="2" className="cursor-pointer"
            onMouseEnter={() => onHover?.({ label: labels[i], value: v })} onMouseLeave={() => onHover?.(null)}/>
          <text x={cx(i)} y={H-PB+14} textAnchor="middle" className="text-[9px] fill-[#575757]">{labels[i]}</text>
        </g>
      ))}
      <text x="6" y={H/2} className="text-[8px] fill-[#7E7E7E]" transform={`rotate(-90,6,${H/2})`}>mtCO2e</text>
    </svg>
  );
}

function HBarChartSVG({ labels, values, colors, onHover }) {
  if (!labels?.length) return <p className="text-[#7E7E7E] text-sm">No data</p>;
  const W = 400, H = Math.max(labels.length * 32 + 20, 160);
  const maxVal = Math.max(...values, 1);
  const PL = 100, PR = 40;
  const barH = 20;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: H }}>
      {labels.map((label, i) => {
        const barW = (values[i] / maxVal) * (W - PL - PR);
        const y = 10 + i * 32;
        return (<g key={i}>
          <text x={PL-8} y={y+barH/2+4} textAnchor="end" className="text-[9px] fill-[#575757]">{label}</text>
          <rect x={PL} y={y} width={Math.max(barW,2)} height={barH} fill={colors[i % colors.length]} rx="2"
            className="cursor-pointer transition-opacity hover:opacity-80"
            onMouseEnter={() => onHover?.({ label, value: values[i] })} onMouseLeave={() => onHover?.(null)}/>
          <text x={PL+barW+6} y={y+barH/2+4} className="text-[8px] fill-[#575757]">{values[i].toFixed(0)}</text>
        </g>);
      })}
    </svg>
  );
}

function ChartRenderer({ chart, onHover }) {
  const { type, data, colors } = chart;
  if (type === 'pie') return <PieChartSVG {...data} colors={colors} onHover={onHover}/>;
  if (type === 'donut') return <PieChartSVG {...data} colors={colors} donut onHover={onHover}/>;
  if (type === 'bar') return <BarChartSVG {...data} colors={colors} onHover={onHover}/>;
  if (type === 'stacked-bar') return <BarChartSVG {...data} colors={colors} stacked onHover={onHover}/>;
  if (type === 'line') return <LineChartSVG {...data} colors={colors} onHover={onHover}/>;
  if (type === 'area') return <LineChartSVG {...data} colors={colors} area onHover={onHover}/>;
  if (type === 'hbar') return <HBarChartSVG {...data} colors={colors} onHover={onHover}/>;
  return <p className="text-[#7E7E7E] text-sm">Unknown</p>;
}

// ═══════════════════════════════════════════════
// Chart Type Config
// ═══════════════════════════════════════════════
const CHART_TYPES = [
  { id: 'bar', icon: BarChartIcon, label: 'Bar' },
  { id: 'stacked-bar', icon: StackedBarIcon, label: 'Stacked' },
  { id: 'line', icon: LineChartIcon, label: 'Line' },
  { id: 'area', icon: AreaChartIcon, label: 'Area' },
  { id: 'pie', icon: PieChartIcon, label: 'Pie' },
  { id: 'donut', icon: PieChartIcon, label: 'Donut' },
  { id: 'hbar', icon: BarChartIcon, label: 'H-Bar' },
];

// ═══════════════════════════════════════════════
// Overall Emissions Banner (CLICK-only mode switching)
// ═══════════════════════════════════════════════
function OverallEmissionsBanner({ data }) {
  const [displayMode, setDisplayMode] = useState(0);
  const modes = ['Facilities', 'Activity Type', 'Year'];

  // NO auto-cycling — click only

  const total = data.totals.Total;
  const pseTotal = data.totals.PSE;
  const sclTotal = data.totals.SCL;
  const fleetTotal = data.totals.Fleet;
  const landfillTotal = data.totals.Landfill;
  const pctChange = ((data.byYear['2022'] - data.byYear['2021']) / data.byYear['2021'] * 100);

  const renderBreakdown = () => {
    if (displayMode === 0) {
      return (
        <div className="space-y-[10px]" key="fac" style={{ animation: 'fadeSlide 0.35s ease-out' }}>
          {[{ label: 'SCL', value: sclTotal, color: '#2A9D8F' }, { label: 'PSE', value: pseTotal, color: '#29ABB5' }].map(item => (
            <div key={item.label} className="flex items-center gap-[12px]">
              <span className="text-[13px] text-[#365D60] font-medium w-[40px]">{item.label}</span>
              <div className="flex-1 bg-white/50 rounded-full h-[18px] overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.max((item.value / total) * 100, 1)}%`, backgroundColor: item.color }}/>
              </div>
              <span className="text-[13px] text-[#365D60] font-bold w-[130px] text-right">{item.value.toFixed(1)} MTCO2e</span>
            </div>
          ))}
        </div>
      );
    }
    if (displayMode === 1) {
      const items = [
        { label: 'Fleet', value: fleetTotal, color: '#2A9D8F' },
        { label: 'Electricity', value: pseTotal + sclTotal, color: '#7B2D8E' },
        { label: 'Landfill', value: landfillTotal, color: '#E6A817' },
      ];
      return (
        <div className="space-y-[8px]" key="act" style={{ animation: 'fadeSlide 0.35s ease-out' }}>
          {items.map(item => (
            <div key={item.label} className="flex items-center gap-[12px]">
              <span className="text-[12px] text-[#365D60] font-medium w-[70px]">{item.label}</span>
              <div className="flex-1 bg-white/50 rounded-full h-[14px] overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(item.value / total) * 100}%`, backgroundColor: item.color }}/>
              </div>
              <span className="text-[12px] text-[#365D60] font-bold w-[100px] text-right">{item.value.toFixed(0)}</span>
            </div>
          ))}
        </div>
      );
    }
    return (
      <div className="space-y-[6px]" key="yr" style={{ animation: 'fadeSlide 0.35s ease-out' }}>
        {Object.entries(data.byYear).map(([year, val]) => (
          <div key={year} className="flex items-center gap-[12px]">
            <span className="text-[12px] text-[#365D60] font-medium w-[40px]">{year}</span>
            <div className="flex-1 bg-white/50 rounded-full h-[12px] overflow-hidden">
              <div className="h-full bg-[#C2185B] rounded-full transition-all duration-700" style={{ width: `${(val / Math.max(...Object.values(data.byYear))) * 100}%` }}/>
            </div>
            <span className="text-[11px] text-[#365D60] font-bold w-[80px] text-right">{val.toFixed(0)}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-r from-[#E8F4F3] to-[#D4EBE9] rounded-[10px] p-[24px] mb-[24px]">
      <div className="grid grid-cols-[1fr_1fr] gap-[32px] items-center">
        <div>
          <div className="flex items-center gap-[12px] mb-[8px]">
            <p className="text-[14px] text-[#7E7E7E] font-medium">Overall Emissions</p>
            <span className={`flex items-center gap-[4px] text-[12px] px-[8px] py-[2px] rounded-[4px] ${pctChange > 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
              <TrendUpIcon className="w-[12px] h-[12px]"/>{Math.abs(pctChange).toFixed(1)}%
            </span>
          </div>
          <div className="flex items-baseline gap-[12px]">
            <span className="font-bold text-[44px] text-[#2C5F7C] leading-none">{total.toFixed(1)}</span>
            <span className="text-[18px] text-[#7E7E7E]">MTCO2e</span>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-[6px] mb-[12px]">
            {modes.map((mode, i) => (
              <button key={mode} onClick={() => setDisplayMode(i)}
                className={`text-[11px] px-[12px] py-[4px] rounded-full transition-all duration-200 cursor-pointer ${
                  displayMode === i
                    ? 'bg-[#365D60] text-white shadow-sm'
                    : 'text-[#365D60] hover:bg-white/60 bg-white/30'
                }`}>{mode}</button>
            ))}
          </div>
          {renderBreakdown()}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// Chart Card Component
// ═══════════════════════════════════════════════
function ChartCard({ chart, onClick, onConvertClick, style }) {
  const [hovered, setHovered] = useState(null);
  const [isHover, setIsHover] = useState(false);

  return (
    <div className="bg-white rounded-[10px] border border-[#EEEEEE] hover:shadow-lg transition-all duration-300 h-full flex flex-col relative group"
      style={{ ...style, animation: 'cardIn 0.4s ease-out' }}
      onMouseEnter={() => setIsHover(true)} onMouseLeave={() => { setIsHover(false); setHovered(null); }}>
      
      <div className="flex items-center justify-between px-[16px] py-[12px] border-b border-[#F5F5F5]">
        <h3 className="font-['Noto_Sans',sans-serif] font-bold text-[14px] text-[#13383B] truncate flex-1">{chart.title}</h3>
        <button onClick={(e) => { e.stopPropagation(); onConvertClick(chart); }}
          className={`p-[6px] hover:bg-[#E8F4F3] rounded-[6px] transition-opacity duration-200 ${isHover ? 'opacity-100' : 'opacity-0'}`}
          title="Generate new chart type">
          <PlusIcon className="w-[16px] h-[16px] text-[#29ABB5]"/>
        </button>
      </div>

      <div onClick={() => onClick(chart)} className="flex-1 p-[12px] cursor-pointer relative min-h-[200px] flex items-center justify-center">
        <ChartRenderer chart={chart} onHover={setHovered}/>
        {hovered && (
          <div className="absolute top-[8px] right-[8px] bg-[#365D60] text-white px-[12px] py-[8px] rounded-[6px] text-[11px] z-10 shadow-lg pointer-events-none"
            style={{ animation: 'fadeIn 0.15s ease-out' }}>
            <div className="font-bold">{hovered.label}</div>
            <div>{hovered.value?.toFixed(2)} mtCO2e</div>
            {hovered.pct != null && <div>{hovered.pct.toFixed(1)}%</div>}
          </div>
        )}
      </div>

      <div className="px-[12px] pb-[10px] flex flex-wrap gap-[8px]">
        {chart.data?.labels?.slice(0, 5).map((label, i) => (
          <div key={i} className="flex items-center gap-[4px]">
            <div className="w-[8px] h-[8px] rounded-[2px]" style={{ backgroundColor: chart.colors[i % chart.colors.length] }}/>
            <span className="text-[10px] text-[#7E7E7E]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// Mini Generated Chart Card (compact, for scroll strip)
// ═══════════════════════════════════════════════
function MiniChartCard({ chart, onClick, onDelete, index }) {
  const [hovered, setHovered] = useState(null);
  const [isHover, setIsHover] = useState(false);

  return (
    <div className="bg-white rounded-[10px] border border-[#EEEEEE] hover:shadow-lg transition-all duration-300 flex-shrink-0 flex flex-col relative"
      style={{ width: 280, animation: `cardSlideIn 0.4s ease-out ${index * 0.08}s both` }}
      onMouseEnter={() => setIsHover(true)} onMouseLeave={() => { setIsHover(false); setHovered(null); }}>
      
      <div className="flex items-center justify-between px-[12px] py-[8px] border-b border-[#F5F5F5]">
        <h4 className="font-['Noto_Sans',sans-serif] font-bold text-[12px] text-[#13383B] truncate flex-1 mr-[4px]">{chart.title}</h4>
        <button onClick={(e) => { e.stopPropagation(); onDelete(chart.id); }}
          className={`p-[4px] hover:bg-red-50 rounded transition-opacity duration-200 ${isHover ? 'opacity-100' : 'opacity-0'}`}>
          <TrashIcon className="w-[13px] h-[13px] text-red-400"/>
        </button>
      </div>

      <div onClick={() => onClick(chart)} className="flex-1 p-[8px] cursor-pointer relative" style={{ height: 180 }}>
        <ChartRenderer chart={chart} onHover={setHovered}/>
        {hovered && (
          <div className="absolute top-[4px] right-[4px] bg-[#365D60] text-white px-[8px] py-[5px] rounded-[4px] text-[10px] z-10 shadow pointer-events-none"
            style={{ animation: 'fadeIn 0.1s ease-out' }}>
            <div className="font-bold">{hovered.label}</div>
            <div>{hovered.value?.toFixed(1)} mtCO2e</div>
          </div>
        )}
      </div>

      <div className="px-[8px] pb-[6px] flex flex-wrap gap-[4px]">
        {chart.data?.labels?.slice(0, 4).map((label, i) => (
          <div key={i} className="flex items-center gap-[3px]">
            <div className="w-[6px] h-[6px] rounded-[1px]" style={{ backgroundColor: chart.colors[i % chart.colors.length] }}/>
            <span className="text-[9px] text-[#7E7E7E]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// Generated Charts Horizontal Scroll Strip
// ═══════════════════════════════════════════════
function GeneratedChartStrip({ charts, onClickChart, onDelete }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) { el.addEventListener('scroll', checkScroll); }
    return () => el?.removeEventListener('scroll', checkScroll);
  }, [charts.length, checkScroll]);

  // Auto-scroll to newest chart
  useEffect(() => {
    const el = scrollRef.current;
    if (el) setTimeout(() => el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' }), 100);
  }, [charts.length]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (el) el.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  if (charts.length === 0) return null;

  return (
    <div className="relative flex-1 min-w-0">
      {/* Scroll arrows */}
      {canScrollLeft && (
        <button onClick={() => scroll(-1)}
          className="absolute left-[-12px] top-1/2 -translate-y-1/2 z-10 w-[30px] h-[30px] bg-white shadow-md rounded-full flex items-center justify-center hover:bg-[#F5F5F5] transition-all">
          <ChevronLeftIcon className="w-[14px] h-[14px] text-[#365D60]"/>
        </button>
      )}
      {canScrollRight && (
        <button onClick={() => scroll(1)}
          className="absolute right-[-12px] top-1/2 -translate-y-1/2 z-10 w-[30px] h-[30px] bg-white shadow-md rounded-full flex items-center justify-center hover:bg-[#F5F5F5] transition-all">
          <ChevronRightIcon className="w-[14px] h-[14px] text-[#365D60]"/>
        </button>
      )}

      {/* Scroll container */}
      <div ref={scrollRef} className="flex gap-[12px] overflow-x-auto pb-[4px]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollBehavior: 'smooth' }}>
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {charts.map((chart, i) => (
          <MiniChartCard key={chart.id} chart={chart} onClick={onClickChart} onDelete={onDelete} index={i}/>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// Chart Convert Overlay (popup to pick new type)
// ═══════════════════════════════════════════════
function ChartConvertOverlay({ chart, onGenerate, onClose }) {
  const available = CHART_TYPES.filter(t => t.id !== chart.type);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}
      style={{ animation: 'fadeIn 0.15s ease-out' }}>
      <div className="absolute inset-0 bg-black/50"/>
      <div className="relative bg-white rounded-[12px] p-[24px] shadow-2xl w-[420px]" onClick={e => e.stopPropagation()}
        style={{ animation: 'slideUp 0.25s ease-out' }}>
        <div className="flex items-center justify-between mb-[14px]">
          <h3 className="font-bold text-[16px] text-[#13383B]">Generate New Chart</h3>
          <button onClick={onClose} className="p-[4px] hover:bg-[#F5F5F5] rounded-[6px]">
            <XIcon className="w-[16px] h-[16px] text-[#575757]"/>
          </button>
        </div>
        <p className="text-[12px] text-[#7E7E7E] mb-[14px]">
          From "<strong>{chart.title}</strong>" — pick a chart type:
        </p>
        <div className="grid grid-cols-4 gap-[8px]">
          {available.map(type => {
            const TypeIcon = type.icon;
            return (
              <button key={type.id} onClick={() => { onGenerate(chart, type.id); onClose(); }}
                className="flex flex-col items-center gap-[4px] p-[10px] rounded-[8px] border-2 border-[#EEEEEE] hover:border-[#29ABB5] hover:bg-[#E8F4F3] transition-all duration-200 cursor-pointer">
                <TypeIcon className="w-[20px] h-[20px] text-[#365D60]"/>
                <span className="text-[10px] text-[#575757]">{type.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// Detail View with Sliding Navigation
// ═══════════════════════════════════════════════
function ChartDetailView({ chart, allCharts, onClose, onNavigate, onConvert }) {
  const [hovered, setHovered] = useState(null);
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const currentIdx = allCharts.findIndex(c => c.id === chart.id);
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx < allCharts.length - 1;

  const insights = useMemo(() => {
    if (!chart.data?.values) return [];
    const vals = chart.data.values;
    const labels = chart.data.labels || [];
    const maxIdx = vals.indexOf(Math.max(...vals));
    const minIdx = vals.indexOf(Math.min(...vals));
    const total = vals.reduce((s, v) => s + v, 0);
    return [
      `Highest: ${labels[maxIdx]} (${vals[maxIdx]?.toFixed(1)} mtCO2e, ${((vals[maxIdx] / total) * 100).toFixed(1)}%)`,
      `Lowest: ${labels[minIdx]} (${vals[minIdx]?.toFixed(1)} mtCO2e)`,
      `Total: ${total.toFixed(1)} mtCO2e across ${vals.length} categories`,
    ];
  }, [chart]);

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex" style={{ animation: 'fadeIn 0.2s ease-out' }}>
      {hasPrev && (
        <button onClick={() => onNavigate(allCharts[currentIdx - 1])}
          className="absolute left-[16px] top-1/2 -translate-y-1/2 w-[44px] h-[44px] bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition z-[60]">
          <ChevronLeftIcon className="w-[24px] h-[24px] text-[#365D60]"/>
        </button>
      )}
      {hasNext && (
        <button onClick={() => onNavigate(allCharts[currentIdx + 1])}
          className="absolute right-[16px] top-1/2 -translate-y-1/2 w-[44px] h-[44px] bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition z-[60]">
          <ChevronRightIcon className="w-[24px] h-[24px] text-[#365D60]"/>
        </button>
      )}

      <div className="flex-1 flex items-center justify-center p-[60px]" onClick={onClose}>
        <div className="bg-white rounded-[12px] w-full max-w-[900px] max-h-[90vh] overflow-auto shadow-2xl"
          onClick={e => e.stopPropagation()} style={{ animation: 'slideUp 0.3s ease-out' }}>
          
          <div className="flex items-center justify-between px-[24px] py-[16px] border-b border-[#EEEEEE]">
            <div>
              <h2 className="font-bold text-[20px] text-[#13383B]">{chart.title}</h2>
              <p className="text-[12px] text-[#7E7E7E] mt-[2px]">{currentIdx + 1} of {allCharts.length} · Type: {chart.type}</p>
            </div>
            <div className="flex items-center gap-[8px]">
              <button onClick={() => setShowTypeSelector(!showTypeSelector)}
                className="px-[12px] py-[6px] bg-[#29ABB5] text-white text-[12px] rounded-[6px] hover:bg-[#238d96] transition flex items-center gap-[4px]">
                <PlusIcon className="w-[14px] h-[14px]"/>Convert
              </button>
              <button onClick={onClose} className="p-[8px] hover:bg-[#F5F5F5] rounded-[6px]">
                <XIcon className="w-[18px] h-[18px] text-[#575757]"/>
              </button>
            </div>
          </div>

          {showTypeSelector && (
            <div className="px-[24px] py-[12px] bg-[#F5F5F5] border-b border-[#EEEEEE] flex items-center gap-[8px] overflow-x-auto"
              style={{ animation: 'slideDown 0.2s ease-out' }}>
              <span className="text-[12px] text-[#7E7E7E] flex-shrink-0">Convert to:</span>
              {CHART_TYPES.filter(t => t.id !== chart.type).map(type => {
                const TypeIcon = type.icon;
                return (
                  <button key={type.id} onClick={() => { onConvert(chart, type.id); setShowTypeSelector(false); }}
                    className="flex items-center gap-[4px] px-[10px] py-[5px] bg-white rounded-[6px] border border-[#EEEEEE] hover:border-[#29ABB5] transition text-[11px] text-[#365D60] flex-shrink-0">
                    <TypeIcon className="w-[14px] h-[14px]"/>{type.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="p-[24px]">
            <div className="bg-[#FAFAFA] rounded-[8px] p-[24px] min-h-[350px] flex items-center justify-center relative">
              <div className="w-full max-w-[600px]">
                <ChartRenderer chart={chart} onHover={setHovered}/>
              </div>
              {hovered && (
                <div className="absolute top-[12px] right-[12px] bg-[#365D60] text-white px-[14px] py-[10px] rounded-[8px] shadow-lg z-10"
                  style={{ animation: 'fadeIn 0.15s ease-out' }}>
                  <div className="font-bold text-[13px]">{hovered.label}</div>
                  <div className="text-[12px] opacity-90">{hovered.value?.toFixed(2)} mtCO2e</div>
                  {hovered.pct != null && <div className="text-[11px] opacity-70">{hovered.pct.toFixed(1)}% of total</div>}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-[12px] mt-[16px]">
              {chart.data?.labels?.map((label, i) => (
                <div key={i} className="flex items-center gap-[6px]">
                  <div className="w-[10px] h-[10px] rounded-[2px]" style={{ backgroundColor: chart.colors[i % chart.colors.length] }}/>
                  <span className="text-[12px] text-[#575757]">{label}</span>
                  {chart.data.values && <span className="text-[11px] text-[#7E7E7E]">({chart.data.values[i]?.toFixed(0)})</span>}
                </div>
              ))}
            </div>

            <div className="mt-[16px] bg-[#E8F4F3] rounded-[8px] p-[14px]">
              <p className="text-[12px] font-bold text-[#365D60] mb-[6px]">Insights</p>
              {insights.map((ins, i) => (
                <p key={i} className="text-[11px] text-[#575757] leading-[1.6]">• {ins}</p>
              ))}
            </div>

            <div className="flex items-center justify-center gap-[6px] mt-[16px]">
              {allCharts.map((c) => (
                <button key={c.id} onClick={() => onNavigate(c)}
                  className={`h-[8px] rounded-full transition-all duration-300 ${c.id === chart.id ? 'bg-[#29ABB5] w-[20px]' : 'bg-[#D9D9D9] hover:bg-[#ACC2C5] w-[8px]'}`}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// Main Dashboard Component
// ═══════════════════════════════════════════════
export default function Dashboard({ onBack, sessionId, calculationResult }) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ facilities: [], activityTypes: [], year: 'All' });
  const [selectedChart, setSelectedChart] = useState(null);
  const [convertSource, setConvertSource] = useState(null);
  // Generated charts keyed by parent chart id
  const [generatedByParent, setGeneratedByParent] = useState({});
  const [nextId, setNextId] = useState(100);

  const data = DASHBOARD_DATA;

  // Filter data
  const filteredData = useMemo(() => {
    let sources = { ...data.bySourceYear };

    if (filters.facilities.length > 0) {
      const facilitySources = filters.facilities.flatMap(f => f === 'PSE' ? ['PSE'] : f === 'SCL' ? ['SCL'] : []);
      if (facilitySources.length > 0) {
        sources = Object.fromEntries(Object.entries(sources).filter(([k]) => facilitySources.includes(k)));
      }
    }

    if (filters.activityTypes.length > 0) {
      const allowedSources = new Set();
      filters.activityTypes.forEach(at => { (ACTIVITY_MAPPING[at] || []).forEach(s => allowedSources.add(s)); });
      if (allowedSources.size > 0) {
        sources = Object.fromEntries(Object.entries(sources).filter(([k]) => allowedSources.has(k)));
      }
    }

    const years = ['2019', '2020', '2021', '2022'];
    const filteredYears = filters.year !== 'All' ? [filters.year] : years;
    const byYear = {};
    filteredYears.forEach(y => { byYear[y] = Object.values(sources).reduce((s, src) => s + (src[y] || 0), 0); });
    const bySource = {};
    Object.entries(sources).forEach(([src, yearData]) => { bySource[src] = filteredYears.reduce((s, y) => s + (yearData[y] || 0), 0); });
    const total = Object.values(bySource).reduce((s, v) => s + v, 0);
    return { byYear, bySource, sources, total, filteredYears };
  }, [data, filters]);

  // Build base charts
  const baseCharts = useMemo(() => {
    const { byYear, bySource, sources, filteredYears } = filteredData;
    return [
      { id: 'chart-1', title: 'GHG Emissions by Year (Stacked)', type: 'stacked-bar', colors: COLOR_PALETTES.teal,
        data: { labels: filteredYears, values: filteredYears.map(y => byYear[y] || 0), stackData: sources } },
      { id: 'chart-2', title: 'Emissions by Source', type: 'pie', colors: COLOR_PALETTES.purple,
        data: { labels: Object.keys(bySource), values: Object.values(bySource) } },
      { id: 'chart-3', title: 'Emissions Trend Over Time', type: 'area', colors: COLOR_PALETTES.gold,
        data: { labels: filteredYears, values: filteredYears.map(y => byYear[y] || 0) } },
      { id: 'chart-4', title: 'Source Comparison', type: 'hbar', colors: COLOR_PALETTES.rose,
        data: { labels: Object.keys(bySource), values: Object.values(bySource) } },
    ];
  }, [filteredData]);

  // Flatten all charts for detail view navigation
  const allCharts = useMemo(() => {
    const all = [...baseCharts];
    Object.values(generatedByParent).forEach(children => all.push(...children));
    return all;
  }, [baseCharts, generatedByParent]);

  const handleConvert = useCallback((sourceChart, newType) => {
    const palettes = [COLOR_PALETTES.teal, COLOR_PALETTES.gold, COLOR_PALETTES.purple, COLOR_PALETTES.rose];
    const parentId = sourceChart.parentId || sourceChart.id;
    const typeName = CHART_TYPES.find(t => t.id === newType)?.label || newType;
    const newChart = {
      id: `gen-${nextId}`,
      title: `${sourceChart.title.replace(/ \(.*\)$/, '')} (${typeName})`,
      type: newType,
      colors: palettes[nextId % palettes.length],
      data: { ...sourceChart.data },
      isGenerated: true,
      parentId,
    };
    setGeneratedByParent(prev => ({
      ...prev,
      [parentId]: [...(prev[parentId] || []), newChart]
    }));
    setNextId(p => p + 1);
  }, [nextId]);

  const handleDelete = useCallback((chartId) => {
    setGeneratedByParent(prev => {
      const next = {};
      Object.entries(prev).forEach(([pid, children]) => {
        const filtered = children.filter(c => c.id !== chartId);
        if (filtered.length > 0) next[pid] = filtered;
      });
      return next;
    });
    if (selectedChart?.id === chartId) setSelectedChart(null);
  }, [selectedChart]);

  const toggleFilter = (type, value) => {
    setFilters(prev => {
      if (type === 'facility') {
        const n = prev.facilities.includes(value) ? prev.facilities.filter(f => f !== value) : [...prev.facilities, value];
        return { ...prev, facilities: n };
      }
      if (type === 'activity') {
        const n = prev.activityTypes.includes(value) ? prev.activityTypes.filter(a => a !== value) : [...prev.activityTypes, value];
        return { ...prev, activityTypes: n };
      }
      if (type === 'year') return { ...prev, year: value };
      return prev;
    });
  };

  const activeFiltersCount = filters.facilities.length + filters.activityTypes.length + (filters.year !== 'All' ? 1 : 0);

  // Detail view
  if (selectedChart) {
    return (
      <ChartDetailView chart={selectedChart} allCharts={allCharts}
        onClose={() => setSelectedChart(null)} onNavigate={setSelectedChart} onConvert={handleConvert}/>
    );
  }

  // Chart rows: [chart-1, chart-2], [chart-3, chart-4]
  const chartPairs = [[baseCharts[0], baseCharts[1]], [baseCharts[2], baseCharts[3]]];

  return (
    <div className="bg-white w-full min-h-screen">
      {/* Header */}
      <div className="sticky top-0 left-0 w-full h-[62px] bg-[#365D60] flex items-center justify-between px-[64px] z-20">
        <div className="flex items-center gap-[12px]">
          <img src="/logo.png" alt="Logo" className="h-[40px] w-auto"/>
          <p className="font-['Noto_Sans',sans-serif] font-bold text-[24px] text-white">EcoMetrics</p>
        </div>
        <div className="bg-white rounded-[10px] w-[331px] h-[40px] flex items-center px-[12px]">
          <SearchIcon className="w-[20px] h-[20px] text-[#7E7E7E]"/>
        </div>
      </div>

      {/* Progress Steps + Filter toggle icons on right */}
      <div className="sticky top-[62px] bg-white py-[19px] px-[64px] flex items-center z-10 border-b border-[#EEEEEE]">
        {['Upload', 'Cleaning', 'Processing'].map((step) => (
          <React.Fragment key={step}>
            <div className="flex items-center gap-[12px]">
              <div className="w-[32px] h-[32px] rounded-full bg-[#50B461] flex items-center justify-center">
                <p className="font-bold text-[14px] text-white">✓</p>
              </div>
              <p className="font-normal text-[14px] text-[#13383B]">{step}</p>
            </div>
            <div className="flex-1 h-[2px] bg-[#50B461] mx-[16px]"></div>
          </React.Fragment>
        ))}
        <div className="flex items-center gap-[12px]">
          <div className="w-[32px] h-[32px] rounded-full bg-[#29ABB5] flex items-center justify-center">
            <p className="font-bold text-[14px] text-white">4</p>
          </div>
          <p className="font-normal text-[14px] text-[#13383B]">Visualization</p>
        </div>

        {/* Right-side icons: Filter toggle + Grid */}
        <div className="ml-auto flex items-center gap-[6px] pl-[24px]">
          <button onClick={() => setShowFilters(prev => !prev)}
            className={`relative p-[8px] rounded-[8px] transition-all duration-200 cursor-pointer ${
              showFilters ? 'bg-[#29ABB5] text-white shadow-sm' : 'hover:bg-[#F0F0F0] text-[#575757]'
            }`} title="Toggle filters">
            <FilterIcon className="w-[18px] h-[18px]"/>
            {activeFiltersCount > 0 && !showFilters && (
              <span className="absolute -top-[4px] -right-[4px] w-[16px] h-[16px] bg-[#C2185B] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
          <button className="p-[8px] rounded-[8px] hover:bg-[#F0F0F0] text-[#575757] transition cursor-pointer" title="Grid view">
            <GridIcon className="w-[18px] h-[18px]"/>
          </button>
        </div>
      </div>

      {/* ═══ Filter Bar — smooth slide transition ═══ */}
      <div style={{
        maxHeight: showFilters ? '80px' : '0px',
        opacity: showFilters ? 1 : 0,
        overflow: 'hidden',
        transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-in-out',
      }}>
        <div className="bg-[#365D60] px-[64px] py-[12px] flex items-center gap-[20px]">
          {/* Facilities */}
          <span className="text-white text-[13px] font-medium flex-shrink-0">Facilities</span>
          {['Seattle City Light', 'Puget Sound Energy'].map(name => {
            const key = name === 'Seattle City Light' ? 'SCL' : 'PSE';
            const active = filters.facilities.includes(key);
            return (
              <button key={key} onClick={() => toggleFilter('facility', key)}
                className={`px-[14px] py-[5px] text-[12px] rounded-[6px] border transition-all duration-200 flex-shrink-0 ${
                  active ? 'bg-[#29ABB5] text-white border-[#29ABB5]' : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                }`}>{name}</button>
            );
          })}

          <div className="w-[1px] h-[24px] bg-white/20 flex-shrink-0"/>

          {/* Activity Type */}
          <span className="text-white text-[13px] font-medium flex-shrink-0">Activity Type</span>
          {['Fossil Fuel', 'Gas', 'Electricity', 'Landfill', 'Fleet'].map(type => {
            const active = filters.activityTypes.includes(type);
            return (
              <button key={type} onClick={() => toggleFilter('activity', type)}
                className={`px-[14px] py-[5px] text-[12px] rounded-[6px] border transition-all duration-200 flex-shrink-0 ${
                  active ? 'bg-[#29ABB5] text-white border-[#29ABB5]' : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                }`}>{type}</button>
            );
          })}

          <div className="w-[1px] h-[24px] bg-white/20 flex-shrink-0"/>

          {/* Year */}
          <span className="text-white text-[13px] font-medium flex-shrink-0">Year</span>
          <select value={filters.year} onChange={e => toggleFilter('year', e.target.value)}
            className="bg-[#29ABB5] text-white text-[12px] rounded-[6px] px-[12px] py-[5px] border-none cursor-pointer outline-none flex-shrink-0">
            <option value="All">All</option>
            {['2019','2020','2021','2022'].map(y => <option key={y} value={y}>{y}</option>)}
          </select>

          {/* Clear all */}
          {activeFiltersCount > 0 && (
            <button onClick={() => setFilters({ facilities: [], activityTypes: [], year: 'All' })}
              className="ml-auto text-[11px] text-white/70 hover:text-white transition px-[8px] py-[4px] rounded-[4px] hover:bg-white/10 flex-shrink-0">
              Clear all ({activeFiltersCount})
            </button>
          )}
        </div>
      </div>

      {/* ═══ Main Content ═══ */}
      <div className="px-[64px] py-[24px]">
        <OverallEmissionsBanner data={data}/>

        {/* Chart Rows — each base pair + generated strips */}
        {chartPairs.map((pair, rowIdx) => {
          // Check if either chart in this pair has generated children
          const leftChildren = generatedByParent[pair[0].id] || [];
          const rightChildren = generatedByParent[pair[1].id] || [];
          const leftHasChildren = leftChildren.length > 0;
          const rightHasChildren = rightChildren.length > 0;

          return (
            <div key={rowIdx} className="mb-[20px]">
              {/* If a chart has generated children, it gets its own full-width row:
                  base chart on left (half), scroll strip on right */}
              {leftHasChildren && (
                <div className="flex gap-[16px] mb-[16px] items-stretch">
                  <div className="flex-shrink-0" style={{ width: 'calc(50% - 8px)' }}>
                    <ChartCard chart={pair[0]} onClick={setSelectedChart} onConvertClick={setConvertSource}/>
                  </div>
                  <GeneratedChartStrip charts={leftChildren} onClickChart={setSelectedChart} onDelete={handleDelete}/>
                </div>
              )}
              {rightHasChildren && (
                <div className="flex gap-[16px] mb-[16px] items-stretch">
                  <div className="flex-shrink-0" style={{ width: 'calc(50% - 8px)' }}>
                    <ChartCard chart={pair[1]} onClick={setSelectedChart} onConvertClick={setConvertSource}/>
                  </div>
                  <GeneratedChartStrip charts={rightChildren} onClickChart={setSelectedChart} onDelete={handleDelete}/>
                </div>
              )}

              {/* Charts without generated children stay in original 2-col grid */}
              {(() => {
                const remaining = pair.filter(c => !(generatedByParent[c.id]?.length > 0));
                if (remaining.length === 0) return null;
                return (
                  <div className={`grid gap-[20px] ${remaining.length === 1 ? 'grid-cols-2' : 'grid-cols-2'}`}>
                    {remaining.map(chart => (
                      <ChartCard key={chart.id} chart={chart} onClick={setSelectedChart} onConvertClick={setConvertSource}/>
                    ))}
                  </div>
                );
              })()}
            </div>
          );
        })}

        <button onClick={onBack}
          className="mt-[16px] px-[32px] py-[12px] bg-[#EEEEEE] rounded-[24.5px] font-medium text-[16px] text-[#575757] hover:bg-[#D9D9D9] transition">
          ← Back to Results
        </button>
      </div>

      {/* Convert type overlay */}
      {convertSource && (
        <ChartConvertOverlay chart={convertSource} onGenerate={handleConvert} onClose={() => setConvertSource(null)}/>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeSlide { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes cardIn { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }
        @keyframes cardSlideIn { from { opacity: 0; transform: translateX(20px) scale(0.95); } to { opacity: 1; transform: translateX(0) scale(1); } }
      `}</style>
    </div>
  );
}