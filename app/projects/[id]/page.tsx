"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Download, Share2 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Project type with more detailed information
type DetailedProject = {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  category: "hardware" | "software" | "research"
  tags: string[]
  features: string[]
  techSpecs?: string[]
  githubUrl?: string
  downloadUrl?: string
  demoUrl?: string
  team: {
    name: string
    role: string
    image: string
  }[]
  relatedProjects: string[]
}

// Sample detailed project data
const projectsData: Record<string, DetailedProject> = {
  "ice-bites": {
    id: "ice-bites",
    title: "ICE-Bites",
    description: "Hardware security testing toolkit designed for IoT device vulnerability assessment and exploitation.",
    longDescription:
      "ICE-Bites is a comprehensive hardware security testing toolkit specifically designed for IoT device vulnerability assessment and exploitation. It combines custom hardware interfaces with specialized software tools to provide security researchers with everything they need to analyze and test the security of IoT devices at the hardware level.",
    image: "/microcontroller-closeup.png",
    category: "hardware",
    tags: ["Hardware", "Security Testing", "Exploitation", "JTAG", "UART", "SPI", "I2C"],
    features: [
      "Multi-protocol interface supporting UART, SPI, I2C, JTAG, and more",
      "Voltage level shifting for compatibility with various device types",
      "Automated chip identification and pinout detection",
      "Integrated logic analyzer for signal monitoring",
      "Custom firmware for real-time analysis and exploitation",
      "Comprehensive software suite for data analysis and visualization",
      "Modular design allowing for customization and expansion",
    ],
    techSpecs: [
      "ARM Cortex-M4 microcontroller",
      "USB 3.0 interface for high-speed data transfer",
      "Onboard FPGA for hardware acceleration",
      "Adjustable voltage levels (1.8V - 5V)",
      "Sampling rate up to 24MHz",
      "Compact form factor (10cm x 6cm)",
      "Open-source hardware and software design",
    ],
    githubUrl: "https://github.com/iotsrg/ice-bites",
    downloadUrl: "https://iotsrg.org/downloads/ice-bites",
    demoUrl: "https://iotsrg.org/demos/ice-bites",
    team: [
      {
        name: "Alex Chen",
        role: "Lead Hardware Engineer",
        image: "/confident-innovator.png",
      },
      {
        name: "Priya Patel",
        role: "Firmware Developer",
        image: "/confident-indian-tech-lead.png",
      },
      {
        name: "Michael Rodriguez",
        role: "Security Researcher",
        image: "/confident-tech-lead.png",
      },
    ],
    relatedProjects: ["wireless-sniffer", "firmware-analyzer"],
  },
  "iot-ptv1": {
    id: "iot-ptv1",
    title: "IoT-PTv1 OS",
    description:
      "Specialized penetration testing operating system for IoT environments with built-in tools and frameworks.",
    longDescription:
      "IoT-PTv1 OS is a specialized Linux-based operating system designed specifically for IoT security testing and penetration testing. It comes pre-loaded with a comprehensive suite of tools for wireless analysis, firmware extraction and analysis, hardware debugging, and network penetration testing focused on IoT environments.",
    image: "/code-terminal.png",
    category: "software",
    tags: ["Operating System", "Penetration Testing", "Security Tools", "Linux", "IoT Security"],
    features: [
      "Lightweight Linux distribution optimized for security testing",
      "Pre-installed suite of IoT security testing tools",
      "Support for common IoT hardware interfaces and protocols",
      "Custom kernel with enhanced wireless capabilities",
      "Automated reporting and documentation tools",
      "Live boot and persistent installation options",
      "Regular updates with the latest security tools and exploits",
    ],
    techSpecs: [
      "Based on Debian Linux",
      "Custom 5.15 Linux kernel with IoT-specific patches",
      "Minimal system requirements (2GB RAM, 16GB storage)",
      "Support for ARM and x86 architectures",
      "Optimized for both virtual machines and bare metal",
      "Full disk encryption option for secure testing",
    ],
    githubUrl: "https://github.com/iotsrg/iot-ptv1",
    downloadUrl: "https://iotsrg.org/downloads/iot-ptv1",
    team: [
      {
        name: "Sarah Johnson",
        role: "Lead Developer",
        image: "/empowered-innovator.png",
      },
      {
        name: "Michael Rodriguez",
        role: "Security Tool Integration",
        image: "/confident-tech-lead.png",
      },
    ],
    relatedProjects: ["firmware-analyzer", "iot-fuzzer"],
  },
  "wireless-sniffer": {
    id: "wireless-sniffer",
    title: "WirelessSniffer",
    description: "Tool for analyzing and intercepting wireless protocols used in IoT devices.",
    longDescription:
      "WirelessSniffer is a specialized hardware and software solution designed for capturing, analyzing, and in some cases intercepting wireless communications used by IoT devices. It supports a wide range of protocols including WiFi, Bluetooth, Zigbee, Z-Wave, LoRa, and many proprietary RF protocols operating in the sub-GHz bands.",
    image: "/placeholder.svg?height=800&width=1200&query=wireless%20signal%20analyzer%20device",
    category: "hardware",
    tags: ["Wireless", "Protocol Analysis", "Signal Interception", "RF", "Bluetooth", "Zigbee", "WiFi"],
    features: [
      "Multi-protocol support for common IoT wireless standards",
      "Wide frequency coverage (100MHz - 6GHz)",
      "Real-time signal visualization and analysis",
      "Packet capture and decoding capabilities",
      "Protocol-specific analysis tools",
      "Replay attack functionality for supported protocols",
      "Extensible plugin architecture for custom protocol support",
    ],
    techSpecs: [
      "Software-defined radio (SDR) based architecture",
      "High-performance FPGA for signal processing",
      "USB 3.0 interface for data transfer",
      "Battery-powered option for field use",
      "Custom antennas for different frequency bands",
      "Open API for integration with other security tools",
    ],
    githubUrl: "https://github.com/iotsrg/wireless-sniffer",
    downloadUrl: "https://iotsrg.org/downloads/wireless-sniffer",
    team: [
      {
        name: "Alex Chen",
        role: "RF Engineer",
        image: "/confident-innovator.png",
      },
      {
        name: "Sarah Johnson",
        role: "Software Developer",
        image: "/empowered-innovator.png",
      },
    ],
    relatedProjects: ["ice-bites", "iot-fuzzer"],
  },
  "firmware-analyzer": {
    id: "firmware-analyzer",
    title: "FirmwareAnalyzer",
    description: "Automated tool for analyzing IoT device firmware and identifying security vulnerabilities.",
    longDescription:
      "FirmwareAnalyzer is an advanced automated tool designed to extract, analyze, and identify security vulnerabilities in IoT device firmware. It combines static analysis, dynamic emulation, and machine learning techniques to provide comprehensive security assessments of firmware images with minimal user intervention.",
    image: "/placeholder.svg?height=800&width=1200&query=firmware%20analysis%20tool%20interface",
    category: "software",
    tags: ["Firmware", "Static Analysis", "Vulnerability Detection", "Reverse Engineering", "Binary Analysis"],
    features: [
      "Automated firmware extraction and unpacking",
      "File system reconstruction and analysis",
      "Identification of known vulnerable components",
      "Detection of hardcoded credentials and keys",
      "API endpoint and service discovery",
      "Weak cryptographic implementation detection",
      "Integration with vulnerability databases",
      "Detailed reporting with remediation recommendations",
    ],
    techSpecs: [
      "Python-based architecture with C/C++ components",
      "Support for common firmware formats (bin, img, ubi, etc.)",
      "Built-in emulation capabilities using QEMU",
      "Extensible plugin system for custom analyses",
      "REST API for integration with CI/CD pipelines",
      "Containerized deployment option",
    ],
    githubUrl: "https://github.com/iotsrg/firmware-analyzer",
    downloadUrl: "https://iotsrg.org/downloads/firmware-analyzer",
    demoUrl: "https://iotsrg.org/demos/firmware-analyzer",
    team: [
      {
        name: "Priya Patel",
        role: "Lead Developer",
        image: "/confident-indian-tech-lead.png",
      },
      {
        name: "Michael Rodriguez",
        role: "Security Researcher",
        image: "/confident-tech-lead.png",
      },
    ],
    relatedProjects: ["iot-ptv1", "iot-security-database"],
  },
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projectsData[params.id]

  if (!project) {
    notFound()
  }

  // Find related projects data
  const relatedProjects = project.relatedProjects.map((id) => {
    const relatedProject = projectsData[id]
    return {
      id: relatedProject.id,
      title: relatedProject.title,
      description: relatedProject.description,
      image: relatedProject.image,
      category: relatedProject.category,
    }
  })

  return (
    <div className="container py-16 space-y-16">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="sm" className="elevated-button-secondary">
          <Link href="/projects">Back to Projects</Link>
        </Button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
        </motion.div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden">
            <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4 pt-4">
              <p className="text-lg">{project.longDescription}</p>

              <h3 className="text-xl font-bold mt-6">Team</h3>
              <div className="grid gap-4 md:grid-cols-3">
                {project.team.map((member) => (
                  <div key={member.name} className="flex items-center gap-3">
                    <div className="relative h-10 w-10 rounded-full overflow-hidden">
                      <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="features" className="pt-4">
              <ul className="space-y-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="rounded-full bg-primary/10 p-1 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="specs" className="pt-4">
              {project.techSpecs ? (
                <ul className="space-y-2">
                  {project.techSpecs.map((spec, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="rounded-full bg-primary/10 p-1 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No technical specifications available for this project.</p>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="rounded-lg border bg-card p-6 space-y-6">
            <h3 className="text-xl font-bold">Project Links</h3>
            <div className="space-y-4">
              {project.githubUrl && (
                <Button asChild variant="outline" className="w-full justify-start gap-2 elevated-button-secondary">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>
                </Button>
              )}
              {project.demoUrl && (
                <Button asChild variant="outline" className="w-full justify-start gap-2 elevated-button-secondary">
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.downloadUrl && (
                <Button asChild className="w-full justify-start gap-2 elevated-button">
                  <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </Button>
              )}
              <Button variant="outline" className="w-full justify-start gap-2">
                <Share2 className="h-4 w-4" />
                Share Project
              </Button>
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div className="rounded-lg border bg-card p-6 space-y-6">
              <h3 className="text-xl font-bold">Related Projects</h3>
              <div className="space-y-4">
                {relatedProjects.map((related) => (
                  <Link key={related.id} href={`/projects/${related.id}`} className="block group">
                    <div className="flex gap-3 items-center">
                      <div className="relative h-12 w-12 rounded-md overflow-hidden flex-shrink-0">
                        <Image
                          src={related.image || "/placeholder.svg"}
                          alt={related.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium group-hover:text-primary transition-colors">{related.title}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-1">{related.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
