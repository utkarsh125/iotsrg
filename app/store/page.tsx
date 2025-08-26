"use client"

import { BookOpen, ChevronLeft, Cpu, ShoppingCart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

// Define types products
type PlaybookProduct = {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  price: number
  format: string
  published: string
  buyUrl: string
  icon: any
}

type HardwareProduct = {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  price: number
  memberPrice?: number
  specs: string
  compatibility: string
  buyUrl: string
  icon: any
  tags: string[]
  format?: undefined // optonal
  published?: undefined
}

// Product data array
const playbooks: PlaybookProduct[] = [
  {
    id: "hardware-debug-ports",
    title: "Hardware Debug Ports",
    subtitle: "Playbook 1",
    description:
      "A comprehensive guide to identifying, accessing, and exploiting hardware debug interfaces on IoT devices.",
    image: "/playbooks/playbook1.jpg",
    price: 5.0,
    format: "PDF (42 pages)",
    published: "April 2024",
    buyUrl: "https://buymeacoffee.com/v33ru/e/324721",
    icon: BookOpen,
  },
]

const hardware: HardwareProduct[] = [
  {
    id: "ice-bites",
    title: "ICE-Bites Kit",
    subtitle: "Hardware Tool",
    description: "Hardware security testing toolkit designed for IoT device vulnerability assessment and exploitation.",
    image: "/icebite.png",
    price: 50.0,
    memberPrice: 30.0,
    specs: "",
    compatibility: "",
    buyUrl: "https://buymeacoffee.com/v33ru/e/324719",
    icon: Cpu,
    tags: ["HARDWARE", "SECURITY", "EXPLOITATION"],
  },
]

export default function StorePage() {
  return (
    <div className="container py-12 max-w-6xl">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <div className="space-y-8 mb-16">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl heading-1 white-silver-gradient font-roboto">
            IoT Security Store
          </h1>
          <p className="text-xl body-text text-muted-foreground max-w-3xl mx-auto">
            Premium resources, tools, and guides for IoT security professionals and enthusiasts
          </p>
        </div>

        <div className="h-1 w-32 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full" />
      </div>

      {/* Hardware Section */}
      <section className="mb-20">
        <div className="flex items-center gap-3 mb-8">
          <Cpu className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold gradient-heading-2">Hardware</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hardware.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="col-span-1"
            >
              <Card className="glass-card-featured border-0 overflow-hidden h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="space-y-4 flex-grow">
                    <div className="flex items-center gap-2">
                      <product.icon className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-primary">{product.subtitle}</span>
                    </div>
                    <h3 className="text-xl font-bold gradient-heading-3">{product.title}</h3>
                    <p className="text-muted-foreground">{product.description}</p>

                    {product.tags && (
                      <div className="font-mono text-xs flex flex-wrap gap-2">
                        {product.tags.map((tag) => (
                          <span key={tag} className="bg-primary/10 text-primary px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-2">
                      {product.specs && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium">Specs:</span>
                          <span>{product.specs}</span>
                        </div>
                      )}
                      {product.compatibility && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium">Compatibility:</span>
                          <span>{product.compatibility}</span>
                        </div>
                      )}
                      {product.format && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium">Format:</span>
                          <span>{product.format}</span>
                        </div>
                      )}
                      {/* {product.published && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium">Published:</span>
                          <span>{product.published}</span>
                        </div>
                      )} */}
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between items-center">
                    <div className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</div>
                    <Button
                      asChild
                      size="lg"
                      className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 border-0 gap-2"
                    >
                      <a href={product.buyUrl} target="_blank" rel="noopener noreferrer">
                        <ShoppingCart className="h-4 w-4" />
                        Buy Now
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Playbooks Section */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold gradient-heading-2">Playbooks</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {playbooks.map((playbook) => (
            <motion.div
              key={playbook.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="col-span-1"
            >
              <Card className="glass-card-featured border-0 overflow-hidden h-full flex flex-col">
                <div className="relative h-64 overflow-hidden bg-[#1a2b5e]">
                  <Image
                    src={playbook.image || "/placeholder.svg"}
                    alt={playbook.title}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="space-y-4 flex-grow">
                    <div className="flex items-center gap-2">
                      <playbook.icon className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-primary">{playbook.subtitle}</span>
                    </div>
                    <h3 className="text-xl font-bold gradient-heading-3">{playbook.title}</h3>
                    <p className="text-muted-foreground">{playbook.description}</p>
                    <div className="mt-2">
                      {playbook.format && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium">Format:</span>
                          <span>{playbook.format}</span>
                        </div>
                      )}
                      {/* {playbook.published && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium">Published:</span>
                          <span>{playbook.published}</span>
                        </div>
                      )} */}
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between items-center">
                    <div className="text-2xl font-bold text-primary">${playbook.price.toFixed(2)}</div>
                    <Button
                      asChild
                      size="lg"
                      className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 border-0 gap-2"
                    >
                      <a href={playbook.buyUrl} target="_blank" rel="noopener noreferrer">
                        <ShoppingCart className="h-4 w-4" />
                        Buy Now
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
