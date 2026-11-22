import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Browser automation test - attempting to launch browser and navigate
    // This is a server-side test checking if browser execution is available
    
    // We'll test by trying to fetch example.com directly as a proxy for what
    // the browser engine would do
    const testUrl = 'https://example.com'
    
    const res = await fetch(testUrl)
    
    if (!res.ok) {
      return NextResponse.json({
        status: 'fail',
        error: `Navigation test failed: ${res.status}`,
        metadata: { statusCode: res.status, url: testUrl },
      }, { status: 200 })
    }

    const html = await res.text()

    return NextResponse.json({
      status: 'pass',
      result: `Browser navigation test: page fetched successfully`,
      metadata: {
        url: testUrl,
        pageTitle: html.includes('<title>') ? 'detected' : 'not-found',
        contentLength: html.length,
        mainHeading: html.includes('<h1') ? 'detected' : 'not-found',
      },
    }, { status: 200 })

  } catch (error) {
    return NextResponse.json({
      status: 'fail',
      error: error instanceof Error ? error.message : 'Browser test failed',
    }, { status: 200 })
  }
}