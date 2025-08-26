"use client"

import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Hash } from "lucide-react"

interface TagListProps {
  tags: string[]
  activeTag?: string
  className?: string
}

export default function TagList({ tags, activeTag, className }: TagListProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleDropdown = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Mobile Dropdown */}
      <div className="lg:hidden">
        <Button variant="outline" className="w-full flex justify-between items-center" onClick={toggleDropdown}>
          <div className="flex items-center">
            <Hash className="h-4 w-4 mr-2" />
            {activeTag ? `#${activeTag}` : "All Tags"}
          </div>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>

        {isOpen && (
          <div className="mt-2 p-2 border rounded-md bg-background shadow-md">
            <Link
              href="/blogs"
              className={cn(
                "block py-2 px-3 rounded-md hover:bg-muted transition-colors",
                !activeTag && "bg-primary/10 text-primary font-medium",
              )}
              onClick={() => setIsOpen(false)}
            >
              All Posts
            </Link>
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/blogs?tag=${encodeURIComponent(tag)}`}
                className={cn(
                  "block py-2 px-3 rounded-md hover:bg-muted transition-colors",
                  activeTag === tag && "bg-primary/10 text-primary font-medium",
                )}
                onClick={() => setIsOpen(false)}
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <h2 className="text-xl font-semibold border-b pb-2">Tags</h2>
        <div className="space-y-2 mt-4">
          <Link
            href="/blogs"
            className={cn("block hover:text-primary transition-colors", !activeTag && "font-medium text-primary")}
          >
            All Posts
          </Link>
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/blogs?tag=${encodeURIComponent(tag)}`}
              className={cn(
                "block hover:text-primary transition-colors",
                activeTag === tag && "font-medium text-primary",
              )}
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
