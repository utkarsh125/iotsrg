import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export default function EventLoading() {
  return (
    <div className="container py-16 space-y-12">
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 w-32" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left column - Event image and details */}
        <div className="md:col-span-1 space-y-6">
          <Skeleton className="aspect-[3/4] w-full rounded-lg" />

          <Card>
            <CardContent className="p-6 space-y-4">
              <Skeleton className="h-6 w-40 mb-4" />

              {Array(3)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Skeleton className="h-5 w-5 mt-0.5" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-5 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                ))}

              <Skeleton className="h-6 w-32 mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Right column - Event content */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-12 w-3/4 mb-2" />
            <Skeleton className="h-8 w-1/2 mb-4" />

            <div className="flex flex-wrap gap-2">
              {Array(3)
                .fill(0)
                .map((_, i) => (
                  <Skeleton key={i} className="h-8 w-20 rounded-full" />
                ))}
            </div>
          </div>

          <div className="space-y-4">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>

          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <div className="space-y-4">
              {Array(3)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="border-l-2 border-muted pl-4 py-2">
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-5 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
