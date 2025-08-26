import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ResearchPaperNotFound() {
  return (
    <div className="container py-24 text-center">
      <h1 className="text-4xl font-bold mb-6">Research Paper Not Found</h1>
      <p className="text-xl text-muted-foreground mb-8">
        The research paper you're looking for doesn't exist or has been removed.
      </p>
      <Link href="/research">
        <Button>Back to Research</Button>
      </Link>
    </div>
  )
}
