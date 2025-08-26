const fs = require("fs")
const path = require("path")

// Define the path to the gallery directory
const galleryDir = path.join(process.cwd(), "public/gallery")

// Check if the directory exists
if (!fs.existsSync(galleryDir)) {
  // Create the directory if it doesn't exist
  fs.mkdirSync(galleryDir, { recursive: true })
  console.log("Created gallery directory at:", galleryDir)
} else {
  console.log("Gallery directory already exists at:", galleryDir)
}
