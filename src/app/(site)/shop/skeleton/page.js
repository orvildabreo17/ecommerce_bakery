export default function ShopSkeleton() {
  return (
    <div className="bg-secondary min-h-screen py-16 animate-pulse">
      <div className="max-w-7xl mx-auto px-6 my-10">
        {/* Heading */}
        <div className="text-center my-10">
          <div className="h-10 w-64 bg-gray-300 rounded mx-auto mb-4" />
          <div className="h-4 w-80 bg-gray-200 rounded mx-auto" />
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          {/* Search Skeleton */}
          <div className="h-12 bg-gray-200 rounded-lg w-full md:w-1/3" />

          {/* Filter Skeleton */}
          <div className="h-12 bg-gray-200 rounded-lg w-full md:w-52" />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-md p-3 sm:p-4 flex flex-col">
      {/* Image */}
      <div className="h-32 sm:h-40 md:h-48 w-full bg-gray-200 rounded-lg mb-3" />

      {/* Product Name */}
      <div className="space-y-2 mb-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
      </div>

      {/* Price */}
      <div className="h-5 bg-gray-300 rounded w-20 mb-4" />

      {/* Button */}
      <div className="mt-auto">
        <div className="h-10 bg-gray-200 rounded-lg w-full" />
      </div>
    </div>
  );
}
