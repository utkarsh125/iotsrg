import { Skeleton } from "@/components/ui/skeleton"
import { Card } from "@/components/ui/card"

export default function EventsLoading() {
  return (
    <div className="container py-16 space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Skeleton className="h-12 w-64 mx-auto" />
        <Skeleton className="h-6 w-full max-w-lg mx-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Filter skeleton */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Skeleton className="h-9 w-24" />
            </div>
            <Skeleton className="h-40 w-full rounded-lg" />
          </div>

          <div className="flex gap-2 mb-8">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="space-y-6">
            {Array(3)
              .fill(0)
              .map((_, index) => (
                <Card key={index} className="overflow-hidden border-0 shadow-md">
                  <div className="p-6 flex flex-col md:flex-row gap-6 items-start">
                    <div className="flex-1 space-y-4">
                      <div>
                        <Skeleton className="h-4 w-32 mb-1" />
                        <Skeleton className="h-8 w-3/4 mb-2" />
                        <Skeleton className="h-6 w-1/2" />
                      </div>

                      <Skeleton className="h-4 w-full" />

                      {/* Filter badges skeleton */}
                      <div className="flex gap-2">
                        <Skeleton className="h-5 w-16 rounded-full" />
                        <Skeleton className="h-5 w-24 rounded-full" />
                      </div>

                      {/* Tags skeleton */}
                      <div className="flex flex-wrap gap-1.5">
                        <Skeleton className="h-4 w-12 rounded" />
                        <Skeleton className="h-4 w-14 rounded" />
                        <Skeleton className="h-4 w-10 rounded" />
                      </div>

                      <Skeleton className="h-10 w-32" />
                    </div>

                    <Skeleton className="w-full md:w-40 h-40 rounded-md flex-shrink-0 order-first md:order-last" />
                  </div>
                </Card>
              ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Skeleton className="h-8 w-8" />
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-7 gap-1 mb-2">
                {Array(7)
                  .fill(0)
                  .map((_, index) => (
                    <Skeleton key={index} className="h-4 w-full" />
                  ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array(42)
                  .fill(0)
                  .map((_, index) => (
                    <Skeleton key={index} className="h-9 w-full rounded-md" />
                  ))}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <Skeleton className="h-6 w-40 mb-4" />
            <Skeleton className="h-4 w-full mb-4" />
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
