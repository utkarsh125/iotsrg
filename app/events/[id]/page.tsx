"use client"

import { ArrowLeft, Calendar, Clock, ExternalLink, MapPin, Share2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import React from "react"
import { motion } from "framer-motion"
import { notFound } from "next/navigation"

// Update the Event interface to include the new properties
interface Event {
  id: string
  title: string
  subtitle: string
  date: string
  day: string
  time: string
  endTime: string
  location: string
  address: string
  mapUrl: string
  capacity: "available" | "limited" | "near capacity" | "full"
  description: string
  eventType: "meetup" | "workshop" | "conference" | "webinar" | "hackathon"
  tags: string[]
  speakers: {
    name: string
    role: string
    bio: string
    image: string
  }[]
  agenda: {
    time: string
    title: string
    description: string
  }[]
  image: string
  registrationUrl: string
}

// Update the sample events data to include the new properties
const eventsData: Record<string, Event> = {
  "meetup-1": {
    id: "meetup-1",
    title: "Meetup 1",
    subtitle: "CyberSecurity Meetup",
    date: "Sat Nov 18 2023",
    day: "Saturday",
    time: "10:00 AM",
    endTime: "4:00 PM",
    location: "Amrita School of engineering",
    address: "Amrita nagar, Bangalore",
    mapUrl: "https://maps.google.com",//maybe embed it later somehow?
    capacity: "near capacity",
    eventType: "meetup",
    tags: ["cybersecurity", "networking", "iot security"],
    description:
      "Join us for our first CyberSecurity Meetup where we'll discuss the latest trends in IoT security, share insights from recent research, and network with fellow security professionals. This event is perfect for security researchers, engineers, and enthusiasts interested in the security challenges of connected devices.",
    speakers: [
      {
        name: "Dr. Anand Kumar",
        role: "Security Researcher",
        bio: "Dr. Kumar is a leading researcher in IoT security with over 10 years of experience in the field.",
        image: "/confident-indian-tech-lead.png",
      },
      {
        name: "Priya Sharma",
        role: "Penetration Tester",
        bio: "Priya specializes in hardware security testing and has discovered vulnerabilities in numerous IoT devices.",
        image: "/confident-indian-executive.png",
      },
    ],
    agenda: [
      {
        time: "10:00 AM - 10:30 AM",
        title: "Registration and Networking",
        description: "Check-in and meet fellow attendees over coffee and refreshments.",
      },
      {
        time: "10:30 AM - 11:30 AM",
        title: "Keynote: The Future of IoT Security",
        description: "Er. Srivastava will discuss emerging trends and challenges in IoT security.",
      },
      {
        time: "11:30 AM - 12:30 PM",
        title: "Workshop: Practical IoT Device Testing",
        description: "Hands-on session led by Priya Sharma on testing IoT devices for vulnerabilities.",
      },
      {
        time: "12:30 PM - 1:30 PM",
        title: "Lunch Break",
        description: "Networking lunch provided for all attendees.",
      },
      {
        time: "1:30 PM - 3:00 PM",
        title: "Panel Discussion: Security Challenges in Smart Homes",
        description: "Industry experts discuss the security implications of smart home devices.",
      },
      {
        time: "3:00 PM - 4:00 PM",
        title: "Closing Remarks and Networking",
        description: "Final thoughts and additional networking opportunity.",
      },
    ],
    image: "/event-poster-1.png",
    registrationUrl: "https://example.com/register",
  },
  "meetup-2": {
    id: "meetup-2",
    title: "Meetup 2",
    subtitle: "CyberSecurity Meetup",
    date: "Sat Dec 16 2023",
    day: "Saturday",
    time: "10:00 AM",
    endTime: "4:00 PM",
    location: "Amrita School of engineering",
    address: "Amrita Nagar, Bengaluru",
    mapUrl: "https://maps.google.com",
    capacity: "near capacity",
    eventType: "meetup",
    tags: ["cybersecurity", "advanced techniques", "firmware analysis"],
    description:
      "Building on the success of our first meetup, join us for the second CyberSecurity Meetup focused on advanced IoT security techniques. This event will feature in-depth technical sessions, live demonstrations, and hands-on workshops led by industry experts.",
    speakers: [
      {
        name: "Rajesh Verma",
        role: "Security Engineer",
        bio: "Rajesh has worked on securing critical infrastructure IoT systems for over 8 years.",
        image: "/confident-tech-lead.png",
      },
      {
        name: "Sarah Johnson",
        role: "Security Researcher",
        bio: "Sarah specializes in firmware analysis and has published several papers on IoT security.",
        image: "/empowered-innovator.png",
      },
    ],
    agenda: [
      {
        time: "10:00 AM - 10:30 AM",
        title: "Welcome and Introduction",
        description: "Overview of the day's agenda and introduction to speakers.",
      },
      {
        time: "10:30 AM - 11:30 AM",
        title: "Advanced Firmware Analysis Techniques",
        description: "Sarah Johnson will demonstrate methods for analyzing IoT device firmware.",
      },
      {
        time: "11:30 AM - 12:30 PM",
        title: "Securing Industrial IoT Systems",
        description: "Rajesh Verma will share insights from his work on industrial IoT security.",
      },
      {
        time: "12:30 PM - 1:30 PM",
        title: "Lunch and Networking",
        description: "Connect with fellow attendees over lunch.",
      },
      {
        time: "1:30 PM - 3:00 PM",
        title: "Hands-on Workshop: Vulnerability Assessment",
        description: "Interactive session on identifying and exploiting common IoT vulnerabilities.",
      },
      {
        time: "3:00 PM - 4:00 PM",
        title: "Q&A and Closing",
        description: "Open forum for questions and concluding remarks.",
      },
    ],
    image: "/event-poster-2.png",
    registrationUrl: "https://example.com/register",
  },
}

function CapacityBadge({ capacity }: { capacity: Event["capacity"] }) {
  let badgeText = ""
  let badgeColor = ""

  switch (capacity) {
    case "available":
      badgeText = "Available"
      badgeColor = "bg-green-100 text-green-800"
      break
    case "limited":
      badgeText = "Limited Spots"
      badgeColor = "bg-yellow-100 text-yellow-800"
      break
    case "near capacity":
      badgeText = "Near Capacity"
      badgeColor = "bg-orange-100 text-orange-800"
      break
    case "full":
      badgeText = "Full"
      badgeColor = "bg-red-100 text-red-800"
      break
    default:
      badgeText = "Unknown"
      badgeColor = "bg-gray-100 text-gray-800"
      break
  }

  return (
    <div
      className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ring-gray-500/10 ${badgeColor}`}
    >
      {badgeText}
    </div>
  )
}

// Update the event detail page to display event type and tags
export default function EventDetailPage(props: { params: Promise<{ id: string }> }) {

  const { id } = React.use(props.params)
  const event = eventsData[id]

  if (!event) {
    notFound()
  }

  return (
    <div className="container py-16 space-y-12">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="sm" className="elevated-button-secondary">
          <Link href="/events">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Events
          </Link>
        </Button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold tracking-tight">{event.title}</h1>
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
            <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />

            {/* Add event type badge */}
            <div className="absolute top-4 right-4 bg-primary/80 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
              {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
            </div>
          </div>

          {/* Display tags */}
          {event.tags && event.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/events?tags=${tag}`}
                  className="bg-muted hover:bg-muted/80 px-3 py-1 rounded-full text-sm text-muted-foreground transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="glass-card">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-lg font-semibold">Event Details</h3>

                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">{event.date}</p>
                    <p className="text-sm text-muted-foreground">{event.day}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">
                      {event.time} - {event.endTime}
                    </p>
                    <p className="text-sm text-muted-foreground">Local Time</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">{event.location}</p>
                    <p className="text-sm text-muted-foreground">{event.address}</p>
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-center mt-1"
                    >
                      View on Map
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </div>
                </div>

                <div className="pt-2">
                  <CapacityBadge capacity={event.capacity} />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-lg font-semibold">Registration</h3>
                <p className="text-sm text-muted-foreground">
                  Secure your spot at this event by registering now. Limited seats available.
                </p>

                <div className="pt-2">
                  <Button asChild className="w-full elevated-button">
                    <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                      Register Now
                    </a>
                  </Button>
                </div>

                <div className="pt-2">
                  <Button variant="outline" className="w-full">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share Event
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold gradient-heading-2 font-roboto">About This Event</h2>
            <p className="text-muted-foreground">{event.description}</p>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold gradient-heading-2 font-roboto">Event Agenda</h2>
            <div className="space-y-4">
              {event.agenda.map((item, index) => (
                <div key={index} className="border-l-2 border-primary/30 pl-4 py-2">
                  <p className="text-sm text-primary font-mono">{item.time}</p>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold gradient-heading-2 font-roboto">Speakers</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {event.speakers.map((speaker, index) => (
                <Card key={index} className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative h-16 w-16 rounded-full overflow-hidden">
                        <Image
                          src={speaker.image || "/placeholder.svg"}
                          alt={speaker.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-medium">{speaker.name}</h3>
                        <p className="text-sm text-primary">{speaker.role}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{speaker.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          <Card className="glass-card">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Event Location</h3>
              <div className="relative h-48 rounded-md overflow-hidden">
                <Image src="/bangalore-city-map.png" alt="Event location map" fill className="object-cover" />
              </div>
              <p className="text-sm font-medium">{event.location}</p>
              <p className="text-sm text-muted-foreground">{event.address}</p>
              <Button asChild variant="outline" size="sm" className="w-full">
                <a href={event.mapUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 h-4 w-4" />
                  Get Directions
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Contact Organizer</h3>
              <p className="text-sm text-muted-foreground">
                Have questions about this event? Contact the organizer for more information.
              </p>
              <Button asChild variant="outline" size="sm" className="w-full">
                <a href="mailto:events@iotsrg.org">Contact Us</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Similar Events</h3>
              <div className="space-y-4">
                {Object.values(eventsData)
                  .filter((e) => e.id !== event.id)
                  .slice(0, 2)
                  .map((similarEvent) => (
                    <Link key={similarEvent.id} href={`/events/${similarEvent.id}`} className="block group">
                      <div className="flex gap-3 items-center">
                        <div className="relative h-12 w-12 rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={similarEvent.image || "/placeholder.svg"}
                            alt={similarEvent.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium group-hover:text-primary transition-colors">
                            {similarEvent.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">{similarEvent.date}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
