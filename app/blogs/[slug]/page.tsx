import { ArrowLeft, Calendar, Clock, User } from "lucide-react"

import Image from "next/image"
import Link from "next/link"
import TableOfContents from "@/components/table-of-contents"
import { formatDate } from "@/lib/utils"
import { getBlogPostBySlug } from "@/lib/blog-utils"
import { notFound } from "next/navigation"

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: "Blog Not Found",
    }
  }

  return {
    title: `${post.title} | IoT Security Research Group`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {

  const  { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="container px-4 sm:px-6 py-6 md:py-12 overflow-x-hidden">
      <div className="mb-6 md:mb-8">
        <Link href="/blogs" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all blogs</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        {/* Main content - takes 3 columns on large screens */}
        <div className="lg:col-span-3 order-2 lg:order-1 overflow-x-hidden min-w-0">
          <article className="w-full max-w-none overflow-x-hidden">
            <header className="mb-6 md:mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight">{post.title}</h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground mb-4 md:mb-6">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(post.date)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{post.readingTime}</span>
                </div>
              </div>

              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blogs?tag=${encodeURIComponent(tag)}`}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full hover:bg-primary/20 transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              )}

              {post.coverImage && (
                <div className="relative aspect-video w-full mb-6 md:mb-8 rounded-lg overflow-hidden">
                  <Image
                    src={post.coverImage || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw"
                  />
                </div>
              )}
            </header>

            {/* Mobile-optimized content wrapper */}
            <div
              className="
                prose prose-sm sm:prose-base lg:prose-lg 
                dark:prose-invert 
                max-w-none 
                w-full
                overflow-x-hidden
                prose-img:w-full prose-img:max-w-full prose-img:h-auto prose-img:rounded-lg
                prose-video:w-full prose-video:max-w-full prose-video:h-auto prose-video:rounded-lg
                prose-iframe:w-full prose-iframe:max-w-full prose-iframe:aspect-video prose-iframe:rounded-lg
                prose-pre:overflow-x-auto prose-pre:max-w-full
                prose-table:overflow-x-auto prose-table:max-w-full
                [&_*]:max-w-full [&_*]:box-border
                [&_img]:w-full [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-lg
                [&_video]:w-full [&_video]:max-w-full [&_video]:h-auto [&_video]:rounded-lg
                [&_iframe]:w-full [&_iframe]:max-w-full [&_iframe]:aspect-video [&_iframe]:rounded-lg [&_iframe]:min-w-0
                [&_embed]:w-full [&_embed]:max-w-full [&_embed]:h-auto [&_embed]:rounded-lg
                [&_object]:w-full [&_object]:max-w-full [&_object]:h-auto [&_object]:rounded-lg
                [&_pre]:overflow-x-auto [&_pre]:max-w-full [&_pre]:text-sm
                [&_table]:overflow-x-auto [&_table]:max-w-full [&_table]:block [&_table]:whitespace-nowrap
                break-words
              "
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </article>
        </div>

        {/* Table of contents sidebar - takes 1 column on large screens, positioned on the right */}
        <div className="lg:col-span-1 order-1 lg:order-2 mb-6 lg:mb-0 px-2 sm:px-0">
          <div className="sticky top-6">
            <TableOfContents html={post.contentHtml} />
          </div>
        </div>
      </div>
    </div>
  )
}