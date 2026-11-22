import { NextResponse } from 'next/server'

export async function GET() {
  const testId = `hermes-test-${Date.now()}`

  try {
    // Use Supabase REST API via PostgREST
    const supabaseUrl = `https://eajdefeqnzbhyvipvhqu.supabase.co`
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || process.env.SUPABASE_ANON_KEY

    if (!supabaseKey) {
      return NextResponse.json({
        status: 'fail',
        error: 'Supabase API key not configured',
      }, { status: 200 })
    }

    // Create test table
    const tableName = 'hermes_integration_test'

    // Try to query the table (read-only test)
    const queryRes = await fetch(
      `${supabaseUrl}/rest/v1/${tableName}?select=*&limit=1`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      }
    )

    if (!queryRes.ok) {
      return NextResponse.json({
        status: 'fail',
        error: `Table query returned ${queryRes.status}`,
        metadata: { statusCode: queryRes.status },
      }, { status: 200 })
    }

    return NextResponse.json({
      status: 'pass',
      result: `Supabase project accessible. Table query successful.`,
      metadata: { statusCode: queryRes.status },
    }, { status: 200 })

  } catch (error) {
    return NextResponse.json({
      status: 'fail',
      error: error instanceof Error ? error.message : 'Supabase test failed',
    }, { status: 200 })
  }
}