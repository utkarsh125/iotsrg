import "./globals.css"

import { Manrope, Roboto, Space_Mono } from "next/font/google"

import { BackgroundPattern } from "@/components/background-pattern"
import Footer from "@/components/footer"
import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import type React from "react"
import Script from "next/script"
import { ThemeProvider } from "@/components/theme-provider"

// Load fonts with display swap for better performance
const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["400", "500", "700", "900"],
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
  display: "swap",
})


export const metadata: Metadata = {
  title: "IoT Security Research Group | IoT Security Research & Tools",
  description:
    "A community of security researchers dedicated to advancing IoT security through research, tools, and education.",
  keywords: [
    "IoT security",
    "cybersecurity",
    "security research",
    "penetration testing",
    "hardware security",
  ],
  authors: [{ name: "IoT Security Research Group" }],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://iotsrg-test.vercel.app"
  ),
  openGraph: {
    /* … */
  },
  twitter: {
    /* … */
  },
  generator: "next",
  icons: {

    icon: "/favicon/favicon.ico",


    shortcut: "/favicon/favicon-32x32.png",

    apple: "/favicon/apple-touch-icon.png",

    other: [
      {
        rel: "android-chrome",
        url: "/favicon/android-chrome-192x192.png",
        sizes: "192x192",
      },
      {
        rel: "android-chrome",
        url: "/favicon/android-chrome-512x512.png",
        sizes: "512x512",
      },
      {
        rel: "manifest",
        url: "/favicon/site.webmanifest",
      },
    ],
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-script" strategy="beforeInteractive">
          {`
            // Check for saved theme preference or default to dark mode
            const theme = localStorage.getItem('theme') || 'dark';
            document.documentElement.classList.add(theme);
          `}
        </Script>
      </head>
      <body className={`${roboto.variable} ${manrope.variable} ${spaceMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <BackgroundPattern />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
