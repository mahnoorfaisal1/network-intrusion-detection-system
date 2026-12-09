import { useMemo, useRef, useState } from 'react'

type IconName =
  | 'grid'
  | 'pulse'
  | 'shield'
  | 'flask'
  | 'chart'
  | 'history'
  | 'settings'
  | 'search'
  | 'bell'
  | 'calendar'
  | 'database'
  | 'warning'
  | 'check'
  | 'rate'
  | 'upload'
  | 'chevron'
  | 'filter'
  | 'eye'
  | 'moon'
  | 'info'
  | 'menu'
  | 'x'

const paths: Record<IconName, React.ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  pulse: <path d="M3 12h4l2.2-6 4 12 2.4-6H21" />,
  shield: <path d="M12 22s8-3.8 8-10V5l-8-3-8 3v7c0 6.2 8 10 8 10Zm-3.5-10 2.2 2.2 4.8-5" />,
  flask: <><path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7.5 15h9" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>,
  warning: <><path d="M10.3 3.8 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.8a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
  check: <path d="m4 12 5 5L20 6" />,
  rate: <><path d="M4 18 9 13l4 3 7-9" /><path d="M15 7h5v5" /></>,
  upload: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 15v5h16v-5" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  filter: <path d="M3 5h18l-7 8v6l-4 2v-8Z" />,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const nav = [
  ['Overview', 'grid'],
  ['Traffic Analysis', 'pulse'],
  ['Intrusion Detection', 'shield'],
  ['Test Network Traffic', 'flask'],
  ['Model Performance', 'chart'],
  ['Detection History', 'history'],
  ['Settings', 'settings'],
] as const

const attackData = [
  ['Generic', 86, '3,842'],
  ['Exploits', 67, '2,989'],
  ['Fuzzers', 53, '2,367'],
  ['DoS', 45, '2,014'],
  ['Reconnaissance', 35, '1,565'],
  ['Analysis', 23, '1,028'],
  ['Backdoor', 16, '715'],
  ['Shellcode', 10, '447'],
  ['Worms', 5, '224'],
]

const detections = [
  { id: 'NX-93482', time: 'Today, 14:32:08', status: 'Attack', category: 'Exploits', confidence: '96.8%', severity: 'Critical' },
  { id: 'NX-93481', time: 'Today, 14:31:42', status: 'Normal', category: '—', confidence: '98.2%', severity: 'Safe' },
  { id: 'NX-93480', time: 'Today, 14:29:17', status: 'Attack', category: 'Generic', confidence: '91.4%', severity: 'High' },
  { id: 'NX-93479', time: 'Today, 14:27:55', status: 'Attack', category: 'Reconnaissance', confidence: '87.1%', severity: 'Medium' },
  { id: 'NX-93478', time: 'Today, 14:24:03', status: 'Normal', category: '—', confidence: '97.5%', severity: 'Safe' },
  { id: 'NX-93477', time: 'Yesterday, 23:48:11', status: 'Attack', category: 'DoS', confidence: '94.7%', severity: 'Critical' },
  { id: 'NX-93476', time: 'Yesterday, 22:15:02', status: 'Attack', category: 'Fuzzers', confidence: '82.9%', severity: 'Medium' },
  { id: 'NX-93475', time: 'Yesterday, 20:04:39', status: 'Normal', category: '—', confidence: '99.1%', severity: 'Safe' },
]

function Badge({ children, tone = 'blue' }: { children: React.ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone}`}><i />{children}</span>
}

function DemoTag() {
  return <span className="demo-tag">Illustrative demo data</span>
}

function Panel({ title, subtitle, action, className = '', children }: { title?: string; subtitle?: string; action?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return <section className={`panel ${className}`}>
    {(title || action) && <div className="panel-head"><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>{action}</div>}
    {children}
  </section>
}

function AreaChart({ compact = false }: { compact?: boolean }) {
  const normal = 'M0 120 C45 105 55 82 90 92 S140 60 175 80 S220 34 260 58 S320 45 355 65 S410 22 450 52 S510 32 560 44 L560 150 L0 150 Z'
  const attack = 'M0 132 C50 127 60 105 100 116 S160 92 205 108 S260 78 300 97 S360 68 400 93 S470 72 510 85 S540 70 560 76'
  return <div className={`area-chart ${compact ? 'compact' : ''}`}>
    <svg viewBox="0 0 560 160" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#43b5ff" stopOpacity=".38" /><stop offset="1" stopColor="#43b5ff" stopOpacity="0" /></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {[25, 55, 85, 115, 145].map(y => <line key={y} x1="0" x2="560" y1={y} y2={y} className="grid-line" />)}
      {[70, 140, 210, 280, 350, 420, 490].map(x => <line key={x} x1={x} x2={x} y1="12" y2="145" className="grid-line v" />)}
      <path d={normal} fill="url(#areaBlue)" />
      <path d={normal.replace(' L560 150 L0 150 Z', '')} fill="none" stroke="#54c5ff" strokeWidth="2" filter="url(#glow)" />
      <path d={attack} fill="none" stroke="#ff6c75" strokeWidth="2" />
      {[90, 175, 260, 355, 450, 560].map((x, i) => <circle key={x} cx={x} cy={[92, 80, 58, 65, 52, 44][i]} r="3" fill="#9de3ff" stroke="#10233e" strokeWidth="2" />)}
    </svg>
    {!compact && <div className="chart-labels"><span>May 12</span><span>May 13</span><span>May 14</span><span>May 15</span><span>May 16</span><span>May 17</span><span>May 18</span></div>}
  </div>
}

function Donut({ value = 72.4, label = 'Normal' }: { value?: number; label?: string }) {
  const deg = value * 3.6
  return <div className="donut" style={{ background: `conic-gradient(#42b9ff 0deg ${deg}deg, #ff6673 ${deg}deg 360deg)` }}>
    <div><strong>{value}%</strong><span>{label}</span></div>
  </div>
}

function AttackBars({ full = false }: { full?: boolean }) {
  return <div className={`attack-bars ${full ? 'full' : ''}`}>
    {attackData.map(([name, width, count], i) => <div className="bar-row" key={name}>
      <span>{name}</span><div className="bar-track"><div style={{ width: `${width}%`, animationDelay: `${i * 45}ms` }} /></div><b>{count}</b>
    </div>)}
  </div>
}

function Table({ rows = detections, onSelect }: { rows?: typeof detections; onSelect?: (row: typeof detections[number]) => void }) {
  return <div className="table-wrap"><table>
    <thead><tr><th>Record ID</th><th>Date & time</th><th>Classification</th><th>Attack category</th><th>Confidence</th><th>Severity</th>{onSelect && <th />}</tr></thead>
    <tbody>{rows.map(row => <tr key={row.id} onClick={() => onSelect?.(row)}>
      <td className="mono">{row.id}</td><td>{row.time}</td><td><Badge tone={row.status === 'Normal' ? 'green' : 'red'}>{row.status}</Badge></td><td>{row.category}</td><td>{row.confidence}</td><td><span className={`severity ${row.severity.toLowerCase()}`}>{row.severity}</span></td>{onSelect && <td><button className="icon-button"><Icon name="eye" size={16} /></button></td>}
    </tr>)}</tbody>
  </table></div>
}

function Overview({ go }: { go: (page: string) => void }) {
  const cards = [
    ['Total Network Records', '48,294', 'database', '7-day demo dataset', 'blue'],
    ['Attacks Detected', '13,329', 'warning', '27.6% of analyzed records', 'red'],
    ['Normal Traffic', '34,965', 'check', '72.4% of analyzed records', 'green'],
    ['Attack Detection Rate', '87.14%', 'rate', 'Binary model accuracy', 'violet'],
  ] as const
  return <>
    <div className="welcome"><div><DemoTag /><h1>Network Security Overview</h1><p>Monitor analyzed network activity and identify potential security threats.</p></div><button className="primary" onClick={() => go('Test Network Traffic')}><Icon name="flask" />Test traffic</button></div>
    <div className="metrics">{cards.map(([label, value, icon, note, tone]) => <div className={`metric metric-${tone}`} key={label}><div className="metric-top"><span className="metric-icon"><Icon name={icon} /></span><span className="metric-more">•••</span></div><strong>{value}</strong><h3>{label}</h3><p>{note}</p></div>)}</div>
    <div className="dashboard-grid">
      <Panel title="Traffic Distribution" subtitle="Normal vs malicious records" action={<DemoTag />} className="distribution">
        <div className="donut-content"><Donut /><div className="legend-stack"><div><i className="dot blue" /><span>Normal traffic</span><b>34,965</b></div><div><i className="dot red" /><span>Attack traffic</span><b>13,329</b></div><div className="total"><span>Total records</span><b>48,294</b></div></div></div>
      </Panel>
      <Panel title="Network Traffic Overview" subtitle="Analyzed records over the last 7 days" action={<div className="legend"><span><i className="dot blue" />Normal</span><span><i className="dot red" />Attack</span></div>} className="traffic-chart">
        <AreaChart />
      </Panel>
      <Panel title="Attack Category Distribution" subtitle="Detected traffic by predicted category" action={<button className="text-button" onClick={() => go('Traffic Analysis')}>View analysis <Icon name="chevron" size={14} /></button>} className="categories">
        <AttackBars />
      </Panel>
      <Panel title="Recent Detection Activity" subtitle="Latest illustrative classifications" action={<button className="text-button" onClick={() => go('Detection History')}>View all <Icon name="chevron" size={14} /></button>} className="recent">
        <Table rows={detections.slice(0, 5)} />
      </Panel>
    </div>
  </>
}

function FilterBar() {
  return <div className="filter-bar"><div className="field search-small"><Icon name="search" /><input placeholder="Search records..." /></div><select><option>Last 7 days</option><option>Last 30 days</option><option>All time</option></select><select><option>All classifications</option><option>Normal</option><option>Attack</option></select><select><option>All attack categories</option>{attackData.map(a => <option key={a[0]}>{a[0]}</option>)}</select><button className="secondary"><Icon name="filter" />Filters</button></div>
}

function TrafficAnalysis() {
  return <>
    <PageIntro title="Traffic Analysis" text="Explore patterns across the illustrative UNSW-NB15 network traffic dataset." />
    <FilterBar />
    <div className="mini-metrics"><Stat label="Total records" value="48,294" note="Selected period" /><Stat label="Normal traffic" value="72.4%" note="34,965 records" tone="green" /><Stat label="Malicious traffic" value="27.6%" note="13,329 records" tone="red" /><Stat label="Top category" value="Generic" note="3,842 records" tone="violet" /></div>
    <div className="analysis-grid">
      <Panel title="Traffic Trends" subtitle="Record volume by classification" action={<DemoTag />} className="wide"><AreaChart /></Panel>
      <Panel title="Classification Split" subtitle="Share of analyzed records"><div className="donut-content centered"><Donut /><div className="legend-stack compact"><div><i className="dot blue" /><span>Normal</span><b>72.4%</b></div><div><i className="dot red" /><span>Attack</span><b>27.6%</b></div></div></div></Panel>
      <Panel title="Attack Category Frequency" subtitle="Predicted multiclass distribution" className="wide"><AttackBars full /></Panel>
      <Panel title="Category share" subtitle="Relative frequency of attack classes"><RadialCategories /></Panel>
    </div>
  </>
}

function RadialCategories() {
  return <div className="radial-wrap"><div className="radial-chart"><div className="radial-center"><b>13,329</b><span>attacks</span></div></div><div className="radial-legend">{['Generic · 29%', 'Exploits · 22%', 'Fuzzers · 18%', 'Other · 31%'].map((x, i) => <span key={x}><i style={{ background: ['#41baff', '#8b7fff', '#ff6b77', '#294e74'][i] }} />{x}</span>)}</div></div>
}

function PageIntro({ title, text, right }: { title: string; text: string; right?: React.ReactNode }) {
  return <div className="page-intro"><div><DemoTag /><h1>{title}</h1><p>{text}</p></div>{right}</div>
}

function Stat({ label, value, note, tone = 'blue' }: { label: string; value: string; note: string; tone?: string }) {
  return <div className={`stat stat-${tone}`}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
}

function IntrusionDetection() {
  return <>
    <PageIntro title="Intrusion Detection" text="Two-stage machine learning classification with clear model attribution." right={<button className="primary"><Icon name="flask" />Run a new detection</button>} />
    <div className="notice"><Icon name="info" /><div><b>Demonstration result</b><span>This screen shows an illustrative model output, not a live network classification.</span></div></div>
    <div className="pipeline">
      <Panel className="stage-card stage-one">
        <div className="stage-label">Stage 01 · Binary classification</div><div className="stage-title"><span className="model-icon"><Icon name="shield" size={24} /></span><div><h2>Traffic classification</h2><p>Random Forest model</p></div></div>
        <div className="result-orb attack"><Icon name="warning" size={28} /><strong>Attack</strong><span>Malicious traffic predicted</span></div>
        <div className="confidence"><div><span>Prediction confidence</span><b>96.8%</b></div><div className="confidence-track"><i style={{ width: '96.8%' }} /></div></div>
        <div className="model-meta"><span>Model type<b>Random Forest</b></span><span>Test accuracy<b>87.14%</b></span></div>
      </Panel>
      <div className="pipeline-arrow"><span><Icon name="chevron" size={20} /></span><small>Attack detected</small></div>
      <Panel className="stage-card stage-two">
        <div className="stage-label">Stage 02 · Multiclass classification</div><div className="stage-title"><span className="model-icon violet"><Icon name="chart" size={24} /></span><div><h2>Attack categorization</h2><p>Tuned Decision Tree model</p></div></div>
        <div className="category-result"><span>Predicted attack category</span><div><i><Icon name="warning" /></i><strong>Exploits</strong><Badge tone="red">Critical severity</Badge></div><p>Potential exploitation activity identified in the supplied traffic features.</p></div>
        <div className="probabilities">{[['Exploits', 78], ['Generic', 11], ['Fuzzers', 6], ['Other classes', 5]].map(x => <div key={x[0]}><span>{x[0]}</span><i><b style={{ width: `${x[1]}%` }} /></i><strong>{x[1]}%</strong></div>)}</div>
      </Panel>
    </div>
    <Panel title="How the decision pipeline works" subtitle="Multiclass categorization only runs after an Attack prediction">
      <div className="steps">{[['01', 'Traffic features', 'A structured network record is supplied.'], ['02', 'Binary model', 'Random Forest predicts Normal or Attack.'], ['03', 'Conditional routing', 'Normal results stop here; attacks continue.'], ['04', 'Attack category', 'Decision Tree predicts one of nine categories.']].map(x => <div key={x[0]}><b>{x[0]}</b><h4>{x[1]}</h4><p>{x[2]}</p></div>)}</div>
    </Panel>
  </>
}

const groups = [
  ['Basic Connection Information', 'Source/destination ports, duration and service', ['Connection duration', 'Source port', 'Destination port']],
  ['Protocol Information', 'Network protocol, state and service type', ['Protocol', 'Connection state', 'Service']],
  ['Traffic Statistics', 'Byte volume, load and transfer characteristics', ['Source bytes', 'Destination bytes', 'Source load']],
  ['Packet Information', 'Packet counts, sizes and timing', ['Source packets', 'Destination packets', 'Mean packet size']],
  ['Connection Behavior', 'Behavioral and historical connection signals', ['Connection count', 'Same service rate', 'Recent destination count']],
] as const

function TestTraffic() {
  const [mode, setMode] = useState<'upload' | 'manual'>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState(false)
  const [open, setOpen] = useState(0)
  const fileRef = useRef<HTMLInputElement>(null)
  const run = () => { setRunning(true); setResult(false); window.setTimeout(() => { setRunning(false); setResult(true) }, 1300) }
  return <>
    <PageIntro title="Test Network Traffic" text="Evaluate your own network records using the trained demonstration models." />
    <div className="test-layout">
      <div>
        <div className="mode-tabs"><button className={mode === 'upload' ? 'active' : ''} onClick={() => setMode('upload')}><Icon name="upload" />Upload CSV</button><button className={mode === 'manual' ? 'active' : ''} onClick={() => setMode('manual')}><Icon name="flask" />Manual input</button></div>
        {mode === 'upload' ? <Panel className="upload-panel">
          <div className={`drop-zone ${file ? 'has-file' : ''}`} onClick={() => fileRef.current?.click()} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); setFile(e.dataTransfer.files[0] || null); setResult(false) }}>
            <input ref={fileRef} type="file" accept=".csv,text/csv" hidden onChange={e => { setFile(e.target.files?.[0] || null); setResult(false) }} />
            <span className="upload-icon"><Icon name={file ? 'check' : 'upload'} size={28} /></span>
            {file ? <><h3>{file.name}</h3><p>CSV ready for analysis · Estimated 1,248 records</p><Badge tone="green">File validated</Badge></> : <><h3>Drop your network traffic CSV here</h3><p>or click to browse from your computer</p><span className="file-hint">CSV only · Maximum file size 25 MB</span></>}
          </div>
          <div className="upload-help"><Icon name="info" /><span>Use a CSV structured with the UNSW-NB15 feature schema. This prototype does not submit data to a backend.</span></div>
          <button className="primary full-button" disabled={!file || running} onClick={run}>{running ? <><span className="spinner" />Analyzing traffic...</> : <><Icon name="shield" />Analyze Network Traffic</>}</button>
        </Panel> : <Panel className="manual-panel">
          <div className="manual-head"><div><h3>Network traffic features</h3><p>Complete the relevant groups. Advanced model features are intentionally condensed.</p></div><span>0 of 15 fields</span></div>
          <div className="accordions">{groups.map((group, idx) => <div className={`accordion ${open === idx ? 'open' : ''}`} key={group[0]}>
            <button onClick={() => setOpen(open === idx ? -1 : idx)}><span><i><Icon name={['database', 'pulse', 'chart', 'grid', 'history'][idx] as IconName} /></i><span><b>{group[0]}</b><small>{group[1]}</small></span></span><Icon name="chevron" /></button>
            {open === idx && <div className="accordion-body">{group[2].map((label, i) => <label key={label}><span>{label}</span>{label === 'Protocol' || label === 'Connection state' || label === 'Service' ? <select><option>Select value</option><option>TCP</option><option>UDP</option></select> : <input type="number" placeholder={i === 0 ? 'e.g. 0.42' : 'Enter value'} />}</label>)}</div>}
          </div>)}</div>
          <button className="primary full-button" onClick={run}>{running ? <><span className="spinner" />Running detection...</> : <><Icon name="shield" />Run Detection</>}</button>
        </Panel>}
      </div>
      <div>
        <Panel className={`result-card ${result ? 'visible' : ''}`} title="Prediction Results" subtitle={result ? 'Illustrative prototype output' : 'Awaiting network traffic'}>
          {result ? <><div className="result-success"><span><Icon name="warning" size={30} /></span><p>Binary classification</p><h2>Attack detected</h2><Badge tone="red">Exploits · 96.8%</Badge></div>
            <div className="result-details"><div><span>Binary model</span><b>Random Forest</b></div><div><span>Multiclass model</span><b>Tuned Decision Tree</b></div><div><span>Records processed</span><b>{mode === 'upload' ? '1,248' : '1'}</b></div><div><span>Result source</span><b>Demo simulation</b></div></div><div className="disclaimer"><Icon name="info" />This result demonstrates the interface only and was not produced by a connected model.</div></> : <div className="empty-state"><span><Icon name="shield" size={36} /></span><h3>No analysis yet</h3><p>Upload a CSV or enter network traffic features to view classification results.</p></div>}
        </Panel>
        <Panel title="Accepted data" className="accepted"><ul><li><Icon name="check" />UNSW-NB15-aligned CSV structure</li><li><Icon name="check" />One or multiple network records</li><li><Icon name="check" />Numeric and categorical features</li></ul></Panel>
      </div>
    </div>
  </>
}

function Gauge({ value, label, tone = 'blue' }: { value: string; label: string; tone?: string }) {
  return <div className={`gauge gauge-${tone}`}><div className="gauge-ring"><strong>{value}</strong></div><span>{label}</span></div>
}

function Heatmap({ multi = false }: { multi?: boolean }) {
  const vals = multi ? [91, 8, 6, 3, 2, 10, 76, 12, 7, 5, 4, 13, 68, 10, 5, 2, 8, 11, 72, 7, 3, 5, 7, 9, 78] : [96, 4, 11, 89]
  const size = multi ? 5 : 2
  return <div className={`heatmap heatmap-${size}`} style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>{vals.map((v, i) => <span key={i} style={{ backgroundColor: `rgba(55, 174, 255, ${.12 + v / 110})` }}>{v}</span>)}</div>
}

function ModelPerformance() {
  const [tab, setTab] = useState<'binary' | 'multi'>('binary')
  return <>
    <PageIntro title="Model Performance" text="Understand model quality with final held-out test metrics." right={<Badge tone="green">UNSW-NB15 test set</Badge>} />
    <div className="model-tabs"><button className={tab === 'binary' ? 'active' : ''} onClick={() => setTab('binary')}><Icon name="shield" />Binary · Random Forest</button><button className={tab === 'multi' ? 'active' : ''} onClick={() => setTab('multi')}><Icon name="chart" />Multiclass · Tuned Decision Tree</button></div>
    {tab === 'binary' ? <>
      <div className="performance-metrics"><Gauge value="87.14%" label="Accuracy" /><Gauge value="81.80%" label="Precision" tone="violet" /><Gauge value="98.56%" label="Recall" tone="green" /><Gauge value="89.40%" label="F1-score" tone="red" /></div>
      <div className="performance-grid"><Panel title="Confusion matrix" subtitle="Relative test-set classification counts"><div className="matrix-wrap"><div><Heatmap /><div className="matrix-axis">Predicted class →</div></div><div className="matrix-legend"><b>How to read this</b><p>Darker diagonal cells are correct predictions. The high attack recall means the model identifies nearly all malicious records.</p><span><i />Higher concentration</span></div></div></Panel><Panel title="Performance summary" subtitle="Plain-language interpretation"><div className="summary-callout"><Icon name="check" size={24} /><div><b>Strong threat sensitivity</b><p>The binary model finds 98.56% of attacks in the held-out test set, prioritizing threat visibility.</p></div></div><div className="meter-list">{[['Correct overall predictions', 87.14], ['Detected attacks', 98.56], ['Reliable attack predictions', 81.8]].map(x => <div key={x[0]}><span>{x[0]}<b>{x[1]}%</b></span><i><b style={{ width: `${x[1]}%` }} /></i></div>)}</div></Panel></div>
    </> : <>
      <div className="performance-metrics three"><Gauge value="74.00%" label="Accuracy" /><Gauge value="48.56%" label="Macro F1-score" tone="violet" /><Gauge value="76.76%" label="Weighted F1-score" tone="green" /></div>
      <div className="performance-grid"><Panel title="Confusion matrix" subtitle="Condensed category-level view"><div className="matrix-wrap"><div><Heatmap multi /><div className="matrix-axis">Predicted attack category →</div></div><div className="matrix-legend"><b>Category performance</b><p>Performance varies by class. Frequent categories contribute more heavily to weighted F1.</p></div></div></Panel><Panel title="Per-class F1-score" subtitle="Illustrative class-level visualization"><div className="f1-bars">{attackData.map((a, i) => { const vals = [82, 64, 76, 71, 69, 38, 55, 31, 19]; return <div key={a[0]}><span>{a[0]}</span><i><b style={{ width: `${vals[i]}%` }} /></i><strong>{vals[i]}%</strong></div> })}</div></Panel></div>
    </>}
  </>
}

function DetectionHistory() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [selected, setSelected] = useState<typeof detections[number] | null>(null)
  const rows = useMemo(() => detections.filter(x => (status === 'All' || x.status === status) && (x.id.toLowerCase().includes(query.toLowerCase()) || x.category.toLowerCase().includes(query.toLowerCase()))), [query, status])
  return <>
    <PageIntro title="Detection History" text="Search and review illustrative network classification records." right={<button className="secondary"><Icon name="upload" />Export CSV</button>} />
    <Panel className="history-panel">
      <div className="history-tools"><div className="field"><Icon name="search" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by record ID or category..." /></div><select value={status} onChange={e => setStatus(e.target.value)}><option>All</option><option>Normal</option><option>Attack</option></select><select><option>All attack categories</option>{attackData.map(x => <option key={x[0]}>{x[0]}</option>)}</select><select><option>Newest first</option><option>Oldest first</option></select></div>
      {rows.length ? <Table rows={rows} onSelect={setSelected} /> : <div className="empty-state compact"><Icon name="search" size={30} /><h3>No matching records</h3><p>Try adjusting your search or filters.</p></div>}
      <div className="pagination"><span>Showing {rows.length} of 48,294 demo records</span><div><button disabled>‹</button><button className="active">1</button><button>2</button><button>3</button><span>…</span><button>142</button><button>›</button></div></div>
    </Panel>
    {selected && <div className="drawer-backdrop" onClick={() => setSelected(null)}><aside className="detail-drawer" onClick={e => e.stopPropagation()}><button className="drawer-close" onClick={() => setSelected(null)}><Icon name="x" /></button><div className="drawer-icon"><Icon name={selected.status === 'Attack' ? 'warning' : 'check'} size={26} /></div><DemoTag /><h2>Detection details</h2><p className="mono">{selected.id}</p><div className="drawer-status"><Badge tone={selected.status === 'Attack' ? 'red' : 'green'}>{selected.status}</Badge><span className={`severity ${selected.severity.toLowerCase()}`}>{selected.severity}</span></div><div className="drawer-fields">{[['Timestamp', selected.time], ['Attack category', selected.category], ['Confidence', selected.confidence], ['Binary model', 'Random Forest'], ['Multiclass model', selected.status === 'Attack' ? 'Tuned Decision Tree' : 'Not run']].map(x => <div key={x[0]}><span>{x[0]}</span><b>{x[1]}</b></div>)}</div><div className="disclaimer"><Icon name="info" />This is an illustrative history record, not a live network event.</div></aside></div>}
  </>
}

function Toggle({ on, setOn }: { on: boolean; setOn: (v: boolean) => void }) {
  return <button className={`toggle ${on ? 'on' : ''}`} onClick={() => setOn(!on)}><i /></button>
}

function SettingsPage() {
  const [tips, setTips] = useState(true)
  const [compact, setCompact] = useState(false)
  return <>
    <PageIntro title="Settings" text="Manage application preferences and review system information." />
    <div className="settings-grid">
      <Panel title="Application preferences" subtitle="Customize your dashboard experience">
        <div className="setting-row"><div><b>Analysis guidance</b><span>Show model explanations and prototype notices</span></div><Toggle on={tips} setOn={setTips} /></div>
        <div className="setting-row"><div><b>Compact tables</b><span>Display more records in the available space</span></div><Toggle on={compact} setOn={setCompact} /></div>
        <div className="setting-row"><div><b>Default date range</b><span>Applied to analytics and history views</span></div><select><option>Last 7 days</option><option>Last 30 days</option></select></div>
      </Panel>
      <Panel title="Theme preferences" subtitle="Interface appearance">
        <div className="themes"><button className="active"><span className="theme-preview dark" /><b><Icon name="moon" />Nexus dark</b><small>Current theme</small></button><button disabled><span className="theme-preview light" /><b>Light theme</b><small>Coming soon</small></button></div>
      </Panel>
      <Panel title="Model information" subtitle="Models used by the classification pipeline">
        <div className="info-cards"><div><span><Icon name="shield" /></span><div><b>Random Forest</b><small>Binary classification · Normal or Attack</small></div><Badge tone="green">Active</Badge></div><div><span><Icon name="chart" /></span><div><b>Tuned Decision Tree</b><small>Multiclass · Nine attack categories</small></div><Badge tone="green">Active</Badge></div></div>
      </Panel>
      <Panel title="Dataset information" subtitle="Training and evaluation data">
        <div className="dataset-card"><span><Icon name="database" size={28} /></span><div><h3>UNSW-NB15</h3><p>A network intrusion dataset containing normal activity and nine families of synthetic attack traffic, used to train and evaluate the demonstration machine learning models.</p><div><Badge tone="blue">9 attack categories</Badge><Badge tone="violet">194 source features</Badge></div></div></div>
      </Panel>
      <Panel title="About NEXUS NIDS" className="about-panel">
        <div className="about"><Logo /><div><h3>Intelligent network security classification</h3><p>NEXUS NIDS is a machine learning-based academic network intrusion detection interface. It classifies supplied network records; it does not capture live packets or connect to network infrastructure.</p><span>Prototype version 1.0.0</span></div></div>
      </Panel>
    </div>
  </>
}

function Logo() {
  return <div className="brand-mark"><svg viewBox="0 0 40 44" fill="none"><path d="M20 2 36 8v12c0 11-6.6 18-16 22C10.6 38 4 31 4 20V8L20 2Z" stroke="currentColor" strokeWidth="2" /><path d="m11 16 9-6 9 6v10l-9 7-9-7V16Z" stroke="currentColor" strokeWidth="2" /><circle cx="20" cy="21" r="3" fill="currentColor" /></svg></div>
}

export default function App() {
  const [page, setPage] = useState('Overview')
  const [sidebar, setSidebar] = useState(false)
  const Current = page === 'Overview' ? Overview : page === 'Traffic Analysis' ? TrafficAnalysis : page === 'Intrusion Detection' ? IntrusionDetection : page === 'Test Network Traffic' ? TestTraffic : page === 'Model Performance' ? ModelPerformance : page === 'Detection History' ? DetectionHistory : SettingsPage
  const go = (p: string) => { setPage(p); setSidebar(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="app-shell">
    {sidebar && <div className="mobile-overlay" onClick={() => setSidebar(false)} />}
    <aside className={`sidebar ${sidebar ? 'mobile-open' : ''}`}>
      <div className="brand"><Logo /><div><strong>NEXUS</strong><span>NIDS</span><small>AI SECURITY PLATFORM</small></div></div>
      <div className="nav-label">MONITORING</div><nav>{nav.slice(0, 6).map(([label, icon]) => <button key={label} className={page === label ? 'active' : ''} onClick={() => go(label)}><Icon name={icon} /><span>{label}</span>{label === 'Detection History' && <b>8</b>}</button>)}</nav>
      <div className="nav-label preferences">PREFERENCES</div><nav>{nav.slice(6).map(([label, icon]) => <button key={label} className={page === label ? 'active' : ''} onClick={() => go(label)}><Icon name={icon} /><span>{label}</span></button>)}</nav>
      <div className="sidebar-bottom"><div className="system-status"><span className="status-pulse" /><div><b>System operational</b><small>Models ready · Demo mode</small></div></div><div className="profile"><div className="avatar">AM</div><div><b>Alex Morgan</b><span>Security Analyst</span></div><button>•••</button></div></div>
    </aside>
    <div className="main-shell">
      <header className="topbar"><div className="top-title"><button className="menu-button" onClick={() => setSidebar(true)}><Icon name="menu" /></button><div><span>Dashboard <b>/</b></span><strong>{page}</strong></div></div><div className="top-actions"><div className="global-search"><Icon name="search" /><input placeholder="Search records, attacks..." /><kbd>⌘ K</kbd></div><button className="date-button"><Icon name="calendar" /><span>May 12 – May 18, 2025</span></button><button className="notification"><Icon name="bell" /><i /></button><div className="top-avatar">AM</div></div></header>
      <main><Current {...(page === 'Overview' ? { go } : {})} /></main>
    </div>
  </div>
}
