import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase'

export type DailyVisits = {
  day: string
  views: number
  uniques: number
}

export type PathCount = {
  path: string
  views: number
}

export type ReferrerCount = {
  referrer: string
  views: number
}

export type Channel = 'AI assistants' | 'Search' | 'Social' | 'Referral' | 'Direct'

export type ChannelCount = {
  channel: Channel
  views: number
}

export type AnalyticsSummary = {
  configured: boolean
  totalViews: number
  totalUniques: number
  windowDays: number
  daily: DailyVisits[]
  topPaths: PathCount[]
  topReferrers: ReferrerCount[]
  channels: ChannelCount[]
  aiSources: ReferrerCount[]
}

type PageViewRow = {
  path: string | null
  referrer: string | null
  ip_hash: string | null
  created_at: string
}

const PAGE_SIZE = 1000

function emptySummary(windowDays: number): AnalyticsSummary {
  return {
    configured: false,
    totalViews: 0,
    totalUniques: 0,
    windowDays,
    daily: [],
    topPaths: [],
    topReferrers: [],
    channels: [],
    aiSources: [],
  }
}

// AI assistant sources, checked BEFORE search and referral (like a GA4 custom channel
// group placed above Referral), so gemini.google.com is not counted as Google search and
// copilot.microsoft.com is not counted as Bing. Matched against the referrer host and,
// because assistants often strip the referrer, the utm_source on the landing URL
// (ChatGPT adds utm_source=chatgpt.com to links it cites).
const AI_SOURCES: Array<[RegExp, string]> = [
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$|^chatgpt/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$|^perplexity/, 'Perplexity'],
  [/(^|\.)(copilot\.microsoft\.com|copilot\.cloud\.microsoft|edgeservices\.bing\.com)$|^copilot/, 'Copilot'],
  [/(^|\.)(gemini\.google\.com|bard\.google\.com)$|^gemini/, 'Gemini'],
  [/(^|\.)claude\.ai$|^claude/, 'Claude'],
]

const SEARCH_HOSTS = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yahoo\.com|ecosia\.org|search\.brave\.com|yandex\.[a-z]+|baidu\.com)$/
const SOCIAL_HOSTS = /(^|\.)(linkedin\.com|lnkd\.in|facebook\.com|fb\.com|x\.com|t\.co|twitter\.com|instagram\.com|reddit\.com|youtube\.com|quora\.com|threads\.net)$/

function utmSource(path: string | null): string | null {
  const q = path?.split('?')[1]
  if (!q) return null
  const v = new URLSearchParams(q).get('utm_source')
  return v ? v.toLowerCase() : null
}

/** Exported for tests. Returns the channel and, for AI traffic, the assistant's name. */
export function classifyVisit(
  referrer: string | null,
  path: string | null,
): { channel: Channel; ai?: string } {
  const host = normalizeReferrer(referrer)
  const utm = utmSource(path)
  for (const [re, name] of AI_SOURCES) {
    if ((host && re.test(host)) || (utm && re.test(utm))) return { channel: 'AI assistants', ai: name }
  }
  if (!host) return { channel: 'Direct' }
  if (SEARCH_HOSTS.test(host)) return { channel: 'Search' }
  if (SOCIAL_HOSTS.test(host)) return { channel: 'Social' }
  return { channel: 'Referral' }
}

function normalizeReferrer(raw: string | null): string | null {
  if (!raw) return null
  try {
    const u = new URL(raw)
    const host = u.hostname.replace(/^www\./, '')
    if (!host) return null
    if (host === 'firmcraft.ai' || host === 'www.firmcraft.ai') return null
    return host
  } catch {
    return null
  }
}

export async function getAnalyticsSummary(windowDays = 30): Promise<AnalyticsSummary> {
  if (!isSupabaseConfigured()) return emptySummary(windowDays)

  const supabase = getSupabaseAdmin()
  const since = new Date(Date.now() - windowDays * 24 * 60 * 60 * 1000).toISOString()

  // Paginate so a busy window doesn't get capped at the default 1k Supabase limit.
  const rows: PageViewRow[] = []
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data, error } = await supabase
      .from('page_views')
      .select('path, referrer, ip_hash, created_at')
      .gte('created_at', since)
      .order('created_at', { ascending: false })
      .range(offset, offset + PAGE_SIZE - 1)

    if (error) {
      console.error('[analytics] query failed', error)
      break
    }
    if (!data || data.length === 0) break
    rows.push(...(data as PageViewRow[]))
    if (data.length < PAGE_SIZE) break
  }

  const dayMap = new Map<string, { views: number; uniques: Set<string> }>()
  const pathMap = new Map<string, number>()
  const refMap = new Map<string, number>()
  const channelMap = new Map<Channel, number>()
  const aiMap = new Map<string, number>()
  const allUniques = new Set<string>()

  for (const row of rows) {
    const day = row.created_at.slice(0, 10)
    const bucket = dayMap.get(day) ?? { views: 0, uniques: new Set<string>() }
    bucket.views += 1
    if (row.ip_hash) bucket.uniques.add(row.ip_hash)
    dayMap.set(day, bucket)

    if (row.ip_hash) allUniques.add(row.ip_hash)

    const path = row.path?.split('?')[0] ?? '/'
    pathMap.set(path, (pathMap.get(path) ?? 0) + 1)

    const ref = normalizeReferrer(row.referrer)
    if (ref) refMap.set(ref, (refMap.get(ref) ?? 0) + 1)

    const visit = classifyVisit(row.referrer, row.path)
    channelMap.set(visit.channel, (channelMap.get(visit.channel) ?? 0) + 1)
    if (visit.ai) aiMap.set(visit.ai, (aiMap.get(visit.ai) ?? 0) + 1)
  }

  // Fill every day in the window, even zeros — makes the chart shape honest.
  const daily: DailyVisits[] = []
  for (let i = windowDays - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000)
    const day = d.toISOString().slice(0, 10)
    const bucket = dayMap.get(day)
    daily.push({
      day,
      views: bucket?.views ?? 0,
      uniques: bucket?.uniques.size ?? 0,
    })
  }

  const topPaths = Array.from(pathMap.entries())
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10)

  const topReferrers = Array.from(refMap.entries())
    .map(([referrer, views]) => ({ referrer, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10)

  const CHANNEL_ORDER: Channel[] = ['AI assistants', 'Search', 'Social', 'Referral', 'Direct']
  const channels = CHANNEL_ORDER.map((channel) => ({ channel, views: channelMap.get(channel) ?? 0 }))
  const aiSources = Array.from(aiMap.entries())
    .map(([referrer, views]) => ({ referrer, views }))
    .sort((a, b) => b.views - a.views)

  return {
    configured: true,
    totalViews: rows.length,
    totalUniques: allUniques.size,
    windowDays,
    daily,
    topPaths,
    topReferrers,
    channels,
    aiSources,
  }
}
