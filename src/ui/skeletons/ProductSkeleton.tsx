// components/ui/skeletons/ProductSkeleton.tsx
const ProductSkeleton = () => {
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm animate-pulse">
      {/* Image Placeholder */}
      <div className="aspect-[4/3] bg-gray-200 w-full" />

      {/* Content Placeholder */}
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="flex justify-between items-center">
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
    </div>
  )
}

export default ProductSkeleton
