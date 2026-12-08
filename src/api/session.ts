export const LOGIN_PATH = '/oauth2/authorization/platform-bff'

export interface BrowserSession {
  authenticated: true
  csrfToken: string
}

export class SessionApiError extends Error {
  constructor() {
    super('Your session could not be checked. Please try again.')
    this.name = 'SessionApiError'
  }
}

export async function fetchBrowserSession(fetcher: typeof fetch = fetch, signal?: AbortSignal): Promise<BrowserSession | null> {
  let response: Response
  try {
    response = await fetcher('/bff/session', {
      method: 'GET', credentials: 'same-origin', cache: 'no-store',
      headers: { Accept: 'application/json' }, signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new SessionApiError()
  }
  if (response.status === 401) return null
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) throw new SessionApiError()
  try {
    const value: unknown = await response.json()
    if (typeof value !== 'object' || value === null) throw new SessionApiError()
    const session = value as Record<string, unknown>
    if (session.authenticated !== true || typeof session.csrfToken !== 'string' || !session.csrfToken || Object.keys(session).some((key) => key !== 'authenticated' && key !== 'csrfToken')) {
      throw new SessionApiError()
    }
    return { authenticated: true, csrfToken: session.csrfToken }
  } catch {
    throw new SessionApiError()
  }
}

export async function signOut(csrfToken: string, fetcher: typeof fetch = fetch): Promise<void> {
  try {
    const response = await fetcher('/bff/logout', {
      method: 'POST', credentials: 'same-origin', cache: 'no-store',
      headers: { 'X-CSRF-TOKEN': csrfToken },
    })
    if (response.status !== 204) throw new SessionApiError()
  } catch {
    throw new SessionApiError()
  }
}
