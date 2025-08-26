import ResearchCard from "@/components/research-card"
import { getAllResearchPapers } from "@/lib/research-utils"

export const metadata = {
  title: "Research | IoT Security Research Group",
  description: "Read the latest research papers from the IoT Security Research Group",
}

export default function ResearchPage() {
  // Get all research papers
  const papers = getAllResearchPapers()

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8 gradient-heading-1">Research Papers</h1>

      <div className="mb-8">
        <p className="text-muted-foreground">
          Explore our latest research papers on IoT security, vulnerabilities, and best practices.
        </p>
      </div>

      {/* Research papers */}
      <div>
        {papers.length === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-lg">
            <h2 className="text-2xl font-medium mb-4">No research papers found</h2>
            <p className="text-muted-foreground">But they are coming soon, make sure to come back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {papers.map((paper) => (
              <ResearchCard key={paper.slug} paper={paper} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
