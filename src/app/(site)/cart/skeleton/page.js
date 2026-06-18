export default function CartSkeleton() {
  return (
    <div className="bg-secondary min-h-screen py-16 animate-pulse">
      <div className="max-w-6xl mx-auto px-6 my-10">
        <h1 className="h-10 w-48 bg-gray-300 rounded mx-auto mb-10" />

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items Skeleton */}
          <div className="md:col-span-2 space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg" />
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-40 mb-2" />
                    <div className="h-4 bg-gray-200 rounded w-24 mb-3" />

                    <div className="flex items-center gap-3 mt-4">
                      <div className="h-8 w-8 bg-gray-200 rounded" />
                      <div className="h-4 bg-gray-200 rounded w-6" />
                      <div className="h-8 w-8 bg-gray-200 rounded" />
                    </div>
                  </div>
                </div>

                <div className="h-5 w-20 bg-gray-200 rounded" />
              </div>
            ))}
          </div>

          {/* Order Summary Skeleton */}
          <div className="bg-white rounded-xl shadow-md p-6 h-fit">
            <div className="h-6 bg-gray-200 rounded w-40 mb-6" />

            <div className="flex justify-between mb-4">
              <div className="h-4 bg-gray-200 rounded w-20" />
              <div className="h-4 bg-gray-200 rounded w-16" />
            </div>

            <div className="h-10 bg-gray-200 rounded w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
