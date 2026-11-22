'use client'

export default function Dashboard() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">
          Hermes Integration Test
        </h1>
        <p className="text-gray-600 mb-8">
          Comprehensive integration test application for the Business Badhao project
        </p>
        
        <div className="grid gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">⚠️ Integration Tests Coming Soon</h2>
            <p className="text-gray-600">
              Your application has been created successfully. Running integration tests now...
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}