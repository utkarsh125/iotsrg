import { ArrowLeft, Calendar, Clock, User } from "lucide-react"

import Link from "next/link"
import TableOfContents from "@/components/table-of-contents"
import { formatDate } from "@/lib/utils"
import { getResearchPaperBySlug } from "@/lib/research-utils"
import { notFound } from "next/navigation"

interface ResearchPaperPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ResearchPaperPageProps) {
  

  const { slug } = await params

  const paper = await getResearchPaperBySlug(slug)

  if (!paper) {
    return {
      title: "Research Paper Not Found",
    }
  }

  return {
    title: `${paper.title} | IoT Security Research Group`,
    description: paper.excerpt,
  }
}

export default async function ResearchPaperPage({ params }: ResearchPaperPageProps) {

  const { slug } = await params
  const paper = await getResearchPaperBySlug(slug)

  if (!paper) {
    notFound()
  }

  return (
    <div className="container py-6 md:py-12">
      <div className="mb-6 md:mb-8">
        <Link href="/research" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all research papers</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        {/* Main content - takes 3 columns on large screens */}
        <div className="lg:col-span-3 order-2 lg:order-1">
          <article className="prose dark:prose-invert max-w-none">
            <header className="not-prose mb-6 md:mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">{paper.title}</h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground mb-4 md:mb-6">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{paper.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(paper.date)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{paper.readingTime}</span>
                </div>
              </div>
            </header>

            <div
              className="prose dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: paper.contentHtml }}
            />
          </article>
        </div>

        {/* Table of contents sidebar - takes 1 column on large screens, positioned on the right */}
        <div className="lg:col-span-1 order-1 lg:order-2 mb-6 lg:mb-0">
          <TableOfContents html={paper.contentHtml} />
        </div>
      </div>
    </div>
  )
}
