import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function BlogNotFound() {
  return (
    <div className="container py-24 text-center">
      <h1 className="text-4xl font-bold mb-6">Blog Not Found</h1>
      <p className="text-xl text-muted-foreground mb-8">
        The blog post you're looking for doesn't exist or has been removed.
      </p>
      <Link href="/blogs">
        <Button>Back to Blogs</Button>
      </Link>
    </div>
  )
}
