'use client'

interface TestResultsProps {
  testResults: Record<string, any>
}

export default function TestResults({ testResults }: TestResultsProps) {
  const getStatusClass = (status: string) => {
    switch(status) {
      case 'pass': return 'log-entry pass'
      case 'fail': return 'log-entry fail'
      default: return 'log-entry'
    }
  }

  const getNestedStatusClass = (obj: any) => {
    if (!obj) return ''
    if (obj.status === 'pass') return 'log-entry pass'
    if (obj.status === 'fail') return 'log-entry fail'
    return ''
  }

  return (
    <div className="space-y-4 mt-6">
      <h3 className="text-lg font-semibold border-b pb-2">Test Results</h3>
      
      {Object.entries(testResults).map(([key, value]: [string, any]) => (
        <div key={key} className={getNestedStatusClass(value)}>
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-medium capitalize">{key}</h4>
              <span className={`text-xs px-2 py-0.5 rounded ${
                value.status === 'pass' ? 'bg-green-100 text-green-800' :
                value.status === 'fail' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {value.status || 'not-tested'}
              </span>
            </div>
            
            {value.result && (
              <p className="text-gray-700 mb-2">{value.result}</p>
            )}
            
            {value.error && (
              <p className="text-red-600 text-sm mb-1">Error: {value.error}</p>
            )}
            
            {value.commit && (
              <p className="text-gray-600 text-sm">Commit: {value.commit}</p>
            )}
            
            {value.deployment && (
              <p className="text-gray-600 text-sm">Deployment URL: {value.deployment}</p>
            )}
            
            {value.metadata && typeof value.metadata === 'object' && (
              <pre className="text-xs bg-gray-100 p-2 rounded mt-2 overflow-x-auto">
                {JSON.stringify(value.metadata, null, 2)}
              </pre>
            )}
          </div>
        </div>
      ))}

      {Object.keys(testResults).length === 0 && (
        <p className="text-gray-500 italic">No test results yet. Please wait while tests run...</p>
      )}
    </div>
  )
}