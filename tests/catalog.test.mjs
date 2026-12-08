import test from 'node:test'
import assert from 'node:assert/strict'
import { CatalogApiError, fetchCatalog, parseCatalog } from '../src/api/catalog.ts'

test('accepts the catalog list shape actually returned by the service', () => {
  assert.deepEqual(parseCatalog([{ id: 7, title: 'Desk', description: 'Oak', price: 2499, imageUrl: null }]), [
    { id: 7, title: 'Desk', description: 'Oak', price: 2499 },
  ])
})

test('rejects an invalid catalog response instead of rendering guessed fields', () => {
  assert.throws(() => parseCatalog([{ id: '7', title: 'Desk', price: 2499 }]), CatalogApiError)
})

test('uses the same-origin gateway path and includes the browser session', async () => {
  let request
  const products = await fetchCatalog(async (url, options) => {
    request = { url, options }
    return new Response(JSON.stringify([{ id: 7, title: 'Desk', price: 2499 }]), {
      headers: { 'content-type': 'application/json' },
    })
  })
  assert.equal(request.url, '/bff/catalog/products')
  assert.equal(request.options.credentials, 'same-origin')
  assert.equal(request.options.headers.Accept, 'application/json')
  assert.equal(products[0].title, 'Desk')
})

test('reports unauthorized access without falling back to demo data', async () => {
  await assert.rejects(
    fetchCatalog(async () => new Response('', { status: 401 })),
    (error) => error instanceof CatalogApiError && error.kind === 'unauthorized',
  )
})

test('keeps a correlation id for service failures without exposing response bodies', async () => {
  await assert.rejects(
    fetchCatalog(async () => new Response('internal trace', {
      status: 503,
      headers: { 'X-Correlation-Id': 'req-123' },
    })),
    (error) => error instanceof CatalogApiError && error.kind === 'unavailable' && error.correlationId === 'req-123',
  )
})
