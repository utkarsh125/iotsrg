const fs = require("fs")
const path = require("path")

// Define the path to the markdown directory
const markdownDir = path.join(process.cwd(), "app/markdown")

// Check if the directory exists
if (!fs.existsSync(markdownDir)) {
  // Create the directory if it doesn't exist
  fs.mkdirSync(markdownDir, { recursive: true })
  console.log("Created markdown directory at:", markdownDir)
} else {
  console.log("Markdown directory already exists at:", markdownDir)
}
