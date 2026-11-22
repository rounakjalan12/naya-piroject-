'use client'

import { useEffect, useState } from 'react'
import TestResults from '@/components/TestResults'

export default function IntegrationStatus() {
  const [status, setStatus] = useState({
    github: { name: 'GitHub', status: 'testing', error: null },
    supabase: { name: 'Supabase', status: 'testing', error: null },
    vercel: { name: 'Vercel', status: 'testing', error: null },
    tavily: { name: 'Tavily', status: 'testing', error: null },
    exa: { name: 'Exa', status: 'testing', error: null },
    firecrawl: { name: 'Firecrawl', status: 'testing', error: null },
    browser: { name: 'Browser', status: 'testing', error: null },
  })
  const [testResults, setTestResults] = useState({})

  useEffect(() => {
    // Run all tests
    runAllTests()
      .then(results => setTestResults(results))
  }, [])

  const getStatusClass = (stat: string) => {
    switch(stat) {
      case 'pass': return 'status-pass font-semibold'
      case 'fail': return 'status-fail font-semibold'
      case 'not-tested': return 'status-not-tested'
      default: return 'text-yellow-600'
    }
  }

  const getStatusBadge = (stat: string) => {
    switch(stat) {
      case 'pass': return '✓ PASS'
      case 'fail': return '✗ FAIL'
      case 'not-tested': return '○ NOT TESTED'
      default: return '⏳ TESTING'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Integration Status</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.values(status).map(item => (
          <div key={item.name} className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-medium">{item.name}</span>
            <span className={`${getStatusClass(item.status)}`}>{getStatusBadge(item.status)}</span>
          </div>
        ))}
      </div>
      
      <TestResults testResults={testResults} />
    </div>
  )
}

async function runAllTests() {
  const results: any = {}

  // Health check
  try {
    await fetch('/api/health')
    results.health = { status: 'pass', result: 'Health endpoint responding' }
  } catch (e) {
    results.health = { status: 'fail', error: 'Health endpoint unavailable' }
  }

  // Integration tests
  try {
    const githubRes = await fetch('/api/test/github')
    const githubData = await githubRes.json()
    results.github = githubData
  } catch (e) {
    results.github = { status: 'fail', error: 'GitHub test failed' }
  }

  try {
    const supabaseRes = await fetch('/api/test/supabase')
    const supabaseData = await supabaseRes.json()
    results.supabase = supabaseData
  } catch (e) {
    results.supabase = { status: 'fail', error: 'Supabase test failed' }
  }

  try {
    const vercelRes = await fetch('/api/test/vercel')
    const vercelData = await vercelRes.json()
    results.vercel = vercelData
  } catch (e) {
    results.vercel = { status: 'fail', error: 'Vercel test failed' }
  }

  try {
    const tavilyRes = await fetch('/api/test/tavily')
    const tavilyData = await tavilyRes.json()
    results.tavily = tavilyData
  } catch (e) {
    results.tavily = { status: 'fail', error: 'Tavily test failed' }
  }

  try {
    const exaRes = await fetch('/api/test/exa')
    const exaData = await exaRes.json()
    results.exa = exaData
  } catch (e) {
    results.exa = { status: 'fail', error: 'Exa test failed' }
  }

  try {
    const firecrawlRes = await fetch('/api/test/firecrawl')
    const firecrawlData = await firecrawlRes.json()
    results.firecrawl = firecrawlData
  } catch (e) {
    results.firecrawl = { status: 'fail', error: 'Firecrawl test failed' }
  }

  try {
    const browserRes = await fetch('/api/test/browser')
    const browserData = await browserRes.json()
    results.browser = browserData
  } catch (e) {
    results.browser = { status: 'fail', error: 'Browser test failed' }
  }

  return results
}