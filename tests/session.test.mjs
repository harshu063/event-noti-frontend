import test from 'node:test'
import assert from 'node:assert/strict'
import { fetchBrowserSession, signOut, SessionApiError, LOGIN_PATH } from '../src/api/session.ts'

test('uses the gateway authorization endpoint for sign-in', () => {
  assert.equal(LOGIN_PATH, '/oauth2/authorization/platform-bff')
})

test('restores a session without storing an access token', async () => {
  let request
  const session = await fetchBrowserSession(async (url, options) => {
    request = { url, options }
    return Response.json({ authenticated: true, csrfToken: 'csrf-test' })
  })
  assert.equal(request.url, '/bff/session')
  assert.equal(request.options.credentials, 'same-origin')
  assert.deepEqual(session, { authenticated: true, csrfToken: 'csrf-test' })
})

test('treats 401 as a guest and rejects malformed sessions', async () => {
  assert.equal(await fetchBrowserSession(async () => new Response('', { status: 401 })), null)
  await assert.rejects(fetchBrowserSession(async () => Response.json({ authenticated: true, accessToken: 'leak' })), SessionApiError)
})

test('sends the CSRF token in the logout header', async () => {
  let request
  await signOut('csrf-test', async (url, options) => {
    request = { url, options }
    return new Response(null, { status: 204 })
  })
  assert.equal(request.url, '/bff/logout')
  assert.equal(request.options.method, 'POST')
  assert.equal(request.options.credentials, 'same-origin')
  assert.equal(request.options.headers['X-CSRF-TOKEN'], 'csrf-test')
})
