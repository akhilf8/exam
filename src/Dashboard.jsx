import { useEffect, useState } from 'react'
import { Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Boxes, Building2, Check, ChevronDown, ChevronRight, ClipboardList, Download, Factory, Gauge, LayoutDashboard, LifeBuoy, PackageCheck, Plus, Search, ShieldCheck, Truck, Wrench, X } from 'lucide-react'
import './portal.css'

const demo = {
  customers: [{ id: 1, name: 'Apex Mobility' }, { id: 2, name: 'Northstar Energy' }, { id: 3, name: 'Meridian Controls' }],
  programs: [
    { id: 1, code: 'PRG-2401', name: 'Orion EV Drive Unit', customer_id: 1, customer: 'Apex Mobility', phase: 'Production launch', health: 'Green', completion: 82, due: 'Jun 28, 2025', milestones: '7 / 9' },
    { id: 2, code: 'PRG-2408', name: 'Atlas Inverter Gen 3', customer_id: 1, customer: 'Apex Mobility', phase: 'Process validation', health: 'Yellow', completion: 64, due: 'Jul 12, 2025', milestones: '5 / 8' },
    { id: 3, code: 'PRG-2319', name: 'GridLink Converter', customer_id: 2, customer: 'Northstar Energy', phase: 'Sustaining', health: 'Green', completion: 91, due: 'Jun 20, 2025', milestones: '10 / 11' },
    { id: 4, code: 'PRG-2412', name: 'Helios Battery BMS', customer_id: 2, customer: 'Northstar Energy', phase: 'Pilot build', health: 'Red', completion: 43, due: 'Aug 05, 2025', milestones: '3 / 7' },
    { id: 5, code: 'PRG-2405', name: 'Vector Servo Platform', customer_id: 3, customer: 'Meridian Controls', phase: 'Production launch', health: 'Green', completion: 76, due: 'Jul 02, 2025', milestones: '6 / 8' },
  ],
  work_orders: [
    { id: 1, number: 'WO-80421', program_id: 1, customer_id: 1, line: 'Final assembly · Line 04', quantity: 240, completed: 192, status: 'In progress' },
    { id: 2, number: 'WO-80418', program_id: 1, customer_id: 1, line: 'Stator winding · Line 02', quantity: 180, completed: 180, status: 'Complete' },
    { id: 3, number: 'WO-80502', program_id: 2, customer_id: 1, line: 'Power module · Line 01', quantity: 120, completed: 72, status: 'At risk' },
    { id: 4, number: 'WO-80378', program_id: 3, customer_id: 2, line: 'Pack-out · Line 03', quantity: 96, completed: 96, status: 'Complete' },
    { id: 5, number: 'WO-80544', program_id: 4, customer_id: 2, line: 'PCB assembly · Line 05', quantity: 160, completed: 48, status: 'At risk' },
    { id: 6, number: 'WO-80561', program_id: 5, customer_id: 3, line: 'Calibration · Line 02', quantity: 84, completed: 60, status: 'In progress' },
  ],
  supply_chain: [
    { id: 1, po: 'PO-44681', part: 'IGBT power module', supplier: 'Infineon Technologies', customer_id: 1, program: 'Atlas Inverter Gen 3', quantity: 800, eta: 'Jun 20, 2025', status: 'At risk', tracking: 'DHL · 7329401821' },
    { id: 2, po: 'PO-44675', part: 'Resolver sensor, 12-bit', supplier: 'TE Connectivity', customer_id: 1, program: 'Orion EV Drive Unit', quantity: 420, eta: 'Jun 19, 2025', status: 'In transit', tracking: 'UPS · 1Z58A492' },
    { id: 3, po: 'PO-44654', part: 'Copper busbar set', supplier: 'Wieland Electric', customer_id: 2, program: 'Helios Battery BMS', quantity: 1200, eta: 'Jun 24, 2025', status: 'Ordered', tracking: 'Pending dispatch' },
    { id: 4, po: 'PO-44649', part: 'DC link capacitor', supplier: 'TDK Corporation', customer_id: 2, program: 'GridLink Converter', quantity: 250, eta: 'Jun 18, 2025', status: 'Received', tracking: 'Received · Dock 2' },
    { id: 5, po: 'PO-44632', part: 'Precision encoder', supplier: 'SICK AG', customer_id: 3, program: 'Vector Servo Platform', quantity: 96, eta: 'Jun 21, 2025', status: 'In transit', tracking: 'FedEx · 28461307' },
  ],
  after_sales: [
    { id: 1, case: 'RMA-24138', product: 'Orion EV Drive Unit', serial: 'ODU-24-00821', customer_id: 1, reason: 'Intermittent resolver fault', opened: 'Jun 16, 2025', status: 'Under analysis', warranty: 'In warranty', owner: 'K. Nguyen' },
    { id: 2, case: 'RMA-24135', product: 'Atlas Inverter Gen 3', serial: 'AT3-24-00291', customer_id: 1, reason: 'Thermal derating', opened: 'Jun 13, 2025', status: 'Awaiting parts', warranty: 'In warranty', owner: 'D. Park' },
    { id: 3, case: 'RMA-24129', product: 'GridLink Converter', serial: 'GLC-23-01002', customer_id: 2, reason: 'Display communication loss', opened: 'Jun 10, 2025', status: 'Replacement shipped', warranty: 'In warranty', owner: 'P. Singh' },
    { id: 4, case: 'RMA-24124', product: 'Helios Battery BMS', serial: 'HBM-24-00178', customer_id: 2, reason: 'Cell imbalance alert', opened: 'Jun 07, 2025', status: 'Under analysis', warranty: 'Review required', owner: 'K. Nguyen' },
    { id: 5, case: 'RMA-24118', product: 'Vector Servo Platform', serial: 'VSP-23-01933', customer_id: 3, reason: 'Position drift at low speed', opened: 'Jun 03, 2025', status: 'Closed', warranty: 'Out of warranty', owner: 'L. Weber' },
  ],
  issues: [
    { id: 1, code: 'NCR-1084', title: 'Resolver signal out of tolerance', type: 'NCR', severity: 'Major', status: 'CAPA in progress', customer_id: 1, program: 'Orion EV Drive Unit', owner: 'M. Chen', opened: 'Jun 17, 2025' },
    { id: 2, code: 'CAPA-0421', title: 'Torque traceability gap', type: 'CAPA', severity: 'Minor', status: 'Effectiveness review', customer_id: 1, program: 'Atlas Inverter Gen 3', owner: 'R. Patel', opened: 'Jun 14, 2025' },
    { id: 3, code: 'NCR-1079', title: 'Solder void above acceptance limit', type: 'NCR', severity: 'Major', status: 'Containment', customer_id: 2, program: 'Helios Battery BMS', owner: 'S. Okafor', opened: 'Jun 12, 2025' },
    { id: 4, code: 'CAPA-0414', title: 'Supplier label format mismatch', type: 'CAPA', severity: 'Minor', status: 'Closed', customer_id: 3, program: 'Vector Servo Platform', owner: 'A. Fischer', opened: 'Jun 09, 2025' },
  ],
  quality: { weekly: [96.1, 96.8, 95.7, 97.4, 97.1, 98.2, 97.8, 98.6, 98.1, 98.8, 98.4, 99.1], labels: ['W18', 'W19', 'W20', 'W21', 'W22', 'W23', 'W24', 'W25', 'W26', 'W27', 'W28', 'W29'], pareto: [{ label: 'Solder void', count: 32, color: 'var(--coral)' }, { label: 'Dimensional', count: 21, color: 'var(--amber)' }, { label: 'Electrical test', count: 16, color: 'var(--blue)' }, { label: 'Cosmetic', count: 11, color: 'var(--green)' }, { label: 'Other', count: 8, color: 'var(--ink-3)' }] },
}

const navigation = [{ id: 'overview', label: 'Overview', icon: LayoutDashboard }, { id: 'programs', label: 'Programs & projects', icon: ClipboardList }, { id: 'production', label: 'Production & quality', icon: Gauge }, { id: 'supply', label: 'Supply chain', icon: Truck }, { id: 'aftersales', label: 'After-sales', icon: LifeBuoy }, { id: 'issues', label: 'NCR & CAPA', icon: ShieldCheck }]

function Status({ value }) {
  const tone = /green|complete|received|closed|in warranty/i.test(value) ? 'green' : /yellow|risk|analysis|required|transit|progress|parts|containment|ordered/i.test(value) ? 'amber' : /red|major|overdue/i.test(value) ? 'coral' : 'neutral'
  return <span className={`status status-${tone}`}><i />{value}</span>
}

function Trend({ value, down = false }) {
  const Icon = down ? ArrowDownRight : ArrowUpRight
  return <span className={`trend ${down ? 'trend-down' : ''}`}><Icon size={13} />{value}</span>
}

function QualityChart({ quality }) {
  const values = quality?.weekly || demo.quality.weekly
  const labels = quality?.labels || demo.quality.labels
  const x = (index) => 12 + index * 636 / (values.length - 1)
  const y = (value) => 178 - (value - 94) * 28
  return <div className="chart-wrap"><svg viewBox="0 0 660 190" className="quality-chart" role="img" aria-label="First-pass yield control chart">{[95, 97, 99].map((tick) => <g key={tick}><line x1="12" x2="648" y1={y(tick)} y2={y(tick)} className="chart-grid" /><text x="0" y={y(tick) - 5} className="chart-tick">{tick}%</text></g>)}<line x1="12" x2="648" y1={y(96)} y2={y(96)} className="chart-target" /><polyline points={values.map((value, index) => `${x(index)},${y(value)}`).join(' ')} className="chart-line" />{values.map((value, index) => <circle key={labels[index]} cx={x(index)} cy={y(value)} r="3.5" className="chart-dot"><title>{labels[index]}: {value}%</title></circle>)}{labels.map((label, index) => <text key={label} x={x(index)} y="189" textAnchor="middle" className="chart-label">{label}</text>)}</svg></div>
}

function Kpi({ label, value, note, change, down, icon: Icon, accent }) {
  const TrendIcon = down ? ArrowDownRight : ArrowUpRight
  return <article className="kpi"><div className={`kpi-icon ${accent}`}><Icon size={17} /></div><div className="kpi-label">{label}</div><div className="kpi-value">{value}</div><div className="kpi-foot"><span>{note}</span><b className={`trend ${down ? 'trend-down' : ''}`}><TrendIcon size={13} />{change}</b></div></article>
}

function App() {
  const [data, setData] = useState(demo)
  const [role, setRole] = useState('Internal User')
  const [customerId, setCustomerId] = useState('all')
  const [page, setPage] = useState('overview')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All status')
  const [expanded, setExpanded] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [notice, setNotice] = useState('')
  const [apiState, setApiState] = useState('loading')

  useEffect(() => {
    let active = true
    const query = customerId === 'all' ? '' : `?customer_id=${customerId}`
    fetch(`http://localhost:8000/api/dashboard${query}`).then((response) => { if (!response.ok) throw new Error('API unavailable'); return response.json() }).then((payload) => { if (active) { setData(payload); setApiState('connected') } }).catch(() => { if (active) setApiState('demo') })
    return () => { active = false }
  }, [customerId])

  const customers = data.customers || demo.customers
  const scoped = (rows = []) => rows.filter((row) => customerId === 'all' || String(row.customer_id) === String(customerId))
  const programs = scoped(data.programs)
  const orders = scoped(data.work_orders)
  const issues = scoped(data.issues)
  const supply = scoped(data.supply_chain)
  const returns = scoped(data.after_sales)
  const currentCustomer = customers.find((item) => String(item.id) === String(customerId))
  const activeNavigation = navigation.find((item) => item.id === page)
  const title = activeNavigation?.label || 'Overview'
  const q = search.trim().toLowerCase()
  const matchingPrograms = programs.filter((row) => `${row.name} ${row.customer} ${row.code}`.toLowerCase().includes(q))
  const matchingSupply = supply.filter((row) => `${row.po} ${row.part} ${row.supplier} ${row.program}`.toLowerCase().includes(q) && (statusFilter === 'All status' || row.status === statusFilter))
  const matchingReturns = returns.filter((row) => `${row.case} ${row.product} ${row.serial} ${row.reason}`.toLowerCase().includes(q) && (statusFilter === 'All status' || row.status === statusFilter))

  function chooseRole(nextRole) {
    setRole(nextRole)
    setCustomerId(nextRole === 'Customer' ? String(customers[0].id) : 'all')
  }

  function exportCsv() {
    const rows = page === 'supply' ? matchingSupply : page === 'aftersales' ? matchingReturns : matchingPrograms
    const headers = rows.length ? Object.keys(rows[0]) : []
    const csv = [headers.join(','), ...rows.map((row) => headers.map((header) => `"${String(row[header] ?? '').replaceAll('"', '""')}"`).join(','))].join('\r\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = `factoryiq-${page}-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  async function submitIssue(event) {
    event.preventDefault()
    const formValues = Object.fromEntries(new FormData(event.currentTarget).entries())
    const selectedProgram = programs.find((program) => program.name === formValues.program)
    const issue = { ...formValues, customer_id: Number(customerId === 'all' ? selectedProgram?.customer_id ?? customers[0].id : customerId), type: 'NCR', status: 'Open' }
    try {
      const response = await fetch('http://localhost:8000/api/issues', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(issue) })
      if (!response.ok) throw new Error('Could not save')
      const saved = await response.json()
      setData((current) => ({ ...current, issues: [saved, ...current.issues] }))
      setApiState('connected')
    } catch {
      setData((current) => ({ ...current, issues: [{ ...issue, id: Date.now(), code: `NCR-${Date.now().toString().slice(-4)}`, opened: 'Today' }, ...current.issues] }))
    }
    setShowForm(false)
    setNotice('Issue logged successfully')
    window.setTimeout(() => setNotice(''), 2800)
  }

  const showProduction = page === 'overview' || page === 'production'
  const showPrograms = page === 'overview' || page === 'programs'

  return <div className="app-shell"><aside className="sidebar">
    <a className="brand" href="#overview" onClick={() => setPage('overview')}><span className="brand-mark"><Factory size={19} /></span><span className="brand-word">NEXGILE<span>FACTORYIQ</span></span></a>
    <div className="workspace-label">WORKSPACE</div><div className="plant-select"><span className="plant-glyph"><Building2 size={15} /></span><span><b>Enterprise</b><small>Manufacturing</small></span><ChevronDown size={14} /></div>
    <div className="nav-caption">OPERATIONS</div><nav className="side-nav" aria-label="Main navigation">{navigation.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item ${page === id ? 'selected' : ''}`} onClick={() => setPage(id)}><Icon size={17} /><span>{label}</span>{id === 'programs' && <span className="nav-count">{programs.length}</span>}{id === 'issues' && <span className="nav-count issue-count">{issues.filter((issue) => issue.status !== 'Closed').length}</span>}</button>)}</nav>
    <div className="sidebar-bottom"><div className="support-note"><span>?</span><div><b>Need a hand?</b><small>Talk to your program team</small></div><ChevronRight size={14} /></div><button className="profile"><span className="avatar">JD</span><span className="profile-copy"><b>Jordan Davis</b><small>{role === 'Customer' ? 'Customer partner' : 'Program manager'}</small></span></button></div>
  </aside>

  <main className="main-area"><header className="topbar"><div className="breadcrumbs"><span>FactoryIQ</span><ChevronRight size={14} /><b>{title}</b></div><div className="top-actions"><div className="role-switch" role="group" aria-label="View as"><span>View as</span><button className={role === 'Customer' ? 'active' : ''} onClick={() => chooseRole('Customer')}>Customer</button><button className={role === 'Internal User' ? 'active' : ''} onClick={() => chooseRole('Internal User')}>Internal</button></div><span className={`connection ${apiState}`}><i />{apiState === 'connected' ? 'Live data' : apiState === 'loading' ? 'Connecting' : 'Demo data'}</span><button className="icon-button" aria-label="Export current view as CSV" title="Export current view as CSV" onClick={exportCsv}><Download size={16} /></button></div></header>
    <div className="page-content"><section className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" />MANUFACTURING EXCELLENCE</div><h1>{page === 'overview' ? 'Operations overview' : title}</h1><p>{page === 'overview' ? 'A clear view of program health, production performance, and quality.' : `Monitor ${title.toLowerCase()} across your manufacturing programs.`}</p></div><div className="heading-tools"><label className="customer-select"><Building2 size={15} /><select aria-label="Filter by customer" value={customerId} disabled={role === 'Customer'} onChange={(event) => setCustomerId(event.target.value)}><option value="all">All customers</option>{customers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select><ChevronDown size={14} /></label><button className="button button-primary" onClick={() => { setPage('issues'); setShowForm(true) }}><Plus size={16} />Log an issue</button></div></section>

    {showProduction && <><section className="kpi-grid"><Kpi label="Work in progress" value={customerId === 'all' ? '1,284' : '426'} note="Across active work orders" change="8.2%" icon={Boxes} accent="accent-blue" /><Kpi label="First-pass yield" value="98.4%" note="Target ≥ 97.0%" change="1.6 pts" icon={Gauge} accent="accent-green" /><Kpi label="Rework rate" value="1.8%" note="Rolling 30 days" change="0.4 pts" down icon={Wrench} accent="accent-amber" /><Kpi label="Open quality issues" value={String(issues.filter((issue) => issue.status !== 'Closed').length + 18)} note="4 require attention" change="3 new" down icon={AlertTriangle} accent="accent-coral" /></section>
    <section className="analytics-grid"><article className="panel spc-panel"><div className="panel-heading"><div><div className="section-kicker">PROCESS PERFORMANCE</div><h2>First-pass yield</h2></div><div className="chart-legend"><span><i className="legend-dot blue-dot" />Actual</span><span><i className="legend-line" />Target 96%</span><select aria-label="Chart timeframe"><option>Last 12 weeks</option><option>Last 6 weeks</option></select></div></div><div className="chart-summary"><b>98.4%</b><span>weekly average</span><Trend value="+1.6 pts" /></div><QualityChart quality={data.quality} /><div className="chart-foot"><span><Activity size={14} />Process stable</span><span>Updated 08:42 today</span></div></article>
    <article className="panel pareto-panel"><div className="panel-heading"><div><div className="section-kicker">QUALITY SIGNALS</div><h2>Defect Pareto</h2></div><button className="text-action" onClick={() => setPage('issues')}>View issues <ChevronRight size={14} /></button></div><div className="pareto-total"><b>88</b><span>defects this month</span></div><div className="pareto-list">{(data.quality?.pareto || demo.quality.pareto).map((item, index) => <div className="pareto-row" key={item.label}><span className="pareto-rank">0{index + 1}</span><span className="pareto-name">{item.label}</span><span className="pareto-bar"><i style={{ width: `${item.count / Math.max(...(data.quality?.pareto || demo.quality.pareto).map((entry) => entry.count)) * 100}%`, background: item.color }} /></span><b>{item.count}</b></div>)}</div><div className="pareto-callout"><span className="callout-mark"><AlertTriangle size={15} /></span><span><b>Top contributor</b><small>Solder voids account for 36% of defects</small></span></div></article></section></>}

    {showPrograms && <section className="panel programs-panel"><div className="panel-heading table-heading"><div><div className="section-kicker">PROGRAM DELIVERY</div><h2>Program health</h2></div><label className="search-box"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search programs" /></label></div><div className="table-scroll"><table><thead><tr><th>PROGRAM</th><th>CUSTOMER</th><th>PHASE</th><th>HEALTH</th><th>COMPLETION</th><th>MILESTONES</th><th>NEXT GATE</th></tr></thead><tbody>{matchingPrograms.map((program) => <><tr className="program-row" key={program.id} onClick={() => setExpanded(expanded === program.id ? null : program.id)}><td><span className="program-id">{program.code}</span><b>{program.name}</b></td><td>{program.customer}</td><td>{program.phase}</td><td><Status value={program.health} /></td><td><span className="progress-cell"><span className="progress-track"><i style={{ width: `${program.completion}%` }} /></span><b>{program.completion}%</b></span></td><td>{program.milestones}</td><td>{program.due}<ChevronRight size={14} /></td></tr>{expanded === program.id && <tr key={`${program.id}-detail`} className="detail-row"><td colSpan="7"><div className="detail-content"><b><PackageCheck size={15} />Work orders · {program.name}</b><div>{orders.filter((order) => order.program_id === program.id).map((order) => <span className="work-order-chip" key={order.id}><b>{order.number}</b><Status value={order.status} /><small>{order.completed}/{order.quantity} units · {order.line}</small></span>)}</div></div></td></tr>}</>)}</tbody></table></div><div className="table-footer"><span>Showing <b>{matchingPrograms.length}</b> of {programs.length} programs</span><button className="text-action" onClick={() => setPage('programs')}>Open project tracker <ChevronRight size={14} /></button></div></section>}

    {page === 'production' && <section className="panel issue-panel"><div className="panel-heading"><div><div className="section-kicker">CORRECTIVE ACTIONS</div><h2>Recent NCR / CAPA</h2></div><button className="button button-secondary" onClick={() => setShowForm(true)}><Plus size={15} />Log issue</button></div><IssuesTable issues={issues} /></section>}
    {(page === 'supply' || page === 'aftersales') && <RecordsPanel type={page} rows={page === 'supply' ? matchingSupply : matchingReturns} count={page === 'supply' ? supply.length : returns.length} search={search} setSearch={setSearch} statusFilter={statusFilter} setStatusFilter={setStatusFilter} customer={currentCustomer} onExport={exportCsv} onNavigate={setPage} />}
    {page === 'issues' && <section className="panel issue-panel"><div className="panel-heading"><div><div className="section-kicker">NON-CONFORMANCE & PREVENTION</div><h2>Issue register</h2></div><button className="button button-primary" onClick={() => setShowForm(true)}><Plus size={16} />Log an issue</button></div><IssuesTable issues={issues} /></section>}
    <footer className="page-footer"><span>© 2025 Nexgile Manufacturing Systems</span><span><i />FactoryIQ <b>·</b> {apiState === 'connected' ? 'Connected to operations API' : 'Sample operations dataset'}</span></footer></div>
  </main>
  {showForm && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowForm(false) }}><section className="issue-modal" role="dialog" aria-modal="true" aria-labelledby="issue-title"><div className="modal-heading"><div><div className="section-kicker">QUALITY MANAGEMENT</div><h2 id="issue-title">Log a non-conformance</h2></div><button className="icon-button" aria-label="Close" onClick={() => setShowForm(false)}><X size={18} /></button></div><p className="modal-intro">Capture the issue details and route it to the responsible program team.</p><form onSubmit={submitIssue}><label>Issue title<input required name="title" placeholder="Describe the non-conformance" /></label><div className="form-two"><label>Program<select name="program" required defaultValue=""><option value="" disabled>Select program</option>{programs.map((program) => <option key={program.id}>{program.name}</option>)}</select></label><label>Severity<select name="severity"><option>Minor</option><option>Major</option><option>Critical</option></select></label></div><label>Owner<input name="owner" required placeholder="Responsible owner" /></label><label>Containment / details<textarea name="details" rows="3" placeholder="What was observed? What immediate action was taken?" /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15} />Create issue</button></div></form></section></div>}
  {notice && <div className="toast"><Check size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={14} /></button></div>}
  </div>
}

function IssuesTable({ issues }) {
  return <div className="table-scroll"><table><thead><tr><th>ISSUE</th><th>TYPE</th><th>PROGRAM</th><th>SEVERITY</th><th>STATUS</th><th>OWNER</th><th>OPENED</th></tr></thead><tbody>{issues.map((issue) => <tr key={issue.id}><td><b>{issue.code}</b><small className="sub-cell">{issue.title}</small></td><td>{issue.type}</td><td>{issue.program}</td><td><Status value={issue.severity} /></td><td><Status value={issue.status} /></td><td>{issue.owner}</td><td>{issue.opened}</td></tr>)}</tbody></table></div>
}

function RecordsPanel({ type, rows, count, search, setSearch, statusFilter, setStatusFilter, customer, onExport, onNavigate }) {
  const supply = type === 'supply'
  const options = supply ? ['All status', 'Ordered', 'In transit', 'At risk', 'Received'] : ['All status', 'Under analysis', 'Awaiting parts', 'Replacement shipped', 'Closed']
  return <section className="panel records-panel"><div className="tabs"><button className={supply ? 'tab-active' : ''} onClick={() => onNavigate('supply')}><Truck size={15} />Inbound materials <span>5</span></button><button className={!supply ? 'tab-active' : ''} onClick={() => onNavigate('aftersales')}><LifeBuoy size={15} />RMA & warranty <span>5</span></button></div><div className="record-toolbar"><label className="search-box"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={supply ? 'Search PO, part, supplier…' : 'Search case, product, serial…'} /></label><label className="filter-select"><span>Status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={14} /></label></div><div className="table-scroll"><table>{supply ? <><thead><tr><th>PURCHASE ORDER</th><th>PART / SUPPLIER</th><th>PROGRAM</th><th>QUANTITY</th><th>ETA</th><th>STATUS</th><th>TRACKING</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id}><td><b>{row.po}</b></td><td><b>{row.part}</b><small className="sub-cell">{row.supplier}</small></td><td>{row.program}</td><td>{row.quantity.toLocaleString()} units</td><td>{row.eta}</td><td><Status value={row.status} /></td><td>{row.tracking}</td></tr>)}</tbody></> : <><thead><tr><th>CASE</th><th>PRODUCT / SERIAL</th><th>ISSUE REPORTED</th><th>OPENED</th><th>WARRANTY</th><th>STATUS</th><th>OWNER</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id}><td><b>{row.case}</b></td><td><b>{row.product}</b><small className="sub-cell">{row.serial}</small></td><td>{row.reason}</td><td>{row.opened}</td><td><Status value={row.warranty} /></td><td><Status value={row.status} /></td><td>{row.owner}</td></tr>)}</tbody></>}</table></div><div className="table-footer"><span>{rows.length} shown · {count} total · {customer?.name || 'All customers'}</span><button className="text-action" onClick={onExport}><Download size={14} />Export CSV</button></div></section>
}

export default App