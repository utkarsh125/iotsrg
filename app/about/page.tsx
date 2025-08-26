"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Zap, Code } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container py-16 space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4 max-w-3xl mx-auto"
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">About Us</h1>
        <p className="text-xl text-muted-foreground">
          Learn about our mission, vision, and the team behind IoT Security Research Group.
        </p>
      </motion.div>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
          <p className="text-lg text-muted-foreground">
            At IoT Security Research Group, we're not just another community, we're a movement. Our mission is to
            disrupt the status quo of IoT security, one device at a time.
          </p>
          <p className="text-lg text-muted-foreground">
            Through relentless research, hands-on workshops, and mind-bending conference villages, we're shaping the
            future of IoT security. We believe in making cutting-edge security tools accessible to all at
            hacker-friendly prices.
          </p>
          <Button asChild>
            <Link href="/what-we-do">
              What We Do <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold tracking-tight">Our Vision</h2>
          <p className="text-lg text-muted-foreground">
            We envision a world where IoT security is not an afterthought but a fundamental aspect of device
            development. Where security researchers have the tools and knowledge they need to identify and address
            vulnerabilities before they can be exploited.
          </p>
          <p className="text-lg text-muted-foreground">
            Together, we're redefining what's possible in IoT security, creating a more secure connected future for
            everyone.
          </p>
          <Button asChild>
            <Link href="/research">
              Our Research <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-3xl mx-auto pt-8"
      >
        <h2 className="text-3xl font-bold tracking-tight">Our Values</h2>
        <p className="text-muted-foreground">The core principles that guide our work and community.</p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-3">
        {[
          {
            icon: <Shield className="h-10 w-10 text-primary" />,
            title: "Security First",
            description: "We believe in prioritizing security in all aspects of IoT development and deployment.",
          },
          {
            icon: <Code className="h-10 w-10 text-primary" />,
            title: "Open Knowledge",
            description: "We're committed to sharing knowledge and making security education accessible to all.",
          },
          {
            icon: <Zap className="h-10 w-10 text-primary" />,
            title: "Disruptive Innovation",
            description:
              "We challenge conventional thinking and push the boundaries of what's possible in IoT security.",
          },
        ].map((value, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center p-6 rounded-lg border bg-card"
          >
            <div className="mb-4 rounded-full bg-primary/10 p-3">{value.icon}</div>
            <h3 className="text-xl font-bold mb-2">{value.title}</h3>
            <p className="text-muted-foreground">{value.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-6 max-w-3xl mx-auto bg-primary/10 p-8 rounded-lg"
      >
        <h2 className="text-3xl font-bold tracking-tight">Join Our Community</h2>
        <p className="text-lg text-muted-foreground">
          Ready to be part of the IoT security revolution? Join our community of hackers, engineers, and security
          researchers.
        </p>
        <Button asChild size="lg">
          <a href="https://www.whatsapp.com/channel/0029VaiMG6l1iUxX9qnzKb1W">
            Get Involved <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </motion.div>
    </div>
  )
}
