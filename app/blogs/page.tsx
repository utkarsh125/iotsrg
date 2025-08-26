import { getAllBlogPosts, getAllTags, getBlogPostsByTag, searchBlogPosts } from "@/lib/blog-utils"

import BlogCard from "@/components/blog-card"
import BlogSearch from "@/components/blog-search"
import TagList from "@/components/tag-list"

export const metadata = {
  title: "Blogs | IoT Security Research Group",
  description: "Read the latest blogs from the IoT Security Research Group",
}

interface BlogsPageProps {
  searchParams?: {
    q?: string
    tag?: string
  }
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  // const query = searchParams?.q || ""
  // const tag = searchParams?.tag || ""

  //Fixing the await error
  const params = await searchParams
  const query = params?.q || ""
  const tag = params?.tag || ""
  // Get all tags for the sidebar
  const allTags = getAllTags()

  // Get filtered blog posts based on search query and/or tag
  const blogs = tag ? getBlogPostsByTag(tag) : query ? searchBlogPosts(query) : getAllBlogPosts()

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8 gradient-heading-1">Blogs</h1>

      <div className="mb-8 space-y-4">
        <BlogSearch />
        <div className="lg:hidden">
          <TagList tags={allTags} activeTag={tag} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Tags sidebar - desktop only */}
        <div className="hidden lg:block lg:col-span-1">
          <TagList tags={allTags} activeTag={tag} />
        </div>

        {/* Blog posts */}
        <div className="lg:col-span-3">
          {blogs.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <h2 className="text-2xl font-medium mb-4">No blogs found</h2>
              <p className="text-muted-foreground">
                {query || tag
                  ? `No results for ${query ? `"${query}"` : ""} ${tag ? `#${tag}` : ""}`
                  : "No blogs published yet. Check back soon for new content!"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog.slug} post={blog} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
