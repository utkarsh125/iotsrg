import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

// Function to get all images from a specific event directory
function getImagesFromEventDir(eventDir: string, eventName: string): { path: string; name: string }[] {
  const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"]
  let results: { path: string; name: string }[] = []

  try {
    // Check if directory exists
    if (!fs.existsSync(eventDir)) {
      return results
    }

    // Read directory contents
    const items = fs.readdirSync(eventDir, { withFileTypes: true })

    // Process each item
    for (const item of items) {
      const fullPath = path.join(eventDir, item.name)

      if (item.isFile()) {
        // If it's a file, check if it's an image
        const ext = path.extname(item.name).toLowerCase()
        if (imageExtensions.includes(ext)) {
          // Create web-friendly path
          const webPath = `/gallery/${eventName}/${item.name}`
          const imageName = item.name.replace(/\.[^/.]+$/, "") || "Untitled"

          // Only add if path is valid
          if (webPath && webPath.trim() !== "") {
            results.push({
              path: webPath,
              name: imageName,
            })
          }
        }
      }
    }
  } catch (error) {
    console.error(`Error reading event directory ${eventName}:`, error)
  }

  return results
}

// Function to format event name for display
function formatEventName(eventName: string): string {
  // Convert camelCase or snake_case to Title Case
  return eventName
    .replace(/([a-z])([A-Z])/g, '$1 $2') // Handle camelCase
    .replace(/[_-]/g, ' ') // Replace underscores and hyphens with spaces
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

export async function GET() {
  try {
    const galleryDir = path.join(process.cwd(), "public/gallery")

    // Create the directory if it doesn't exist
    if (!fs.existsSync(galleryDir)) {
      fs.mkdirSync(galleryDir, { recursive: true })
      return NextResponse.json({ events: [] })
    }

    // Get all subdirectories (events)
    const items = fs.readdirSync(galleryDir, { withFileTypes: true })
    const eventDirs = items.filter(item => item.isDirectory())

    // Process each event directory
    const events = eventDirs.map(eventDir => {
      const eventName = eventDir.name
      const eventPath = path.join(galleryDir, eventName)
      const images = getImagesFromEventDir(eventPath, eventName)
      
      // Sort images by name
      images.sort((a, b) => a.name.localeCompare(b.name))

      return {
        eventName,
        displayName: formatEventName(eventName),
        images
      }
    })

    // Filter out events with no images and sort by event name
    const validEvents = events
      .filter(event => event.images.length > 0)
      .sort((a, b) => a.eventName.localeCompare(b.eventName))

    return NextResponse.json({ events: validEvents })
  } catch (error) {
    console.error("Error in gallery API:", error)
    return NextResponse.json({ events: [] })
  }
}