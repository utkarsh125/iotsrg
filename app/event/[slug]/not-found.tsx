import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function EventNotFound() {
  return (
    <div className="container py-24 text-center">
      <h1 className="text-4xl font-bold mb-6 gradient-heading-1">Event Not Found</h1>
      <p className="text-xl text-muted-foreground mb-8">
        The event you're looking for doesn't exist or has been removed.
      </p>
      <Button asChild className="elevated-button">
        <Link href="/events">Back to Events</Link>
      </Button>
    </div>
  )
}
