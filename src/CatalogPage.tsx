import { useEffect, useState } from 'react'
import { ArrowUpRight, Boxes, RefreshCw, TriangleAlert } from 'lucide-react'
import { CatalogApiError, fetchCatalog, type CatalogProduct } from './api/catalog'
import { fetchBrowserSession, LOGIN_PATH } from './api/session'
import './CatalogPage.css'

type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; products: CatalogProduct[] }
  | { status: 'error'; error: CatalogApiError }

export function CatalogPage() {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<CatalogState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetchBrowserSession(fetch, controller.signal)
      .then((session) => {
        if (!session) throw new CatalogApiError('unauthorized')
        return fetchCatalog(fetch, controller.signal)
      })
      .then((products) => setState({ status: 'ready', products }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setState({ status: 'error', error: error instanceof CatalogApiError
          ? error : new CatalogApiError('unavailable') })
      })
    return () => controller.abort()
  }, [attempt])

  const retry = () => {
    setState({ status: 'loading' })
    setAttempt((current) => current + 1)
  }

  return <div className="catalog-page">
    <section className="catalog-header" aria-labelledby="catalog-title">
      <div><p className="overline">01 / LIVE INTEGRATION</p><h1 id="catalog-title">Products in<br /><em>the signal chain.</em></h1><p>Actual catalog data. Read-only access. No demo products tucked behind a failed request.</p></div>
      <div className="catalog-header-action"><span><i />GATEWAY + SESSION</span><button onClick={retry} disabled={state.status === 'loading'}><RefreshCw size={16} aria-hidden="true" />Refresh catalog</button></div>
    </section>
    <div className="catalog-content">
      <div className="catalog-content-head"><span>PRODUCTS / ALL</span><span>{state.status === 'ready' ? `${state.products.length} RETURNED` : 'READ-ONLY SURFACE'}</span></div>
      {state.status === 'loading' && <section className="catalog-state" role="status" aria-busy="true"><span className="catalog-state-icon"><Boxes size={25} aria-hidden="true" /></span><p className="catalog-state-index">CONNECTING / 01</p><h2>Loading the catalog</h2><p>Checking the current product list through the Gateway.</p></section>}
      {state.status === 'error' && <section className="catalog-state" role="alert"><span className="catalog-state-icon"><TriangleAlert size={25} aria-hidden="true" /></span><p className="catalog-state-index">{state.error.kind === 'unauthorized' ? 'ACCESS / 01' : 'RESPONSE / 01'}</p><h2>{state.error.kind === 'unauthorized' ? 'Sign in to continue' : state.error.kind === 'forbidden' ? 'Access not granted' : 'Catalog unavailable'}</h2><p>{state.error.message}</p>{state.error.correlationId && <small>Reference: {state.error.correlationId}</small>}{state.error.kind === 'unauthorized' ? <a className="catalog-state-action" href={LOGIN_PATH}>Sign in <ArrowUpRight size={17} aria-hidden="true" /></a> : <button className="catalog-state-action" onClick={retry}>Try again <ArrowUpRight size={17} aria-hidden="true" /></button>}</section>}
      {state.status === 'ready' && (state.products.length === 0
        ? <section className="catalog-state" role="status"><span className="catalog-state-icon"><Boxes size={25} aria-hidden="true" /></span><p className="catalog-state-index">CATALOG / EMPTY</p><h2>No products yet</h2><p>The connection is working. Products will appear here when they’re added to the catalog database.</p></section>
        : <section className="catalog-results" aria-label="Catalog products"><div className="catalog-results-intro"><div><h2>All products</h2><p>Returned by the catalog service.</p></div><span>{state.products.length} ITEMS</span></div><div className="catalog-table-wrap"><table><thead><tr><th>Product</th><th>Description</th><th>ID</th></tr></thead><tbody>{state.products.map((product) => <tr key={product.id}><td className="catalog-product-name">{product.title}</td><td>{product.description || 'No description'}</td><td className="catalog-product-id">{product.id}</td></tr>)}</tbody></table></div></section>)}
      <p className="catalog-footnote"><span />Source of truth: relational catalog database · Access: OAuth session via Gateway</p>
    </div>
  </div>
}
