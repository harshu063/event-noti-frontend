import { useEffect, useState } from 'react'
import { ArrowUpRight, PackageSearch, RefreshCw, TriangleAlert } from 'lucide-react'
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
    <section className="page-heading"><div><p className="eyebrow">PRODUCT CATALOG</p><h1>Products, in focus.</h1><p className="subcopy">Read-only inventory from the catalog service.</p></div>
      <button className="button secondary" onClick={retry} disabled={state.status === 'loading'}><RefreshCw size={16} />Refresh</button>
    </section>
    {state.status === 'loading' && <section className="catalog-state panel" role="status" aria-busy="true"><PackageSearch size={24} /><h2>Loading catalog</h2><p>Checking the latest products.</p></section>}
    {state.status === 'error' && <section className="catalog-state panel" role="alert"><TriangleAlert size={24} /><h2>{state.error.kind === 'unauthorized' ? 'Sign-in required' : state.error.kind === 'forbidden' ? 'Access not granted' : 'Catalog unavailable'}</h2><p>{state.error.message}</p>{state.error.correlationId && <small>Reference: {state.error.correlationId}</small>}{state.error.kind === 'unauthorized' ? <a className="button primary" href={LOGIN_PATH}>Sign in <ArrowUpRight size={15} /></a> : <button className="button primary" onClick={retry}>Try again <ArrowUpRight size={15} /></button>}</section>}
    {state.status === 'ready' && (state.products.length === 0
      ? <section className="catalog-state panel" role="status"><PackageSearch size={24} /><h2>No products yet</h2><p>Products will appear here when they are available in the catalog.</p></section>
      : <section className="panel catalog-results" aria-label="Catalog products"><div className="panel-heading"><div><h2>All products</h2><p>{state.products.length} returned by the catalog service</p></div></div><div className="responsive-table"><table><thead><tr><th>Product</th><th>Description</th><th>ID</th></tr></thead><tbody>{state.products.map((product) => <tr key={product.id}><td className="catalog-product-name">{product.title}</td><td>{product.description || 'No description'}</td><td className="muted">{product.id}</td></tr>)}</tbody></table></div></section>)}
  </div>
}
