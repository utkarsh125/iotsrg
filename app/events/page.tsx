"use client"

import { Calendar, ChevronLeft, ChevronRight, MapPin, Users } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { EventCalendar } from "@/components/event-calendar"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

// Updated Event type with registration status and form link
interface Event {
  id: string
  title: string
  subtitle: string
  date: string
  day: string
  time?: string
  location?: string
  city: string
  country: string
  eventType: "meetup" | "workshop" | "conference" | "webinar" | "hackathon"
  capacity: "available" | "limited" | "near capacity" | "full"
  image: string
  description: string
  tags: string[]
  registrationStatus: boolean // true = open, false = closed
  registrationLink?: string // Optional link to registration form
  speakers?: {
    name: string
    role: string
    image: string
  }[]
  agenda?: {
    time: string
    title: string
    description: string
  }[]
  url: string
}

// Sample events data - updated with registration status and links
const upcomingEvents: Event[] = [
  {
    id: "vulncon",
    title: "Solder & Spark Badge Village",
    subtitle: "Vulncon Conference",
    date: "Thu May 1 2025",
    day: "Saturday",
    time: "9:30 AM",
    location: "National Science Seminar Complex, IISc",
    city: "Bangalore",
    country: "India",
    eventType: "conference",
    capacity: "available",
    image: "/eventImages/upcoming/vulncon.png",
    url: "/event/vulncon-2025",
    description: "Dive into the electrifying world of electronics at Vulncon 2025's Soldering a Badge Village, hosted by the innovative IoTSRG crew! This isn't just a workshop—it's a thrilling, hands-on adventure where you'll craft your very own electronic badge from scratch.",
    tags: ["cybersecurity", "networking", "iot security", "pcb"],
    registrationStatus: true,
  },
  // {
  //   id: "meetup-2",
  //   title: "Meetup 2",
  //   subtitle: "CyberSecurity Meetup",
  //   date: "Thu April 24 2025",
  //   day: "Thursday",
  //   time: "10:00 AM",
  //   location: "Indian Institute of Management",
  //   city: "Bengaluru",
  //   country: "India",
  //   eventType: "meetup",
  //   capacity: "near capacity",
  //   image: "https://images.unsplash.com/photo-1590065707046-4fde65275b2e?q=80&w=1930&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   url: "/event/meetup-2",
  //   description: "Building on the success of our first meetup, join us for the second CyberSecurity Meetup.",
  //   tags: ["cybersecurity", "advanced techniques", "firmware analysis"],
  //   registrationStatus: true, // Registration open
  //   registrationLink: "https://forms.google.com/",
  // },
]

const pastEvents: Event[] = [
  {
    id: "past-microchip-makeover-final-bsidedehradun",
    title: "Microchip Makeover Village - Final Edition",
    subtitle: "BSides Dehradun Conference 2024",
    date: "Sunday September 8 2024",
    day: "Sunday",
    location: "Bangalore",
    city: "Bangalore",
    country: "India",
    eventType: "conference",
    capacity: "full",
    image: "/eventImages/past/bsides-dehradun.gif",
    url: "/event/past-microchip-makeover-final-bsidedehradun",
    description:
      "The Chip Makeover Village welcomed hardware hackers, electronics enthusiasts, engineers, and researchers to BSides-Dehradun Conference 2024. This village was a hacker's playground for chip modification, reverse engineering, reballing techniques, and data dumping.",
    tags: ["hardware hacking", "chip modification", "reverse engineering"],
    registrationStatus: false,
  },
  {
    id: "past-microchip-makeover-vulncon",
    title: "Microchip Makeover Village",
    subtitle: "Vulncon Conference 2024",
    date: "Sunday June 23 2024",
    day: "Sunday",
    location: "Bangalore",
    city: "Bangalore",
    country: "India",
    eventType: "conference",
    capacity: "full",
    image: "/eventImages/past/vulncon-2024.gif",
    url: "/event/past-microchip-makeover-vulncon",
    description:
      "At Vulncon Conference 2024 in Bangalore, the Chip Makeover Village brought together hardware hackers and researchers for hands-on sessions in chip modification, reverse engineering, reballing, and data dumping.",
    tags: ["hardware hacking", "chip modification", "reverse engineering"],
    registrationStatus: false,
  },
  {
    id: "past-hardware-security-101-craccon",
    title: "Hardware Security 101 Workshop",
    subtitle: "Craccon Conference 2024",
    date: "Saturday January 27 2024",
    location: "Bangalore",
    day: "Saturday",
    city: "Bangalore",
    country: "India",
    eventType: "workshop",
    capacity: "full",
    image: "/eventImages/past/cracon-2024.gif",
    url: "/event/past-hardware-security-101-craccon",
    description:
      "A one-day workshop dedicated to advancing skills in IoT and hardware security. Covered PCB analysis, firmware dumping, debugging, and communication protocols to help secure IoT devices against emerging threats.",
    tags: ["iot security", "hardware security", "firmware analysis"],
    registrationStatus: false,
  },
  {
    id: "past-microchip-makeover-craccon",
    title: "Microchip Makeover Village",
    subtitle: "CRACCON Conference 2024",
    date: "Sunday January 28 2024",
    day: "Sunday",
    city: "Bangalore",
    country: "India",
    location: "Bangalore",
    eventType: "conference",
    capacity: "full",
    image: "/eventImages/past/chip-makeover.gif",
    url: "/event/past-microchip-makeover-craccon",
    description:
      "At CRACCON Conference 2024 in Delhi, the Chip Makeover Village provided deep dives into chip modification, reverse engineering, reballing techniques, and data dumping for hardware enthusiasts.",
    tags: ["hardware hacking", "chip modification", "reverse engineering"],
    registrationStatus: false,
  },
  {
    id: "past-iot-hacking-village-c0c0n16",
    title: "IoT Hacking and Security Village",
    subtitle: "c0c0n@16",
    date: "Wednesday October 4 2023 - Thursday October 5 2023",
    day: "Wednesday",
    city: "Bangalore",
    country: "India",
    eventType: "conference",
    location: "Bangalore",
    capacity: "full",
    image: "/eventImages/past/c0c0n.gif",
    url: "/event/past-iot-hacking-security-c0c0n16",
    description:
      "The IoT Hacking & Security Village at c0c0n 2023 featured expert-led workshops on firmware analysis and IoT penetration testing, live demos of cutting-edge exploits, and an IoT-focused Capture The Flag challenge.",
    tags: ["iot security", "penetration testing", "capture the flag"],
    registrationStatus: false,
  },
  {
    id: "past-chipoff-village-ctf-bsidestahmedabad",
    title: "Chipoff Village and Hardware CTF",
    subtitle: "BSides Ahmedabad",
    date: "Friday October 6 2023",
    day: "Friday",
    city: "Bangalore",
    country: "India",
    eventType: "hackathon",
    location: "Bangalore",
    capacity: "full",
    image: "/eventImages/past/ahmedabad.gif",
    url: "/event/past-chipoff-village-ctf-bsidestahmedabad",
    description:
      "At BSides Ahmedabad, the Chip-off Village offered hands-on eMMC chip data extraction techniques alongside a hardware Capture The Flag event focused on firmware exploitation via PCB pinouts.",
    tags: ["chip-off", "hardware ctf", "firmware exploitation"],
    registrationStatus: false,
  },
  {
    id: "past-mastering-iot-security-seasides",
    title: "Mastering IoT Security Workshop",
    subtitle: "Seasides",
    date: "Thursday September 21 2023",
    day: "Thursday",
    city: "Bangalore",
    country: "India",
    eventType: "workshop",
    location: "Bangalore",
    capacity: "full",
    image: "/eventImages/past/seasides.gif",
    url: "/event/past-mastering-iot-security-seasides",
    description:
      "An in-depth workshop on mastering IoT security, covering device hardening, secure communication protocols, and network security for IoT ecosystems to deepen participants' cybersecurity expertise.",
    tags: ["iot security", "device hardening", "network security"],
    registrationStatus: false,
  },
];

// Capacity badge component
function CapacityBadge({ capacity }: { capacity: Event["capacity"] }) {
  const getCapacityColor = () => {
    switch (capacity) {
      case "available":
        return "bg-green-500/20 text-green-500 dark:bg-green-500/30 dark:text-green-400"
      case "limited":
        return "bg-yellow-500/20 text-yellow-600 dark:bg-yellow-500/30 dark:text-yellow-400"
      case "near capacity":
        return "bg-orange-500/20 text-orange-600 dark:bg-orange-500/30 dark:text-orange-400"
      case "full":
        return "bg-red-500/20 text-red-600 dark:bg-red-500/30 dark:text-red-400"
      default:
        return "bg-primary/20 text-primary"
    }
  }

  return (
    <div className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getCapacityColor())}>
      <Users className="w-3 h-3 mr-1" />
      {capacity.charAt(0).toUpperCase() + capacity.slice(1)}
    </div>
  )
}

// Registration status badge component
function RegistrationStatusBadge({ status }: { status: boolean }) {
  return (
    <div
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        status
          ? "bg-green-500/20 text-green-500 dark:bg-green-500/30 dark:text-green-400"
          : "bg-gray-500/20 text-gray-600 dark:bg-gray-500/30 dark:text-gray-400",
      )}
    >
      {status ? (
        <>
          <div className="h-2 w-2 rounded-full bg-green-500 mr-1.5 animate-pulse"></div>
          Registration Open
        </>
      ) : (
        <>
          <div className="h-2 w-2 rounded-full bg-gray-500 mr-1.5"></div>
          Registration Closed
        </>
      )}
    </div>
  )
}

// Event card component
function EventCard({ event }: { event: Event }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <Link href={event.url} className="block">
        <Card className="overflow-hidden border-0 shadow-md glass-card hover:shadow-lg transition-shadow">
          <div className="p-6 flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">
                    {event.date} <span className="opacity-70">{event.day}</span>
                  </span>
                </div>
                <h3 className="text-2xl font-bold gradient-heading-3 font-roboto">{event.title}</h3>
                <p className="text-lg text-primary font-medium">{event.subtitle}</p>
              </div>

              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span className="text-sm">
                  {event.location}, {event.city}
                </span>
              </div>

              {/* Display event type, capacity, and registration status */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
                </span>
                <CapacityBadge capacity={event.capacity} />
                <RegistrationStatusBadge status={event.registrationStatus} />
              </div>

              {/* Display tags */}
              {event.tags && event.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {event.tags.map((tag) => (
                    <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="w-full md:w-40 h-40 relative rounded-md overflow-hidden flex-shrink-0 order-first md:order-last">
              <Image
                src={event.image || "/placeholder.svg"}
                alt={event.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 160px"
              />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}

// Update the EventsPage component
export default function EventsPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [filteredUpcomingEvents, setFilteredUpcomingEvents] = useState<Event[]>(upcomingEvents)
  const [filteredPastEvents, setFilteredPastEvents] = useState<Event[]>(pastEvents)

  // Apply filters to events
  useEffect(() => {
    setFilteredUpcomingEvents(upcomingEvents)
    setFilteredPastEvents(pastEvents)
  }, [])

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  // Convert events to calendar format
  const calendarEvents = filteredUpcomingEvents.map((event) => ({
    id: event.id,
    date: event.date,
    title: event.title,
    url: event.url,
  }))

  return (
    <div className="container py-16 space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4 max-w-3xl mx-auto"
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl heading-1 white-silver-gradient font-roboto">
          Events
        </h1>
        <p className="text-xl body-text text-muted-foreground">
          Join us at our upcoming events, workshops, and conferences to learn about the latest in IoT security.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="archive">Archive</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming" className="space-y-6">
              {filteredUpcomingEvents.length === 0 ? (
                <div className="text-center py-12 bg-muted/30 rounded-lg">
                  <h2 className="text-2xl font-medium mb-4">No events match your filters</h2>
                  <p className="text-muted-foreground">Try adjusting your filters to see more events.</p>
                </div>
              ) : (
                filteredUpcomingEvents.map((event) => <EventCard key={event.id} event={event} />)
              )}
            </TabsContent>
            <TabsContent value="archive" className="space-y-6">
              {filteredPastEvents.length === 0 ? (
                <div className="text-center py-12 bg-muted/30 rounded-lg">
                  <h2 className="text-2xl font-medium mb-4">No past events match your filters</h2>
                  <p className="text-muted-foreground">Try adjusting your filters to see more events.</p>
                </div>
              ) : (
                filteredPastEvents.map((event) => <EventCard key={event.id} event={event} />)
              )}
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card className="p-6 glass-card">
            <div className="flex items-center justify-between mb-4">
              <Button variant="outline" size="icon" onClick={prevMonth} className="h-8 w-8">
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Previous month</span>
              </Button>
              <h3 className="text-lg font-medium">
                {currentMonth.toLocaleString("default", { month: "long" })} {currentMonth.getFullYear()}
              </h3>
              <Button variant="outline" size="icon" onClick={nextMonth} className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
                <span className="sr-only">Next month</span>
              </Button>
            </div>
            <EventCalendar currentMonth={currentMonth} events={calendarEvents} />
          </Card>


          {/* //TODO: Note for Mr.IoT Add this in future if you have a working Google Calendar Workflow. */}
          {/* <Card className="p-6 glass-card">
            <h3 className="text-lg font-semibold gradient-heading-3 mb-4">Subscribe to Events</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Stay updated with our latest events. Subscribe to our calendar or follow us on social media.
            </p>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Add to Google Calendar
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                iCal Export
              </Button>
            </div>
          </Card> */}
        </div>
      </div>
    </div>
  )
}