/**
 * Portal login target:
 * - Local dev → portal Vite server on :5174
 * - Production (same Vercel domain) → /portal/
 * - Optional VITE_PORTAL_URL for a separate portal host
 */
export function resolvePortalUrl() {
  const fromEnv = import.meta.env.VITE_PORTAL_URL
  if (fromEnv) return fromEnv.replace(/\/?$/, '/')

  if (typeof window !== 'undefined') {
    const { hostname, origin } = window.location
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:5174/'
    }
    return `${origin}/portal/`
  }

  if (import.meta.env.DEV) return 'http://localhost:5174/'
  return '/portal/'
}