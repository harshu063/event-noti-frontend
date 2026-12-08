import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Boxes, Check,
  CircleDot, Mail, Radio, Send, Webhook,
} from 'lucide-react'
import { CatalogPage } from './CatalogPage'
import { SessionControl } from './SessionControl'
import './App.css'

type View = 'Pulse' | 'Catalog' | 'Roadmap'

const channels = [
  { label: 'Email', icon: Mail },
  { label: 'Webhook', icon: Webhook },
  { label: 'Mobile push', icon: Send },
]

function FlowPreview() {
  return <div className="flow-preview" aria-label="Proposed event delivery flow">
    <div className="flow-heading"><span>DELIVERY SYSTEM / 001</span><span className="preview-badge">ARCHITECTURE PREVIEW</span></div>
    <div className="flow-rail">
      <div className="flow-step"><span className="flow-index">01</span><div><small>UPSTREAM SERVICES</small><strong>Business events</strong><p>Orders · payments · catalog</p></div><Radio size={22} aria-hidden="true" /></div>
      <div className="flow-connector"><span /></div>
      <div className="flow-step flow-step-highlight"><span className="flow-index">02</span><div><small>DURABLE EVENT STREAM</small><strong>Kafka → notification service</strong><p>Deduplicate · order · route</p></div><CircleDot size={22} aria-hidden="true" /></div>
      <div className="flow-connector"><span /></div>
      <div className="flow-channels" aria-label="Planned delivery channels">
        {channels.map(({ label, icon: Icon }) => <div className="channel-chip" key={label}><Icon size={18} aria-hidden="true" /><span>{label}</span></div>)}
      </div>
    </div>
    <p className="flow-caption"><span className="caption-line" />A system map, not live delivery telemetry</p>
  </div>
}

function Pulse({ onCatalog, onRoadmap }: { onCatalog: () => void; onRoadmap: () => void }) {
  return <div className="pulse-page">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="overline"><span className="signal-glyph" />THE EVENT DELIVERY WORKSPACE</p>
        <h1 id="hero-title">Every event<br /><em>gets its moment.</em></h1>
        <p className="hero-description">A calmer way to move from business signals to the people and systems that need them. One event stream. Three delivery channels. Clear operational control.</p>
        <div className="hero-actions"><button className="action-primary" onClick={onCatalog}>Open live catalog <ArrowUpRight size={19} aria-hidden="true" /></button><button className="action-text" onClick={onRoadmap}>Explore the build plan <ArrowRight size={17} aria-hidden="true" /></button></div>
        <div className="hero-footnote"><span>01 / 03</span><span>Foundation in progress</span><span className="hero-footnote-line" /></div>
      </div>
      <FlowPreview />
    </section>

    <section className="now-section" aria-labelledby="now-title">
      <div className="section-intro"><div><p className="overline">THE WORKSPACE, RIGHT NOW</p><h2 id="now-title">Built in layers.<br /><span>Honest at every step.</span></h2></div><p>Live capabilities are separated from planned ones. No sample revenue, invented deliveries, or pretend service health.</p></div>
      <div className="capability-grid">
        <article className="capability-live">
          <div className="capability-top"><span className="capability-icon"><Boxes size={25} aria-hidden="true" /></span><span className="state-pill"><span />LIVE INTEGRATION</span></div>
          <div><p className="card-number">01 / AVAILABLE NOW</p><h3>Product catalog</h3><p>Browse the actual read-only catalog through the Gateway with your signed-in session. Empty and error states are real, too.</p></div>
          <button className="capability-link" onClick={onCatalog}>Enter catalog <ArrowUpRight size={19} aria-hidden="true" /></button>
        </article>
        <div className="planned-stack">
          <div className="planned-label"><span>COMING INTO FOCUS</span><span>02—04</span></div>
          <article className="planned-item"><span className="planned-index">02</span><div><h3>Event explorer</h3><p>Trace an event from intake to outcome.</p></div><ArrowDownRight size={18} aria-hidden="true" /></article>
          <article className="planned-item"><span className="planned-index">03</span><div><h3>Delivery channels</h3><p>Manage email, webhook, and mobile push.</p></div><ArrowDownRight size={18} aria-hidden="true" /></article>
          <article className="planned-item"><span className="planned-index">04</span><div><h3>Recovery desk</h3><p>Understand retries, failures, and dead letters.</p></div><ArrowDownRight size={18} aria-hidden="true" /></article>
        </div>
      </div>
    </section>

    <section className="principle-strip" aria-label="Product principles"><span>BUILT FOR THE MOMENT AFTER SEND</span><p>Know what happened. Know what comes next.</p><span className="principle-mark" aria-hidden="true">↗</span></section>
  </div>
}

function Roadmap({ onCatalog }: { onCatalog: () => void }) {
  return <div className="roadmap-page">
    <div className="roadmap-head"><p className="overline">BUILD SEQUENCE / PRODUCT SURFACES</p><h1>From first signal<br /><em>to full control.</em></h1><p>The interface grows only as real APIs and operational data become available.</p></div>
    <div className="roadmap-list">
      <article><span className="roadmap-number">01</span><div><span className="roadmap-status ready"><Check size={14} aria-hidden="true" />AVAILABLE</span><h2>Access + catalog</h2><p>Secure browser session and a real read-only product catalog.</p></div><button onClick={onCatalog}>Open catalog <ArrowUpRight size={17} aria-hidden="true" /></button></article>
      <article><span className="roadmap-number">02</span><div><span className="roadmap-status">PLANNED</span><h2>Event visibility</h2><p>Ingestion history, delivery status, filtering, and event detail.</p></div></article>
      <article><span className="roadmap-number">03</span><div><span className="roadmap-status">PLANNED</span><h2>Channel operations</h2><p>Templates, preferences, webhooks, retries, and recovery controls.</p></div></article>
    </div>
    <div className="roadmap-note"><span>DESIGN RULE</span><p>No surface is labeled live until its backend contract and end-to-end test pass.</p></div>
  </div>
}

function App() {
  const [view, setView] = useState<View>('Pulse')
  const navigate = (next: View) => {
    setView(next)
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <button className="wordmark" onClick={() => navigate('Pulse')} aria-label="Event Noti home"><span className="wordmark-symbol" aria-hidden="true"><i /><i /><i /></span><span>event<span className="wordmark-dot">/</span>noti</span></button>
      <nav className="site-nav" aria-label="Main navigation">
        {(['Pulse', 'Catalog', 'Roadmap'] as const).map((item) => <button key={item} className={view === item ? 'nav-link active' : 'nav-link'} aria-current={view === item ? 'page' : undefined} onClick={() => navigate(item)}>{item}</button>)}
      </nav>
      <div className="header-right"><span className="header-edition">EARLY ACCESS / 01</span><SessionControl /></div>
    </header>
    <main id="main-content" className="main-content">
      {view === 'Pulse' ? <Pulse onCatalog={() => navigate('Catalog')} onRoadmap={() => navigate('Roadmap')} />
        : view === 'Catalog' ? <CatalogPage /> : <Roadmap onCatalog={() => navigate('Catalog')} />}
    </main>
    <footer className="site-footer"><span>event/noti</span><span>EVENTS IN. CLARITY OUT.</span><span>Built for dependable delivery.</span></footer>
  </div>
}

export default App
