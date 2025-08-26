import fs from "fs"
import matter from "gray-matter"
import path from "path"
import rehypeRaw from "rehype-raw"
import rehypeSlug from "rehype-slug"
import rehypeStringify from "rehype-stringify"
import remarkGfm from "remark-gfm"
import remarkParse from "remark-parse"
import remarkRehype from "remark-rehype"
import remarkToc from "remark-toc"
import { slugify } from "./utils"
import { unified } from "unified"

const markdownDirectory = path.join(process.cwd(), "app/markdown")

// Ensure markdown directory exists
if (!fs.existsSync(markdownDirectory)) {
  try {
    fs.mkdirSync(markdownDirectory, { recursive: true })
  } catch (error) {
    console.error("Failed to create markdown directory:", error)
  }
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  author: string
  excerpt: string
  content: string
  contentHtml: string
  tags: string[]
  coverImage?: string
  readingTime: string
  tableOfContents?: string
  published?: boolean
  publishedAt?: string
}

export function getAllBlogPosts(onlyPublished = true): BlogPost[] {
  if (!fs.existsSync(markdownDirectory)) {
    console.warn("Markdown directory does not exist:", markdownDirectory)
    return []
  }

  const fileNames = fs.readdirSync(markdownDirectory)
  const allPosts = fileNames
    .filter((file) => file.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "")
      const fullPath = path.join(markdownDirectory, fileName)
      const raw = fs.readFileSync(fullPath, "utf-8")
      const { data, content } = matter(raw)

      const wordCount = content.split(/\s+/).length
      const readingTime = Math.ceil(wordCount / 200) + " min read"
      const tags = Array.isArray(data.tags)
        ? data.tags
        : (data.tags || "")
            .split(",")
            .map((t: string) => t.trim())
            .filter(Boolean)
      const published = data.published !== false

      return {
        slug,
        title: data.title || "Untitled",
        date: data.date || new Date().toISOString(),
        author: data.author || "Anonymous",
        excerpt: data.excerpt || content.slice(0, 150) + "...",
        content,
        contentHtml: "",
        tags,
        coverImage: data.coverImage || "",
        readingTime,
        published,
        publishedAt: data.publishedAt || data.date || new Date().toISOString(),
      }
    })

  const filtered = onlyPublished ? allPosts.filter((p) => p.published) : allPosts
  return filtered.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getAllTags(): string[] {
  const posts = getAllBlogPosts()
  const tagsSet = new Set<string>()
  posts.forEach((post) => post.tags.forEach((tag) => tagsSet.add(tag)))
  return Array.from(tagsSet).sort()
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    if (!fs.existsSync(markdownDirectory)) return null

    const fullPath = path.join(markdownDirectory, `${slug}.md`)
    if (!fs.existsSync(fullPath)) return null

    const raw = fs.readFileSync(fullPath, "utf-8")
    const { data, content } = matter(raw)

    const file = await unified()
      .use(remarkParse)
      .use(remarkGfm)
      // .use(remarkToc, { heading: "Table of Contents", maxDepth: 3 })
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeRaw)
      .use(rehypeSlug)
      .use(rehypeStringify)
      .process(content)

    const contentHtml = String(file)
    const wordCount = content.split(/\s+/).length
    const readingTime = Math.ceil(wordCount / 200) + " min read"
    const tags = Array.isArray(data.tags)
      ? data.tags
      : (data.tags || "")
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean)
    const published = data.published !== false

    return {
      slug,
      title: data.title || "Untitled",
      date: data.date || new Date().toISOString(),
      author: data.author || "Anonymous",
      excerpt: data.excerpt || content.slice(0, 150) + "...",
      content,
      contentHtml,
      tags,
      coverImage: data.coverImage || "",
      readingTime,
      published,
      publishedAt: data.publishedAt || data.date || new Date().toISOString(),
    }
  } catch (error) {
    console.error(`Error getting blog post for slug ${slug}:`, error)
    return null
  }
}

export function searchBlogPosts(query: string): BlogPost[] {
  const posts = getAllBlogPosts()
  if (!query) return posts
  const terms = query.toLowerCase().split(/\s+/)
  return posts.filter((p) =>
    terms.every((t) =>
      `${p.title} ${p.content} ${p.excerpt} ${p.tags.join(" ")}`
        .toLowerCase()
        .includes(t)
    )
  )
}

export function getBlogPostsByTag(tag: string): BlogPost[] {
  const posts = getAllBlogPosts()
  return tag ? posts.filter((p) => p.tags.includes(tag)) : posts
}

export async function createBlogPost(
  blogData: Partial<BlogPost>
): Promise<{ success: boolean; slug?: string; message?: string }> {
  try {
    const slug = blogData.slug || slugify(blogData.title || "untitled")
    const filePath = path.join(markdownDirectory, `${slug}.md`)
    if (fs.existsSync(filePath)) {
      return { success: false, message: "A blog post with this slug already exists" }
    }

    const frontmatter = {
      title: blogData.title || "Untitled",
      date: blogData.date || new Date().toISOString(),
      author: blogData.author || "Anonymous",
      excerpt: blogData.excerpt || "",
      tags: blogData.tags || [],
      coverImage: blogData.coverImage || "",
      published: blogData.published !== false,
      publishedAt: blogData.publishedAt || new Date().toISOString(),
    }
    const md = matter.stringify(blogData.content || "", frontmatter)
    fs.writeFileSync(filePath, md)

    return { success: true, slug }
  } catch (error) {
    console.error("Error creating blog post:", error)
    return { success: false, message: "Failed to create blog post" }
  }
}

export async function updateBlogPost(
  slug: string,
  blogData: Partial<BlogPost>
): Promise<{ success: boolean; slug?: string; message?: string }> {
  try {
    const oldPath = path.join(markdownDirectory, `${slug}.md`)
    if (!fs.existsSync(oldPath)) {
      return { success: false, message: "Blog post not found" }
    }
    const raw = fs.readFileSync(oldPath, "utf-8")
    const { data: existingFrontmatter, content: existingContent } = matter(raw)

    const newSlug = blogData.slug && blogData.slug !== slug ? blogData.slug : slug
    const front = { ...existingFrontmatter, ...blogData }
    const md = matter.stringify(blogData.content || existingContent, front)

    if (newSlug !== slug) fs.unlinkSync(oldPath)
    fs.writeFileSync(path.join(markdownDirectory, `${newSlug}.md`), md)

    return { success: true, slug: newSlug }
  } catch (error) {
    console.error("Error updating blog post:", error)
    return { success: false, message: "Failed to update blog post" }
  }
}

export async function deleteBlogPost(slug: string): Promise<{ success: boolean; message?: string }> {
  try {
    const filePath = path.join(markdownDirectory, `${slug}.md`)
    if (!fs.existsSync(filePath)) {
      return { success: false, message: "Blog post not found" }
    }
    fs.unlinkSync(filePath)
    return { success: true }
  } catch (error) {
    console.error("Error deleting blog post:", error)
    return { success: false, message: "Failed to delete blog post" }
  }
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  return getBlogPostBySlug(id)
}
