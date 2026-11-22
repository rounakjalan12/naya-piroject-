import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const apiKey = process.env.FIRECRAWL_API_KEY || process.env.NEXT_PUBLIC_FIRECRAWL_API_KEY

    if (!apiKey) {
      return NextResponse.json({
        status: 'fail',
        error: 'Firecrawl API key not configured',
      }, { status: 200 })
    }

    const res = await fetch('https://api.firecrawl.dev/v0/scrape', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        url: 'https://example.com',
        formats: ['markdown'],
      }),
    })

    if (!res.ok) {
      return NextResponse.json({
        status: 'fail',
        error: `Firecrawl API returned ${res.status}`,
        metadata: { statusCode: res.status },
      }, { status: 200 })
    }

    const data = await res.json()

    return NextResponse.json({
      status: 'pass',
      result: `Firecrawl extraction successful`,
      metadata: {
        extracted: !!data.markdown,
        url: data.metadata?.sourceURL,
      },
    }, { status: 200 })

  } catch (error) {
    return NextResponse.json({
      status: 'fail',
      error: error instanceof Error ? error.message : 'Firecrawl test failed',
    }, { status: 200 })
  }
}