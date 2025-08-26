"use client";

import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { notFound } from "next/navigation";

// Updated Event type with registration status and form link
interface Event {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  day: string;
  time?: string;
  location: string;
  city: string;
  country: string;
  eventType: "meetup" | "workshop" | "conference" | "webinar" | "hackathon";
  capacity: "available" | "limited" | "near capacity" | "full";
  image: string;
  description: string;
  tags: string[];
  registrationStatus: boolean; // true = open, false = closed
  registrationLink?: string; // Optional link to registration form
  speakers?: {
    name: string;
    role: string;
    image: string;
  }[];
  agenda?: {
    time: string;
    title: string;
    description: string;
  }[];
}

const eventsData: Record<string, Event> = {
  "vulncon-2025": {
    id: "vulncon-2025",
    title: "Solder & Spark Badge Village",
    subtitle: "Vulncon Conference",
    date: "Thursday May 1 2025",
    day: "Thursday",
    time: "9:30 AM",
    location: "National Science Seminar Complex, IISc",
    city: "Bangalore",
    country: "India",
    eventType: "meetup",
    capacity: "available",
    image:
      "/eventImages/upcoming/solder-and-spark-vulncon.png",
    description:
      "Join us for our first CyberSecurity Meetup where we'll discuss the latest trends in IoT security, share insights from recent research, and network with fellow security professionals.",
    tags: ["cybersecurity", "networking", "iot security"],
    registrationStatus: true,
    registrationLink:
      "https://vulncon.in/events/vulncon2025/village/solder-and-spark-badge",
    speakers: [
      {
        name: "Mohammed Saqeeb Shariff",
        role: "Senior Specialist @ SISA",
        image: "/Saqeeb.webp",
      },
      {
        name: "Karthik Ekanathan",
        role: "QE Engineer @ Crestron",
        image: "/Karthik.jpg",
      },
    ],
    agenda: [
      {
        time: "9:30 AM - 10:00 AM",
        title: "Registration",
        description: "Check-in and networking",
      },
      {
        time: "10:00 AM - 11:30 AM",
        title: "IoT Security Landscape",
        description: "Overview of current threats and challenges",
      },
      {
        time: "11:30 AM - 1:00 PM",
        title: "Hands-on Workshop",
        description: "Practical demonstration of security testing",
      },
    ],
  },

  "past-microchip-makeover-final-bsidedehradun": {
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
    description:
      "The Chip Makeover Village welcomed hardware hackers, electronics enthusiasts, engineers, and researchers to BSides-Dehradun Conference 2024. This village was a hacker’s playground for chip modification, reverse engineering, reballing techniques, and data dumping.",
    tags: ["hardware hacking", "chip modification", "reverse engineering"],
    registrationStatus: false,
  },

  "past-microchip-makeover-vulncon": {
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
    description:
      "At Vulncon Conference 2024 in Bangalore, the Chip Makeover Village brought together hardware hackers and researchers for hands-on sessions in chip modification, reverse engineering, reballing, and data dumping.",
    tags: ["hardware hacking", "chip modification", "reverse engineering"],
    registrationStatus: false,
  },

  "past-hardware-security-101-craccon": {
    id: "past-hardware-security-101-craccon",
    title: "Hardware Security 101 Workshop",
    subtitle: "Craccon Conference 2024",
    date: "Saturday January 27 2024",
    day: "Saturday",
    location: "Bangalore",
    city: "Bangalore",
    country: "India",
    eventType: "workshop",
    capacity: "full",
    image: "/eventImages/past/cracon-2024.gif",
    description:
      "A one-day workshop dedicated to advancing skills in IoT and hardware security. Covered PCB analysis, firmware dumping, debugging, and communication protocols to help secure IoT devices against emerging threats.",
    tags: ["iot security", "hardware security", "firmware analysis"],
    registrationStatus: false,
  },

  "past-microchip-makeover-craccon": {
    id: "past-microchip-makeover-craccon",
    title: "Microchip Makeover Village",
    subtitle: "CRACCON Conference 2024",
    date: "Sunday January 28 2024",
    day: "Sunday",
    time: "",
    location: "Bangalore",
    city: "Bangalore",
    country: "India",
    eventType: "conference",
    capacity: "full",
    image: "/eventImages/past/chip-makeover.gif",
    description:
      "At CRACCON Conference 2024 in Delhi, the Chip Makeover Village provided deep dives into chip modification, reverse engineering, reballing techniques, and data dumping for hardware enthusiasts.",
    tags: ["hardware hacking", "chip modification", "reverse engineering"],
    registrationStatus: false,
  },

  "past-iot-hacking-village-c0c0n16": {
    id: "past-iot-hacking-village-c0c0n16",
    title: "IoT Hacking and Security Village",
    subtitle: "c0c0n@16",
    date: "Wednesday October 4 2023 - Thursday October 5 2023",
    day: "Wednesday",
    location: "Bangalore",
    city: "Bangalore",
    country: "India",
    eventType: "conference",
    capacity: "full",
    image: "/eventImages/past/c0c0n.gif",
    description:
      "The IoT Hacking & Security Village at c0c0n 2023 featured expert-led workshops on firmware analysis and IoT penetration testing, live demos of cutting-edge exploits, and an IoT-focused Capture The Flag challenge.",
    tags: ["iot security", "penetration testing", "capture the flag"],
    registrationStatus: false,
  },

  "past-chipoff-village-ctf-bsidestahmedabad": {
    id: "past-chipoff-village-ctf-bsidestahmedabad",
    title: "Chipoff Village and Hardware CTF",
    subtitle: "BSides Ahmedabad",
    date: "Friday October 6 2023",
    day: "Friday",
    location: "Bangalore",
    city: "Bangalore",
    country: "India",
    eventType: "hackathon",
    capacity: "full",
    image: "/eventImages/past/ahmedabad.gif",
    description:
      "At BSides Ahmedabad, the Chip-off Village offered hands-on eMMC chip data extraction techniques alongside a hardware Capture The Flag event focused on firmware exploitation via PCB pinouts.",
    tags: ["chip-off", "hardware ctf", "firmware exploitation"],
    registrationStatus: false,
  },

  "past-mastering-iot-security-seasides": {
    id: "past-mastering-iot-security-seasides",
    title: "Mastering IoT Security Workshop",
    subtitle: "Seasides",
    date: "Thursday September 21 2023",
    day: "Thursday",
    location: "Bangalore",
    city: "Bangalore",
    country: "India",
    eventType: "workshop",
    capacity: "full",
    image: "/eventImages/past/seasides.gif",
    description:
      "An in-depth workshop on mastering IoT security, covering device hardening, secure communication protocols, and network security for IoT ecosystems to deepen participants’ cybersecurity expertise.",
    tags: ["iot security", "device hardening", "network security"],
    registrationStatus: false,
  },
};

// Capacity badge component
function CapacityBadge({ capacity }: { capacity: Event["capacity"] }) {
  const getCapacityColor = () => {
    switch (capacity) {
      case "available":
        return "bg-green-500/20 text-green-500 dark:bg-green-500/30 dark:text-green-400";
      case "limited":
        return "bg-yellow-500/20 text-yellow-600 dark:bg-yellow-500/30 dark:text-yellow-400";
      case "near capacity":
        return "bg-orange-500/20 text-orange-600 dark:bg-orange-500/30 dark:text-orange-400";
      case "full":
        return "bg-red-500/20 text-red-600 dark:bg-red-500/30 dark:text-red-400";
      default:
        return "bg-primary/20 text-primary";
    }
  };

  return (
    <div
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCapacityColor()}`}
    >
      <Users className="w-3 h-3 mr-1" />
      {capacity.charAt(0).toUpperCase() + capacity.slice(1)}
    </div>
  );
}

export default function EventPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = React.use(props.params);
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    setLoading(true);
    setTimeout(() => {
      const foundEvent = eventsData[slug];
      setEvent(foundEvent || null);
      setLoading(false);
    }, 500);
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-16 flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading event...</div>
      </div>
    );
  }

  if (!event) {
    notFound();
  }

  return (
    <div className="container py-16 space-y-12">
      <div className="flex items-center gap-4">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="elevated-button-secondary"
        >
          <Link href="/events">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Events
          </Link>
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left column - Event image and details */}
          <div className="md:col-span-1 space-y-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg">
              <Image
                src={event.image || "/placeholder.svg"}
                alt={event.title}
                fill
                className="object-cover"
              />
            </div>

            <Card className="glass-card">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-lg font-semibold gradient-heading-3">
                  Event Details
                </h3>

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
                    <p className="font-medium">{event.time}</p>
                    <p className="text-sm text-muted-foreground">Local Time</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">{event.location}</p>
                    <p className="text-sm text-muted-foreground">
                      {event.city}, {event.country}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <CapacityBadge capacity={event.capacity} />
                </div>
              </CardContent>
            </Card>

            {/* Registration status card */}
            <Card
              className={`glass-card ${event.registrationStatus ? "border-green-500/20" : "border-primary/20"}`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  {event.registrationStatus ? (
                    <>
                      <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
                      <h3 className="text-lg font-semibold gradient-heading-3">
                        Registration Open
                      </h3>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold gradient-heading-3">
                        Registration Closed
                      </h3>
                    </>
                  )}
                </div>

                {event.registrationStatus ? (
                  <>
                    <p className="text-sm text-muted-foreground">
                      Registration is currently open for this event. Secure your
                      spot by registering now.
                    </p>
                    <Button asChild className="w-full elevated-button">
                      <a
                        href={event.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Register Now
                      </a>
                    </Button>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    This event is not currently taking registrations. You may
                    contact the host or subscribe to receive updates.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right column - Event content */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {event.eventType.charAt(0).toUpperCase() +
                    event.eventType.slice(1)}
                </span>
                <span className="text-sm text-muted-foreground">
                  {event.city}, {event.country}
                </span>
              </div>

              <h1 className="text-4xl font-bold gradient-heading-1 font-roboto mb-2">
                {event.title}
              </h1>
              <p className="text-xl text-primary font-medium">
                {event.subtitle}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {event.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/events?tags=${tag}`}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full hover:bg-primary/20 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold gradient-heading-2 font-roboto">
                About This Event
              </h2>
              <p className="text-muted-foreground">{event.description}</p>
            </div>

            {/* Agenda */}
            {event.agenda && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold gradient-heading-2 font-roboto">
                  Event Agenda
                </h2>
                <div className="space-y-4">
                  {event.agenda.map((item, index) => (
                    <div
                      key={index}
                      className="border-l-2 border-primary/30 pl-4 py-2"
                    >
                      <p className="text-sm text-primary font-mono">
                        {item.time}
                      </p>
                      <h3 className="font-medium">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Speakers */}
            {event.speakers && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold gradient-heading-2 font-roboto">
                  Speakers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {event.speakers.map((speaker, index) => (
                    <Card key={index} className="glass-card">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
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
                            <p className="text-sm text-primary">
                              {speaker.role}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
