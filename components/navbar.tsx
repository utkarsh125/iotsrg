"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ModeToggle } from "@/components/mode-toggle"
import { useMobile } from "@/hooks/use-mobile"
import { usePathname } from "next/navigation"

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "What We Do", path: "/what-we-do" },
  { name: "Research", path: "/research" },
  { name: "Events", path: "/events" },
  { name: "Gallery", path: "/gallery" },
  { name: "Blogs", path: "/blogs" },
  { name: "Team", path: "/team" },
  { name: "Contact", path: "/contact" },
  { name : "Store", path: "/store"}
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hash, setHash] = useState("")
  const pathname = usePathname()
  const isMobile = useMobile()

  useEffect(() => {
    // Set hash state on client-side only
    setHash(window.location.hash)

    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    const handleHashChange = () => {
      setHash(window.location.hash)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("hashchange", handleHashChange)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const handleNavClick = useCallback(
    (path: string) => {
      setIsOpen(false)

      // Handle smooth scrolling for anchor links
      if (path.startsWith("/#")) {
        const element = document.getElementById(path.substring(2))
        if (element && pathname === "/") {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }
    },
    [pathname],
  )

  const isActive = useCallback(
    (itemPath: string) => {
      if (itemPath === pathname) return true
      if (itemPath === "/#what-we-do" && pathname === "/" && hash === "#what-we-do") return true
      return false
    },
    [pathname, hash],
  )

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "glass-nav shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="IoT Security Research Group Home">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="w-10 h-10 mr-2 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="navbar_logo"
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
                style={{ filter: "brightness(1) invert(0.5) sepia(1) saturate(2) hue-rotate(100deg)" }}
              />
            </div>
            {/* <span className="text-xl font-bold tracking-tight font-roboto">
              <span className="gradient-text">IoT</span>
              <span className="font-mono">SRG</span>
            </span> */}
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
          {navItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link
                href={item.path}
                className={`text-sm nav-text transition-colors hover:text-primary ${
                  isActive(item.path) ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => handleNavClick(item.path)}
              >
                {item.name}
              </Link>
            </motion.div>
          ))}
          <ModeToggle />
        </nav>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <ModeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass"
          >
            <div className="container py-4 grid gap-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <Link
                    href={item.path}
                    className={`block py-2 text-sm font-medium transition-colors hover:text-primary ${
                      isActive(item.path) ? "text-primary" : "text-muted-foreground"
                    }`}
                    onClick={() => handleNavClick(item.path)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
