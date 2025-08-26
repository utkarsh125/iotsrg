"use client"

import { useState, useEffect } from "react"
import { previewMarkdown } from "@/lib/preview-utils"
import { formatDate } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { User, Calendar, Clock } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface MarkdownPreviewProps {
  initialMarkdown?: string
}

export default function MarkdownPreview({ initialMarkdown = "" }: MarkdownPreviewProps) {
  const [markdown, setMarkdown] = useState(initialMarkdown)
  const [preview, setPreview] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const updatePreview = async () => {
      if (!markdown.trim()) {
        setPreview(null)
        return
      }

      setIsLoading(true)
      try {
        const previewData = await previewMarkdown(markdown)
        setPreview(previewData)
      } catch (error) {
        console.error("Error previewing markdown:", error)
      } finally {
        setIsLoading(false)
      }
    }

    const debounce = setTimeout(() => {
      updatePreview()
    }, 500)

    return () => clearTimeout(debounce)
  }, [markdown])

  return (
    <div className="border rounded-lg overflow-hidden">
      <Tabs defaultValue="edit">
        <TabsList className="w-full">
          <TabsTrigger value="edit" className="flex-1">
            Edit
          </TabsTrigger>
          <TabsTrigger value="preview" className="flex-1">
            Preview
          </TabsTrigger>
        </TabsList>
        <TabsContent value="edit" className="p-0">
          <Textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Write your markdown here..."
            className="min-h-[500px] rounded-none border-0 resize-none focus-visible:ring-0"
          />
        </TabsContent>
        <TabsContent value="preview" className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">
              <Skeleton className="h-10 w-3/4" />
              <div className="flex gap-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-32" />
              </div>
              <div className="space-y-2">
                {Array(10)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} className="h-4 w-full" />
                  ))}
              </div>
            </div>
          ) : preview ? (
            <div className="p-6">
              <h1 className="text-2xl font-bold mb-4">{preview.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{preview.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(preview.date)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{preview.readingTime}</span>
                </div>
              </div>
              {preview.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {preview.tags.map((tag: string, index: number) => (
                    <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <div
                className="prose dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: preview.contentHtml }}
              />
            </div>
          ) : (
            <div className="p-6 text-center text-muted-foreground">
              <p>Enter some markdown to see a preview</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
