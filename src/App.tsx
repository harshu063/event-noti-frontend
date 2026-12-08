import { useMemo, useState } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, BellRing, Boxes, ChevronDown, CircleHelp, Command, CreditCard, Ellipsis, FileClock, LayoutDashboard, ListFilter, MoreHorizontal, PackageCheck, PanelLeftClose, Plus, RefreshCw, Search, Send, Settings2, ShieldCheck, Sparkles, TriangleAlert, UsersRound, Webhook } from 'lucide-react'
import './App.css'
import { CatalogPage } from './CatalogPage'
import { SessionControl } from './SessionControl'

type View = 'Overview' | 'Catalog' | 'Orders' | 'Payments' | 'Notifications'

const nav = [
  { label: 'Overview', icon: LayoutDashboard }, { label: 'Catalog', icon: Boxes },
  { label: 'Orders', icon: PackageCheck }, { label: 'Payments', icon: CreditCard },
  { label: 'Notifications', icon: BellRing },
]
const orders = [
  { id: '#48291', customer: 'Ari Shah', channel: 'Webhook', value: '₹12,400', status: 'Paid', tone: 'good', time: '2m ago' },
  { id: '#48290', customer: 'Nora Lewis', channel: 'Email', value: '₹8,960', status: 'Pending', tone: 'pending', time: '11m ago' },
  { id: '#48289', customer: 'Dylan Brooks', channel: 'Push', value: '₹4,750', status: 'Paid', tone: 'good', time: '23m ago' },
  { id: '#48288', customer: 'May Chen', channel: 'Webhook', value: '₹19,820', status: 'Needs review', tone: 'alert', time: '36m ago' },
]
const deliveries = [
  { type: 'payment.succeeded.v1', target: 'Order #48291', time: 'just now', result: 'Delivered', tone: 'good' },
  { type: 'order.confirmed.v1', target: 'Nora Lewis', time: '4 min ago', result: 'Queued', tone: 'pending' },
  { type: 'catalog.low-stock.v1', target: 'Warehouse team', time: '12 min ago', result: 'Delivered', tone: 'good' },
]

function Metric({ label, value, delta, detail, up = true }: { label: string; value: string; delta: string; detail: string; up?: boolean }) {
  return <article className="metric-card"><div className="metric-heading"><span>{label}</span><button className="icon-button" aria-label={`More about ${label}`}><MoreHorizontal size={18} /></button></div><strong>{value}</strong><p className={up ? 'trend up' : 'trend down'}>{up ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}{delta}<span>{detail}</span></p></article>
}
function Status({ tone, children }: { tone: string; children: string }) { return <span className={`status ${tone}`}><i />{children}</span> }

function App() {
  const [view, setView] = useState<View>('Overview')
  const [toast, setToast] = useState('')
  const [compact, setCompact] = useState(false)
  const [search, setSearch] = useState('')
  const visibleOrders = useMemo(() => orders.filter((order) => order.customer.toLowerCase().includes(search.toLowerCase()) || order.id.includes(search)), [search])
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2600) }

  return <div className={compact ? 'app-shell compact' : 'app-shell'}>
    <a className="skip-link" href="#workspace">Skip to workspace</a>
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="brand"><span className="brand-mark"><Sparkles size={18} /></span><span className="brand-name">signal<span>lane</span></span></div>
      <div className="workspace-switcher"><span className="workspace-avatar">FC</span><span><b>Fable Commerce</b><small>Demo workspace</small></span><ChevronDown size={16} /></div>
      <nav>{nav.map(({ label, icon: Icon }) => <button key={label} className={view === label ? 'nav-item active' : 'nav-item'} onClick={() => setView(label as View)}><Icon size={18} /><span>{label}</span>{label === 'Notifications' && <em>3</em>}</button>)}</nav>
      <div className="nav-label">Manage</div><nav><button className="nav-item"><Webhook size={18} /><span>Integrations</span></button><button className="nav-item"><UsersRound size={18} /><span>Team</span></button><button className="nav-item"><Settings2 size={18} /><span>Settings</span></button></nav>
      <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={18} /><div><b>Need a hand?</b><span>See the operator guide</span></div></div><div className="profile"><span className="avatar">SL</span><span><b>Signal Lane</b><small>Operations console</small></span></div></div>
    </aside>
    <main id="workspace" className="workspace">
      <header className="topbar"><div className="crumbs"><button className="icon-button mobile-menu" onClick={() => setCompact(!compact)} aria-label="Toggle navigation"><PanelLeftClose size={19} /></button><span>Operations</span><b>/</b><strong>{view}</strong></div><div className="top-actions"><button className="command-search" onClick={() => notify('Command palette is coming next.')}><Search size={16} /><span>Search anything</span><kbd><Command size={11} />K</kbd></button><button className="icon-button" aria-label="Activity"><Activity size={19} /></button><button className="icon-button notification-button" aria-label="Notifications"><BellRing size={19} /><i /></button><button className="date-button"><FileClock size={16} />Last 30 days<ChevronDown size={15} /></button><SessionControl /></div></header>
      <div className="page-content">
        {view === 'Catalog' ? <CatalogPage /> : <div className="overview-content">
        <section className="page-heading"><div><p className="eyebrow">OPERATIONS PREVIEW</p><h1>Good morning, Alex <span>✦</span></h1><p className="subcopy">Sample data shows how the future operations workspace will feel.</p></div><div className="heading-actions"><button className="button secondary" onClick={() => notify('Report export is not connected yet.')}>Export report</button><button className="button primary" onClick={() => notify('Notification creation is not connected yet.')}><Plus size={17} />New notification</button></div></section>
        <section className="metric-grid" aria-label="Operational metrics"><Metric label="Gross volume" value="₹4.82L" delta="12.6%" detail="vs last period" /><Metric label="Paid orders" value="1,284" delta="8.2%" detail="vs last period" /><Metric label="Delivery success" value="99.42%" delta="0.8%" detail="vs last period" /><Metric label="Needs attention" value="07" delta="2 new" detail="since yesterday" up={false} /></section>
        <section className="dashboard-grid">
          <article className="panel volume-panel"><div className="panel-heading"><div><h2>Volume, with confidence</h2><p>Settled order value and payment completion.</p></div><button className="quiet-control">Revenue <ChevronDown size={15} /></button></div><div className="chart-key"><span><i className="key-dot blue" />Gross volume</span><span><i className="key-dot mint" />Settled</span></div><div className="chart" aria-label="Revenue line chart for the last thirty days"><div className="chart-grid" /><svg viewBox="0 0 620 212" role="img" aria-label="Gross volume rising over thirty days"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#a9d6ff" stopOpacity=".55" /><stop offset="1" stopColor="#a9d6ff" stopOpacity="0" /></linearGradient></defs><path d="M0 176 C35 162,55 178,88 152 S142 165,178 127 S220 146,257 112 S304 135,340 92 S390 117,426 77 S478 96,510 60 S570 70,620 20 L620 212 L0 212Z" fill="url(#area)" /><path d="M0 176 C35 162,55 178,88 152 S142 165,178 127 S220 146,257 112 S304 135,340 92 S390 117,426 77 S478 96,510 60 S570 70,620 20" fill="none" stroke="#1984e8" strokeWidth="4" strokeLinecap="round" /><circle cx="510" cy="60" r="7" fill="#fff" stroke="#1984e8" strokeWidth="4" /></svg><div className="chart-tooltip"><b>₹26,480</b><span>Oct 24 · Settled</span></div><div className="chart-axis"><span>Oct 1</span><span>Oct 8</span><span>Oct 15</span><span>Oct 22</span><span>Today</span></div></div></article>
          <article className="panel focus-panel"><div className="panel-heading"><div><h2>Focus queue</h2><p>Issues ranked by customer impact.</p></div><button className="icon-button" aria-label="Queue options"><Ellipsis size={18} /></button></div><div className="focus-list"><div className="focus-item critical"><span className="focus-icon"><TriangleAlert size={18} /></span><div><b>3 payment outcomes pending</b><p>Oldest event is 14 minutes old</p></div><button onClick={() => notify('Payment reconciliation opened.')}>Review</button></div><div className="focus-item"><span className="focus-icon"><Send size={18} /></span><div><b>Webhook retry rate elevated</b><p>12 retries across 2 destinations</p></div><button onClick={() => notify('Webhook deliveries filtered.')}>Inspect</button></div><div className="focus-item"><span className="focus-icon"><ShieldCheck size={18} /></span><div><b>All systems protected</b><p>Auth, gateway, and catalog are healthy</p></div><button onClick={() => notify('System health expanded.')}>View</button></div></div></article>
        </section>
        <section className="panel orders-panel"><div className="panel-heading orders-heading"><div><h2>Recent order activity</h2><p>A live view of payment and fulfilment state.</p></div><div className="table-actions"><label className="table-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find an order" aria-label="Find an order" /></label><button className="button icon-text"><ListFilter size={16} />Filters</button><button className="icon-button" aria-label="Refresh order activity" onClick={() => notify('Order activity refreshed.')}><RefreshCw size={17} /></button></div></div><div className="responsive-table"><table><thead><tr><th>Order</th><th>Customer</th><th>Channel</th><th>Value</th><th>Status</th><th>Updated</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{visibleOrders.map((order) => <tr key={order.id}><td><button className="order-id" onClick={() => notify(`${order.id} selected`)}>{order.id}</button></td><td><span className="customer"><i>{order.customer.split(' ').map((part) => part[0]).join('')}</i>{order.customer}</span></td><td>{order.channel}</td><td className="money">{order.value}</td><td><Status tone={order.tone}>{order.status}</Status></td><td className="muted">{order.time}</td><td><button className="icon-button row-menu" aria-label={`More actions for ${order.id}`}><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table></div><footer className="panel-footer"><span>Showing {visibleOrders.length} of 1,284 orders</span><button onClick={() => notify('Order workspace opened.')}>View all orders <ArrowUpRight size={15} /></button></footer></section>
        <section className="delivery-strip"><div className="delivery-intro"><span className="pulse-mark"><BellRing size={18} /></span><div><p className="eyebrow">NOTIFICATION PULSE</p><h2>Every moment accounted for.</h2></div></div><div className="delivery-list">{deliveries.map((delivery) => <div className="delivery" key={delivery.type}><span className="delivery-line" /><div><b>{delivery.type}</b><p>{delivery.target} · {delivery.time}</p></div><Status tone={delivery.tone}>{delivery.result}</Status></div>)}</div><button className="delivery-action" onClick={() => setView('Notifications')}>Open delivery center <ArrowUpRight size={17} /></button></section>
        </div>}
      </div>
    </main>
    {toast && <div className="toast" role="status"><span><Sparkles size={16} /></span>{toast}</div>}
  </div>
}
export default App
