// Same-origin proxy for the public therapist schedule.
//
// The magic-event homepage is a static page served from profoundroom.com;
// fetching the Manus booking API cross-origin can be blocked (CORS), which
// left the schedule stuck on the baked snapshot. This route fetches the
// schedule server-side and returns it same-origin, so the page can always
// load live data. Response shape matches the tRPC payload the page expects.
const SCHEDULE_API =
  'https://profoundrb-hcxv5k9i.manus.space/api/trpc/bookingSources.getWebsiteSchedule'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const res = await fetch(SCHEDULE_API, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    if (!res.ok) {
      return Response.json(
        { error: 'schedule upstream ' + res.status },
        { status: 502 },
      )
    }
    const payload = await res.json()
    return Response.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    })
  } catch (err) {
    return Response.json({ error: 'schedule fetch failed' }, { status: 502 })
  }
}
