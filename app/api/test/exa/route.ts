import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const apiKey = process.env.EXA_API_KEY || process.env.NEXT_PUBLIC_EXA_API_KEY

    if (!apiKey) {
      return NextResponse.json({
        status: 'fail',
        error: 'Exa API key not configured',
      }, { status: 200 })
    }

    const res = await fetch('https://api.exa.ai/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        query: 'test',
        numResults: 1,
      }),
    })

    if (!res.ok) {
      return NextResponse.json({
        status: 'fail',
        error: `Exa API returned ${res.status}`,
        metadata: { statusCode: res.status },
      }, { status: 200 })
    }

    const data = await res.json()

    return NextResponse.json({
      status: 'pass',
      result: `Exa search successful`,
      metadata: {
        resultsCount: data.results?.length || 0,
      },
    }, { status: 200 })

  } catch (error) {
    return NextResponse.json({
      status: 'fail',
      error: error instanceof Error ? error.message : 'Exa test failed',
    }, { status: 200 })
  }
}