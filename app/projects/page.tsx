"use client"

import type React from "react"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Cpu, Lock, Wifi, FileCode, Database, Shield, Zap, Code } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Project type
type Project = {
  id: string
  title: string
  description: string
  image: string
  category: "hardware" | "software" | "research"
  tags: string[]
  featured: boolean
  link: string
  icon: React.ReactNode
}

// Projects data
const projects: Project[] = [
  {
    id: "ice-bites",
    title: "ICE-Bites",
    description: "Hardware security testing toolkit designed for IoT device vulnerability assessment and exploitation.",
    image: "/icebite.png",
    category: "hardware",
    tags: ["Hardware", "Security Testing", "Exploitation"],
    featured: true,
    link: "/projects/ice-bites",
    icon: <Cpu className="h-5 w-5" />,
  },
  {
    id: "iot-ptv1",
    title: "IoT-PTv1 OS",
    description:
      "Specialized penetration testing operating system for IoT environments with built-in tools and frameworks.",
    image: "/IoT-PT1.png",
    category: "software",
    tags: ["Operating System", "Penetration Testing", "Security Tools"],
    featured: true,
    link: "/projects/iot-ptv1",
    icon: <Lock className="h-5 w-5" />,
  },
  {
    id: "wireless-sniffer",
    title: "WirelessSniffer",
    description: "Tool for analyzing and intercepting wireless protocols used in IoT devices.",
    image: "/spectrum-analysis-dashboard.png",
    category: "hardware",
    tags: ["Wireless", "Protocol Analysis", "Signal Interception"],
    featured: true,
    link: "/projects/wireless-sniffer",
    icon: <Wifi className="h-5 w-5" />,
  },
  {
    id: "firmware-analyzer",
    title: "FirmwareAnalyzer",
    description: "Automated tool for analyzing IoT device firmware and identifying security vulnerabilities.",
    image: "/firmware-analysis-workbench.png",
    category: "software",
    tags: ["Firmware", "Static Analysis", "Vulnerability Detection"],
    featured: true,
    link: "/projects/firmware-analyzer",
    icon: <FileCode className="h-5 w-5" />,
  },
  {
    id: "iot-security-database",
    title: "IoT Security Database",
    description: "Comprehensive database of IoT device vulnerabilities, exploits, and security advisories.",
    image: "/digital-vulnerability-database.png",
    category: "research",
    tags: ["Database", "Vulnerabilities", "Security Research"],
    featured: false,
    link: "/projects/iot-security-database",
    icon: <Database className="h-5 w-5" />,
  },
  {
    id: "secure-iot-framework",
    title: "Secure IoT Framework",
    description: "Open-source framework for developing secure IoT applications with built-in security controls.",
    image: "/secure-dev-lifecycle.png",
    category: "software",
    tags: ["Framework", "Secure Development", "Open Source"],
    featured: false,
    link: "/projects/secure-iot-framework",
    icon: <Shield className="h-5 w-5" />,
  },
  {
    id: "iot-fuzzer",
    title: "IoT Protocol Fuzzer",
    description: "Automated fuzzing tool for discovering vulnerabilities in IoT communication protocols.",
    image: "/protocol-fuzzing-abstract.png",
    category: "software",
    tags: ["Fuzzing", "Protocol Testing", "Vulnerability Discovery"],
    featured: false,
    link: "/projects/iot-fuzzer",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    id: "embedded-security-training",
    title: "Embedded Security Training",
    description: "Comprehensive training materials and labs for learning embedded device security testing.",
    image: "/secure-learning-hub.png",
    category: "research",
    tags: ["Training", "Education", "Labs"],
    featured: false,
    link: "/projects/embedded-security-training",
    icon: <Code className="h-5 w-5" />,
  },
]

// Project card component
function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bento-card"
    >
      <Card className="h-full overflow-hidden">
        <div className="relative h-48">
          <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
        </div>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-primary/10 p-1.5">{project.icon}</div>
            <CardTitle>{project.title}</CardTitle>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{project.description}</p>
        </CardContent>
        <CardFooter>
          <Button asChild variant="outline" size="sm" className="elevated-button-secondary">
            <Link href={project.link}>View Details</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export default function ProjectsPage() {
  return (
    <div className="container py-16 space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4 max-w-3xl mx-auto"
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Projects</h1>
        <p className="text-xl text-muted-foreground">
          Explore our innovative security tools, research initiatives, and open-source projects that are shaping the
          future of IoT security.
        </p>
      </motion.div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="all">All Projects</TabsTrigger>
          <TabsTrigger value="hardware">Hardware</TabsTrigger>
          <TabsTrigger value="software">Software</TabsTrigger>
          <TabsTrigger value="research">Research</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <div className="bento-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="hardware">
          <div className="bento-grid">
            {projects
              .filter((project) => project.category === "hardware")
              .map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="software">
          <div className="bento-grid">
            {projects
              .filter((project) => project.category === "software")
              .map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="research">
          <div className="bento-grid">
            {projects
              .filter((project) => project.category === "research")
              .map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
          </div>
        </TabsContent>
      </Tabs>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-6 max-w-3xl mx-auto bg-primary/10 p-8 rounded-lg"
      >
        <h2 className="text-3xl font-bold tracking-tight">Have a Project Idea?</h2>
        <p className="text-lg text-muted-foreground">
          We're always looking for new collaboration opportunities and research projects. If you have an idea or want to
          contribute to our existing projects, get in touch!
        </p>
        <Button asChild size="lg" className="elevated-button">
          <Link href="/contact">Contact Us</Link>
        </Button>
      </motion.div>
    </div>
  )
}
