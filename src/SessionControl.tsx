import { useEffect, useState } from 'react'
import { LogIn, LogOut } from 'lucide-react'
import { fetchBrowserSession, LOGIN_PATH, signOut, type BrowserSession } from './api/session'

type State = { status: 'loading' | 'guest' | 'error' } | { status: 'active'; session: BrowserSession }

export function SessionControl() {
  const [state, setState] = useState<State>({ status: 'loading' })
  useEffect(() => {
    const controller = new AbortController()
    fetchBrowserSession(fetch, controller.signal)
      .then((session) => setState(session ? { status: 'active', session } : { status: 'guest' }))
      .catch(() => { if (!controller.signal.aborted) setState({ status: 'error' }) })
    return () => controller.abort()
  }, [])

  const logout = async () => {
    if (state.status !== 'active') return
    try {
      await signOut(state.session.csrfToken)
      window.location.reload()
    } catch {
      setState({ status: 'error' })
    }
  }

  if (state.status === 'loading') return <span className="session-status" role="status">Checking session…</span>
  if (state.status === 'error') return <button className="session-button" onClick={() => window.location.reload()}>Session unavailable · Retry</button>
  if (state.status === 'guest') return <a className="session-button" href={LOGIN_PATH}><LogIn size={15} />Sign in</a>
  return <button className="session-button" onClick={logout}><LogOut size={15} />Sign out</button>
}
