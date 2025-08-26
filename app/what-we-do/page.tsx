"use client"

import { Award, BookOpen, Lightbulb, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { WhatWeDoSection } from "@/components/what-we-do-section"
import { motion } from "framer-motion"

export default function WhatWeDoPage() {
  // Tools data - easily editable array
  const tools = [
    {
      name: "Andiscan",
      description: "Android Security Internals Inspector - Scans for bootloader lock status, root detection, SELinux, ADB, signature verification, etc.",
      language: "Bash",
      image: "/tools/andi.png",
      githubUrl: "https://github.com/iotsrg/Andi",
      alt: "Andiscan Tool"
    }
    // Add more tools here by copying the structure above
    // Example:
    // {
    //   name: "Tool Name",
    //   description: "Tool description here",
    //   language: "Language",
    //   image: "/image-path.png",
    //   githubUrl: "https://github.com/username/repo",
    //   alt: "Alt text for image"
    // }
  ]

  return (
    <div className="container py-16 space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4 max-w-3xl mx-auto"
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">What We Do</h1>
        <p className="text-xl text-muted-foreground">
          Explore our core activities and how we're advancing IoT security research and education.
        </p>
      </motion.div>

      {/* Include the WhatWeDoSection component */}
      <WhatWeDoSection />

      <div className="grid gap-12 md:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold tracking-tight">Security Research</h2>
          <p className="text-lg text-muted-foreground">
            Our team conducts cutting-edge research on IoT security vulnerabilities, exploitation techniques, and
            defensive measures. We analyze the latest IoT devices and protocols to identify potential security flaws
            before they can be exploited.
          </p>
          <p className="text-lg text-muted-foreground">
            Our findings are published through research papers, blog posts, and presentations at security conferences
            worldwide.
          </p>
          <Button asChild className="elevated-button">
            <Link href="/research">View Research</Link>
          </Button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden"
        >
          <Image src="/cyber-fortress.jpg" alt="Security Research" fill className="object-cover" />
        </motion.div>
      </div>

      <div className="grid gap-12 md:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden md:order-last"
        >
          <Image src="/digital-workspace.jpg" alt="Tool Development" fill className="object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold tracking-tight">Tool Development</h2>
          <p className="text-lg text-muted-foreground">
            We develop specialized tools for IoT security testing and research. Our flagship products include ICE-Bites
            for hardware security testing and the IoT-PTv1 OS, a penetration testing platform specifically designed for
            IoT environments.
          </p>
          <p className="text-lg text-muted-foreground">
            All our tools are available at hacker-friendly prices, making advanced security testing accessible to
            researchers, students, and professionals alike.
          </p>
          <Button asChild className="elevated-button">
            <Link href="https://github.com/iotsrg" target="_blank" rel="noopener noreferrer">
              Explore Tools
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
        <h2 className="text-3xl font-bold tracking-tight">Tools Watch</h2>
        <p className="text-muted-foreground">
          Discover our latest security tools and utilities designed for IoT security research and testing.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool, index) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full group hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="relative h-48 w-full rounded-lg overflow-hidden mb-4">
                  <Image 
                    src={tool.image} 
                    alt={tool.alt} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                <CardTitle className="text-xl">{tool.name}</CardTitle>
                <CardDescription className="text-base">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {tool.language}
                  </span>
                </div>
                <Button asChild className="w-full" variant="outline">
                  <Link href={tool.githubUrl} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-3xl mx-auto pt-8"
      >
        <h2 className="text-3xl font-bold tracking-tight">Our Activities</h2>
        <p className="text-muted-foreground">
          From workshops to conference villages, we're actively engaged in the security community.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2">
        {[
          {
            icon: <BookOpen className="h-10 w-10 text-primary" />,
            title: "Education & Training",
            description:
              "We provide workshops, courses, and training materials to help security professionals, students, and enthusiasts develop their IoT security skills.",
            link: "/events",
            linkText: "View Training",
          },
          {
            icon: <Users className="h-10 w-10 text-primary" />,
            title: "Community Building",
            description:
              "We foster a vibrant community of security researchers, hackers, and engineers who collaborate, share knowledge, and support each other's work.",
            link: "/contact",
            linkText: "Join Community",
          },
          {
            icon: <Lightbulb className="h-10 w-10 text-primary" />,
            title: "Events & Conferences",
            description:
              "We organize and participate in security conferences, hackathons, and CTF competitions, bringing together experts from around the world.",
            link: "/events",
            linkText: "Upcoming Events",
          },
          {
            icon: <Award className="h-10 w-10 text-primary" />,
            title: "Consulting & Collaboration",
            description:
              "We work with organizations to assess and improve their IoT security posture, and collaborate with academic institutions on research projects.",
            link: "/contact",
            linkText: "Work With Us",
          },
        ].map((activity, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="mb-4 rounded-full bg-primary/10 p-3 w-fit">{activity.icon}</div>
                <CardTitle>{activity.title}</CardTitle>
                <CardDescription>{activity.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="elevated-button-secondary">
                  <Link href={activity.link}>{activity.linkText}</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-6 max-w-3xl mx-auto bg-primary/10 p-8 rounded-lg"
      >
        <h2 className="text-3xl font-bold tracking-tight">Ready to Get Involved?</h2>
        <p className="text-lg text-muted-foreground">
          Whether you're a seasoned security professional or just starting your journey, there's a place for you in our
          community.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="elevated-button">
            <Link href="/contact">Contact Us</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="elevated-button-secondary">
            <Link href="/events">Join an Event</Link>
          </Button>
        </div>
      </motion.div> */}
    </div>
  )
}
