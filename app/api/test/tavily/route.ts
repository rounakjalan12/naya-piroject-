import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const apiKey = process.env.TAVILY_API_KEY

    if (!apiKey) {
      return NextResponse.json({
        status: 'fail',
        error: 'Tavily API key not configured',
      }, { status: 200 })
    }

    const res = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        query: 'test search',
        search_depth: 'basic',
        max_results: 1,
      }),
    })

    if (!res.ok) {
      return NextResponse.json({
        status: 'fail',
        error: `Tavily API returned ${res.status}`,
        metadata: { statusCode: res.status },
      }, { status: 200 })
    }

    const data = await res.json()

    return NextResponse.json({
      status: 'pass',
      result: `Tavily search successful`,
      metadata: {
        resultsCount: data.results?.length || 0,
        responseTime: data.response_time,
      },
    }, { status: 200 })

  } catch (error) {
    return NextResponse.json({
      status: 'fail',
      error: error instanceof Error ? error.message : 'Tavily test failed',
    }, { status: 200 })
  }
}