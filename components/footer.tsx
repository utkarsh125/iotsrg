"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="border-t glass">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold heading-3 gradient-heading-2 font-roboto">IoT Security Research Group</h3>
            <p className="text-sm body-text text-muted-foreground">
              Crafting the tools that hackers and engineers need to break barriers and exploit vulnerabilities, all at
              hacker-friendly prices.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold heading-3 gradient-heading-2 font-roboto">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/team" className="text-muted-foreground hover:text-primary transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="text-muted-foreground hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/team/#partners" className="text-muted-foreground hover:text-primary transition-colors">
                  Partners
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground"
        >
          <p className="body-text">© {new Date().getFullYear()} IoT Security Research Group. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
