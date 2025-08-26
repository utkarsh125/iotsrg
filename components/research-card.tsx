"use client"

import Link from "next/link"
import { formatDate } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Calendar, User } from "lucide-react"
import type { ResearchPaper } from "@/lib/research-utils"

interface ResearchCardProps {
  paper: ResearchPaper
}

export default function ResearchCard({ paper }: ResearchCardProps) {
  return (
    <Link href={`/research/${paper.slug}`} className="block group h-full">
      <Card className="overflow-hidden h-full transition-all hover:shadow-md flex flex-col">
        <CardContent className="p-5 flex-1 flex flex-col">
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {paper.title}
          </h3>

          <p className="text-muted-foreground mb-4 line-clamp-3 flex-grow">{paper.excerpt}</p>

          <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-x-4 gap-y-2">
            <div className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" />
              <span className="truncate max-w-[100px]">{paper.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(paper.date)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{paper.readingTime}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
