export function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-orange-50">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35] to-[#9D4EDD] rounded-full animate-spin"></div>
            <div className="absolute inset-2 bg-white rounded-full"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl">✈️</span>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">GuideGo</h2>
          <p className="text-gray-600">Preparing your travel experience...</p>
        </div>
      </div>
    </div>
  )
}
