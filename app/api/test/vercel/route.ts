import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Vercel project verification via API
    const projectId = 'prj_iqLzvWHFxmud7rEG3d43aiddtbEX'

    const res = await fetch(
      `https://api.vercel.com/v2/projects/${projectId}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.VERCEL_API_TOKEN || ''}`,
        },
      }
    )

    if (!res.ok) {
      // Fallback: check project through client-side known info
      return NextResponse.json({
        status: 'fail',
        error: `Vercel API returned ${res.status}`,
        metadata: { statusCode: res.status },
      }, { status: 200 })
    }

    const project = await res.json()

    return NextResponse.json({
      status: 'pass',
      result: `Vercel project accessible: ${project.name}`,
      metadata: {
        projectName: project.name,
        projectId: project.id,
        framework: project.framework || 'not-set',
        environment: project.environment || 'production',
      },
    }, { status: 200 })

  } catch (error) {
    return NextResponse.json({
      status: 'fail',
      error: error instanceof Error ? error.message : 'Vercel test failed',
    }, { status: 200 })
  }
}