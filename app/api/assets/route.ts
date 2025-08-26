import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const badgeDir = path.join(process.cwd(), "public/badges");
    const stickerDir = path.join(process.cwd(), "public/stickers");

    // Check if directories exist, create them if they don't
    if (!fs.existsSync(badgeDir)) {
      fs.mkdirSync(badgeDir, { recursive: true });
    }
    if (!fs.existsSync(stickerDir)) {
      fs.mkdirSync(stickerDir, { recursive: true });
    }

    const badges = fs.readdirSync(badgeDir).filter(file => /\.(png|jpe?g|svg)$/.test(file));
    const stickers = fs.readdirSync(stickerDir).filter(file => /\.(png|jpe?g|svg)$/.test(file));

    return NextResponse.json({
      badges: badges.map(file => `/badges/${file}`),
      stickers: stickers.map(file => `/stickers/${file}`),
    });
  } catch (error) {
    console.error("Assets API error:", error);
    return NextResponse.json({
      badges: [],
      stickers: [],
      error: "Failed to load assets"
    }, { status: 500 });
  }
}
