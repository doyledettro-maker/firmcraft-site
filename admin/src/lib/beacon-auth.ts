import { createHash, timingSafeEqual } from 'node:crypto'
import { getSupabaseAdmin } from '@/lib/supabase'

// Auth for the health beacon (client VPS -> admin) and for server-to-server
// reads of /api/health/clients (the Hermes client-health skill).
//
// Each VPS has its own beacon token. Only its sha256 is stored, in
// public.client_beacon_tokens, bound to one client id, so a token copied off
// one box can only report for that box. The old shared BEACON_TOKEN keeps
// working until BEACON_ALLOW_SHARED is set to "false", which lets the boxes
// move over one at a time.

export function bearerToken(req: Request): string {
  const header = req.headers.get('authorization') || ''
  return header.toLowerCase().startsWith('bearer ') ? header.slice(7).trim() : ''
}

export function sha256Hex(value: string): string {
  return createHash('sha256').update(value).digest('hex')
}

export function safeEqual(a: string, b: string): boolean {
  const ah = Buffer.from(sha256Hex(a))
  const bh = Buffer.from(sha256Hex(b))
  return timingSafeEqual(ah, bh)
}

export function sharedTokenAllowed(): boolean {
  return process.env.BEACON_ALLOW_SHARED !== 'false'
}

export type BeaconAuth =
  | { ok: true; kind: 'client'; clientId: string }
  | { ok: true; kind: 'shared' }
  | { ok: false }

/** Who is this beacon? A per-client token pins the client id. */
export async function authorizeBeacon(req: Request): Promise<BeaconAuth> {
  const token = bearerToken(req)
  if (!token) return { ok: false }

  const { data, error } = await getSupabaseAdmin()
    .from('client_beacon_tokens')
    .select('client_id')
    .eq('token_hash', sha256Hex(token))
    .is('revoked_at', null)
    .maybeSingle()
  if (error) console.error('[beacon-auth] token lookup failed', error.message)
  if (data?.client_id) return { ok: true, kind: 'client', clientId: String(data.client_id) }

  const shared = process.env.BEACON_TOKEN
  if (sharedTokenAllowed() && shared && safeEqual(token, shared)) {
    return { ok: true, kind: 'shared' }
  }
  return { ok: false }
}

/** Server-to-server read token for /api/health/clients. */
export function readTokenValid(req: Request): boolean {
  const token = bearerToken(req)
  if (!token) return false
  const readToken = process.env.HEALTH_READ_TOKEN
  if (readToken && safeEqual(token, readToken)) return true
  const shared = process.env.BEACON_TOKEN
  return sharedTokenAllowed() && !!shared && safeEqual(token, shared)
}
