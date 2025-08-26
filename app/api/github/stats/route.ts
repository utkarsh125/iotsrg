import { NextRequest, NextResponse } from "next/server";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN; // store securely in .env
const REPO_OWNER = "V33RU";
const REPO_NAME = "IoTSecurity101";

export async function GET(req: NextRequest) {
  try {
    // Check if GitHub token is available
    if (!GITHUB_TOKEN) {
      console.warn('GitHub token not configured. Returning default stats.')
      return NextResponse.json({
        stars: 0,
        forks: 0,
        message: "GitHub integration not configured"
      });
    }

    const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
      headers: {
        Authorization: `token ${GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
      },
    });

    if (!res.ok) {
      console.error(`GitHub API error: ${res.status} ${res.statusText}`);
      return NextResponse.json({ 
        error: "Failed to fetch stats",
        stars: 0,
        forks: 0
      }, { status: 500 });
    }

    const data = await res.json();

    return NextResponse.json({
      stars: data.stargazers_count,
      forks: data.forks_count,
    });
  } catch (error) {
    console.error("GitHub stats API error:", error);
    return NextResponse.json({ 
      error: "Internal Server Error",
      stars: 0,
      forks: 0
    }, { status: 500 });
  }
}
