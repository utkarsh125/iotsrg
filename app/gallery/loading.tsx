import { Skeleton } from "@/components/ui/skeleton"

export default function GalleryLoading() {
  return (
    <div className="container py-16 space-y-8">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Skeleton className="h-12 w-64 mx-auto" />
        <Skeleton className="h-6 w-full max-w-lg mx-auto" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array(12)
          .fill(0)
          .map((_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="aspect-square rounded-lg w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
      </div>
    </div>
  )
}
