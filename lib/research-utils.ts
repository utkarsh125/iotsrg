import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"
import remarkGfm from "remark-gfm"
import remarkToc from "remark-toc"
import rehypeSlug from "rehype-slug"

const markdownDirectory = path.join(process.cwd(), "app/md-research")

// Ensure markdown directory exists
if (!fs.existsSync(markdownDirectory)) {
  try {
    fs.mkdirSync(markdownDirectory, { recursive: true })
  } catch (error) {
    console.error("Failed to create markdown directory:", error)
  }
}

export interface ResearchPaper {
  slug: string
  title: string
  date: string
  author: string
  excerpt: string
  content: string
  contentHtml: string
  readingTime: string
  tableOfContents?: string
  published?: boolean
  publishedAt?: string
}

export function getAllResearchPapers(onlyPublished = true): ResearchPaper[] {
  // Check if markdown directory exists
  if (!fs.existsSync(markdownDirectory)) {
    console.warn("Markdown directory does not exist:", markdownDirectory)
    return []
  }

  // Get file names under /md-research
  const fileNames = fs.readdirSync(markdownDirectory)
  const allPapersData = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      // Remove ".md" from file name to get slug
      const slug = fileName.replace(/\.md$/, "")

      // Read markdown file as string
      const fullPath = path.join(markdownDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, "utf8")

      // Use gray-matter to parse the post metadata section
      const matterResult = matter(fileContents)

      // Calculate reading time (average reading speed: 200 words per minute)
      const wordCount = matterResult.content.split(/\s+/).length
      const readingTime = Math.ceil(wordCount / 200) + " min read"

      // Check if the paper is published
      const published = matterResult.data.published !== false // Default to true if not specified

      // Return the combined data
      return {
        slug,
        title: matterResult.data.title || "Untitled",
        date: matterResult.data.date || new Date().toISOString(),
        author: matterResult.data.author || "Anonymous",
        excerpt: matterResult.data.excerpt || matterResult.content.slice(0, 150) + "...",
        content: matterResult.content,
        contentHtml: "",
        readingTime,
        published,
        publishedAt: matterResult.data.publishedAt || matterResult.data.date || new Date().toISOString(),
      }
    })

  // Filter published papers if required
  const filteredPapers = onlyPublished ? allPapersData.filter((paper) => paper.published) : allPapersData

  // Sort papers by date
  return filteredPapers.sort((a, b) => {
    if (a.date < b.date) {
      return 1
    } else {
      return -1
    }
  })
}

export async function getResearchPaperBySlug(slug: string): Promise<ResearchPaper | null> {
  try {
    // Check if markdown directory exists
    if (!fs.existsSync(markdownDirectory)) {
      console.warn("Markdown directory does not exist:", markdownDirectory)
      return null
    }

    const fullPath = path.join(markdownDirectory, `${slug}.md`)

    // Check if file exists
    if (!fs.existsSync(fullPath)) {
      console.warn("Markdown file does not exist:", fullPath)
      return null
    }

    const fileContents = fs.readFileSync(fullPath, "utf8")

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents)

    // Use remark to convert markdown into HTML string
    const processedContent = await remark()
      .use(remarkGfm)
      .use(rehypeSlug) // Add IDs to headings
      .use(remarkToc, { heading: "Table of Contents", maxDepth: 3 })
      .use(html, { sanitize: false }) // Disable sanitization to preserve IDs
      .process(matterResult.content)

    const contentHtml = processedContent.toString()

    // Calculate reading time
    const wordCount = matterResult.content.split(/\s+/).length
    const readingTime = Math.ceil(wordCount / 200) + " min read"

    // Check if the paper is published
    const published = matterResult.data.published !== false // Default to true if not specified

    return {
      slug,
      title: matterResult.data.title || "Untitled",
      date: matterResult.data.date || new Date().toISOString(),
      author: matterResult.data.author || "Anonymous",
      excerpt: matterResult.data.excerpt || matterResult.content.slice(0, 150) + "...",
      content: matterResult.content,
      contentHtml,
      readingTime,
      published,
      publishedAt: matterResult.data.publishedAt || matterResult.data.date || new Date().toISOString(),
    }
  } catch (error) {
    console.error(`Error getting research paper for slug ${slug}:`, error)
    return null
  }
}
