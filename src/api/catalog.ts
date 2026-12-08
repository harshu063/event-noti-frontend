export interface CatalogProduct {
  id: number
  title: string
  description?: string
  price: number
}

export type CatalogErrorKind = 'unauthorized' | 'forbidden' | 'unavailable' | 'invalid-response' | 'network'

export class CatalogApiError extends Error {
  readonly kind: CatalogErrorKind
  readonly correlationId?: string

  constructor(
    kind: CatalogErrorKind,
    correlationId?: string,
  ) {
    super(kind === 'unauthorized' ? 'Sign in is required to view the catalog.'
      : kind === 'forbidden' ? 'Your account cannot view the catalog.'
      : kind === 'invalid-response' ? 'The catalog returned unexpected data.'
      : 'The catalog is unavailable. Please try again.')
    this.name = 'CatalogApiError'
    this.kind = kind
    this.correlationId = correlationId
  }
}

export function parseCatalog(value: unknown): CatalogProduct[] {
  if (!Array.isArray(value)) throw new CatalogApiError('invalid-response')
  return value.map((item: unknown) => {
    if (typeof item !== 'object' || item === null) throw new CatalogApiError('invalid-response')
    const product = item as Record<string, unknown>
    if (!Number.isSafeInteger(product.id) || Number(product.id) <= 0 ||
        typeof product.title !== 'string' || !product.title.trim() ||
        typeof product.price !== 'number' || !Number.isFinite(product.price) || product.price < 0 ||
        (product.description != null && typeof product.description !== 'string')) {
      throw new CatalogApiError('invalid-response')
    }
    return {
      id: product.id as number,
      title: product.title,
      ...(typeof product.description === 'string' ? { description: product.description } : {}),
      price: product.price,
    }
  })
}

export async function fetchCatalog(fetcher: typeof fetch = fetch, signal?: AbortSignal): Promise<CatalogProduct[]> {
  let response: Response
  try {
    response = await fetcher('/bff/catalog/products', {
      method: 'GET',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new CatalogApiError('network')
  }

  const correlationId = response.headers.get('x-correlation-id') ?? undefined
  if (response.status === 401) throw new CatalogApiError('unauthorized', correlationId)
  if (response.status === 403) throw new CatalogApiError('forbidden', correlationId)
  if (!response.ok) throw new CatalogApiError('unavailable', correlationId)
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new CatalogApiError('invalid-response', correlationId)
  }
  try {
    return parseCatalog(await response.json())
  } catch {
    throw new CatalogApiError('invalid-response', correlationId)
  }
}
