import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Read-only access to GitHub repository metadata
    const repoOwner = 'rounakjalan12'
    const repoName = 'naya-piroject-'

    const res = await fetch(
      `https://api.github.com/repos/${repoOwner}/${repoName}`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'Hermes-Integration-Test',
        },
      }
    )

    if (!res.ok) {
      return NextResponse.json({
        status: 'fail',
        error: `GitHub API returned ${res.status}`,
        metadata: { statusCode: res.status },
      }, { status: 200 })
    }

    const repo = await res.json()

    return NextResponse.json({
      status: 'pass',
      result: `GitHub repository accessible: ${repo.full_name}`,
      metadata: {
        repository: repo.full_name,
        description: repo.description || 'Empty repository',
        size: repo.size,
        default_branch: repo.default_branch,
        empty: repo.size === 0,
      },
    }, { status: 200 })

  } catch (error) {
    return NextResponse.json({
      status: 'fail',
      error: error instanceof Error ? error.message : 'GitHub test failed',
    }, { status: 200 })
  }
}