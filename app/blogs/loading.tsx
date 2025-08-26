import { Skeleton } from "@/components/ui/skeleton"

export default function BlogsLoading() {
  return (
    <div className="container py-12">
      <Skeleton className="h-12 w-64 mb-8" />

      <Skeleton className="h-10 w-full mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Tags sidebar skeleton */}
        <div className="lg:col-span-1">
          <Skeleton className="h-8 w-32 mb-4" />
          <div className="space-y-2">
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <Skeleton key={i} className="h-6 w-24" />
              ))}
          </div>
        </div>

        {/* Blog posts skeleton */}
        <div className="lg:col-span-3 space-y-8">
          {Array(3)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="border rounded-lg overflow-hidden">
                <Skeleton className="h-64 w-full" />
                <div className="p-5 space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <div className="flex gap-2">
                    {Array(3)
                      .fill(0)
                      .map((_, j) => (
                        <Skeleton key={j} className="h-6 w-16 rounded-full" />
                      ))}
                  </div>
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
