import { Skeleton } from "@/components/ui/skeleton"

export default function BlogPostLoading() {
  return (
    <div className="container py-12">
      <Skeleton className="h-6 w-32 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content skeleton */}
        <div className="lg:col-span-3">
          <article>
            <header className="mb-8">
              <Skeleton className="h-12 w-3/4 mb-4" />

              <div className="flex flex-wrap gap-4 mb-6">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-32" />
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {Array(4)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} className="h-7 w-20 rounded-full" />
                  ))}
              </div>

              <Skeleton className="h-80 w-full rounded-lg mb-8" />
            </header>

            <div className="space-y-4">
              {Array(10)
                .fill(0)
                .map((_, i) => (
                  <Skeleton key={i} className="h-5 w-full" />
                ))}

              <div className="py-4">
                <Skeleton className="h-10 w-3/4 mb-4" />
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} className="h-5 w-full mb-2" />
                  ))}
              </div>

              {Array(10)
                .fill(0)
                .map((_, i) => (
                  <Skeleton key={i} className="h-5 w-full" />
                ))}
            </div>
          </article>
        </div>

        {/* Table of contents skeleton */}
        <div className="lg:col-span-1">
          <Skeleton className="h-8 w-40 mb-4" />
          <div className="space-y-2">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <Skeleton key={i} className="h-5 w-full" />
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
