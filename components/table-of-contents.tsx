"use client"

import { ChevronDown, ChevronUp, List } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

interface TableOfContentsProps {
  html: string
}

export default function TableOfContents({ html }: TableOfContentsProps) {
  const [toc, setToc] = useState<string>("")
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // useEffect(() => {
  //   // Extract headings from HTML but skip the table of contents section itself
  //   const parser = new DOMParser()
  //   const doc = parser.parseFromString(html, "text/html")

  //   // Remove the existing table of contents section if it exists
  //   const existingToc = doc.querySelector('h2[id="table-of-contents"]')
  //   if (existingToc) {
  //     // Find the next heading or major element after TOC to know where to stop removing
  //     let nextElement = existingToc.nextElementSibling
  //     while (nextElement && !["H2", "H3", "H4"].includes(nextElement.tagName)) {
  //       const current = nextElement
  //       nextElement = nextElement.nextElementSibling
  //       // Remove the element that belongs to TOC
  //       current.remove()
  //     }
  //     // Remove the TOC heading itself
  //     existingToc.remove()
  //   }

  //   //get all remaining headings
  //   const headings = Array.from(doc.querySelectorAll("h2")).filter(
  //     (heading) => heading.id && heading.id !== "table-of-contents",
  //   )

  //   if (headings.length > 0) {
  //     setToc(
  //       `<ul class="space-y-2">${headings
  //         .map((heading) => {
  //           const id = heading.id
  //           const text = heading.textContent
  //           const level = Number.parseInt(heading.tagName.substring(1))
  //           const indentClass = level === 2 ? "" : `ml-${(level - 2) * 4}`
  //           return `<li class="${indentClass}"><a href="#${id}" data-toc-link>${text}</a></li>`
  //         })
  //         .join("")}</ul>`,
  //     )
  //   } else {
  //     setToc("")
  //   }
  // }, [html])


  useEffect(() => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  // (remove any existing TOC section here…)

  // first try h2, then h3 if none
  let headings = Array.from(doc.querySelectorAll("h2")).filter(
    (h) => h.id && h.id !== "table-of-contents"
  );
  if (!headings.length) {
    headings = Array.from(doc.querySelectorAll("h3")).filter(
      (h) => h.id && h.id !== "table-of-contents"
    );
  }

  if (headings.length) {
    setToc(
      `<ul class="space-y-2">${headings
        .map((heading) => {
          const id = heading.id;
          const text = heading.textContent;
          return `<li><a href="#${id}" data-toc-link>${text}</a></li>`;
        })
        .join("")}</ul>`
    );
  } else {
    setToc("");
  }
}, [html]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Add click event listeners to TOC links for smooth scrolling
  useEffect(() => {
    const handleTocLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.matches("a[data-toc-link], a[data-toc-link] *")) {
        e.preventDefault()
        const href = target.closest("a")?.getAttribute("href")
        if (href && href.startsWith("#")) {
          const targetId = href.substring(1)
          const targetElement = document.getElementById(targetId)

          if (targetElement) {
            // Close the mobile TOC if it's open
            setIsOpen(false)

            // Calculate offset for fixed header (adjust this value based on your header height)
            const headerOffset = 100
            const elementPosition = targetElement.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset

            // Scroll to the target element with smooth behavior
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            })

            // Update URL hash without jumping
            window.history.pushState(null, "", href)
          }
        }
      }
    }

    document.addEventListener("click", handleTocLinkClick)
    return () => {
      document.removeEventListener("click", handleTocLinkClick)
    }
  }, [])

  if (!toc) return null

  return (
    <div ref={dropdownRef}>
      {/* Mobile view - dropdown */}
      <div className="lg:hidden relative z-10">
        <Button
          variant="outline"
          className="w-full flex justify-between items-center mb-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="flex items-center">
            <List className="h-4 w-4 mr-2" />
            Table of Contents
          </span>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 p-4 border rounded-md bg-background shadow-md mt-1 z-20">
            <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: toc }} />
          </div>
        )}
      </div>

      {/* Desktop view - sticky sidebar */}
      <div className="hidden lg:block sticky top-24">
        <div className="border rounded-md p-4 bg-background/50">
          <h3 className="text-lg font-semibold mb-4">Table of Contents</h3>
          <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: toc }} />
        </div>
      </div>
    </div>
  )
}
