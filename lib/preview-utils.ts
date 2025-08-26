import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"
import remarkGfm from "remark-gfm"
import remarkToc from "remark-toc"
import type { BlogPost } from "./blog-utils"

export async function previewMarkdown(markdownContent: string): Promise<Partial<BlogPost>> {
  // Use gray-matter to parse the post metadata section
  const matterResult = matter(markdownContent)

  // Use remark to convert markdown into HTML string
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkToc, { heading: "Table of Contents" })
    .use(html)
    .process(matterResult.content)

  const contentHtml = processedContent.toString()

  // Calculate reading time
  const wordCount = matterResult.content.split(/\s+/).length
  const readingTime = Math.ceil(wordCount / 200) + " min read"

  // Extract table of contents
  const tocMatch = contentHtml.match(/<h2 id="table-of-contents">Table of Contents<\/h2>[\s\S]*?<\/ul>/i)
  const tableOfContents = tocMatch ? tocMatch[0] : ""

  // Ensure tags are in the correct format
  const tags = Array.isArray(matterResult.data.tags)
    ? matterResult.data.tags
    : matterResult.data.tags?.split(",").map((tag: string) => tag.trim()) || []

  return {
    title: matterResult.data.title || "Untitled",
    date: matterResult.data.date || new Date().toISOString(),
    author: matterResult.data.author || "Anonymous",
    excerpt: matterResult.data.excerpt || matterResult.content.slice(0, 150) + "...",
    content: matterResult.content,
    contentHtml,
    tags,
    coverImage: matterResult.data.coverImage || "",
    readingTime,
    tableOfContents,
  }
}
