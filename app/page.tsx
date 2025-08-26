"use client";

import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PartnersSection } from "@/components/partners-section";
import { SocialLinks } from "@/components/social-links";
import { StatsSection } from "@/components/stats-section";
import { motion } from "framer-motion";

function SectionTitle({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="w-full text-center mb-8"
    >
      <h3 className="text-2xl font-bold font-roboto gradient-heading-2">
        {title}
      </h3>
    </motion.div>
  );
}

export default function Home() {
  const upcomingItems = [
    {
      id: 1,
      image: "/hero.png",
      imageAlt: "IoT Security Research Group Logo",
      title: "Master IoT Security",
      date: "04/07/25",
      description:
        "Join our expert-led training sessions and workshops to gain hands-on experience with the latest IoT security techniques and tools.",
      ctaLink: "https://events.bsidesbangalore.in/event/atp2025",
      ctaText: "Register Now",
    },
  ];

  //State to track the current slide

  const [api, setApi] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const count = upcomingItems.length;

  useEffect(() => {
    if (!api) return;

    //update current index when the carousel changes
    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", handleSelect);

    //Cleanup
    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (api) {
        // If we're at the last slide, go back to the first
        if (current === count - 1) {
          api.scrollTo(0);
        } else {
          api.scrollNext();
        }
      }
    }, 5000); // 5 seconds interval

    return () => clearInterval(interval);
  }, [api, current, count]);

  return (
    <div className="flex flex-col gap-16 pb-16">
      <div className="fixed inset-0 z-[-2] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent pointer-events-none" />

      <section className="relative overflow-hidden">
        <div className="container relative z-10 py-20 md:py-32">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl heading-1 white-silver-gradient font-roboto">
                <span className="gradient-text">IoT</span> Security Research
                Group
              </h1>
              <p className="text-xl body-text text-muted-foreground">
                We're not just another community, we're a movement. Crafting
                tools that hackers and engineers need to break barriers and
                exploit vulnerabilities.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  variant="glass"
                  onClick={() => {
                    document
                      .getElementById("projects")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Our Projects
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    window.location.href = "/what-we-do";
                  }}
                >
                  What We Do
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center items-center"
            >
              <Image
                src="/hero.png"
                alt="IoT Securityy Research Group Logo"
                width={400}
                height={400}
                className="max-w-full h-auto"
                style={{
                  filter: "brightness(1)",
                }}
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl heading-2 white-silver-gradient font-roboto">
            Welcome to the frontlines of IoT Security
          </h2>
          <p className="text-xl body-text text-muted-foreground">
            From our cutting-edge <span className="font-mono">ICE-Bites</span>{" "}
            to the <span className="font-mono">IoT-PTv1 OS</span>, we're shaping
            the future of IoT security. Join the revolution. Together, we're
            redefining what's possible.
          </p>
        </motion.div>
      </section>

      {/* Event CTA sect */}
      <section className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight heading-2 white-silver-gradient font-roboto text-center mb-8">
            Upcoming Events
          </h1>

          <Carousel className="w-full" setApi={setApi}>
            <CarouselContent>
              {upcomingItems.map((item) => (
                <CarouselItem key={item.id}>
                  <Card className="glass-card-featured border-0 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="grid md:grid-cols-2">
                        {/* Left side with image */}
                        <div className="relative flex items-center justify-center p-6 md:p-8">
                          <div className="relative h-48 w-48 md:h-64 md:w-64 overflow-hidden p-4">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.imageAlt}
                              width={200}
                              height={200}
                              className="w-full h-full object-contain"
                              sizes="(max-width: 768px) 192px, 256px"
                            />
                            <div className="absolute inset-0" />
                          </div>
                        </div>

                        {/* Right side with content */}
                        <div className="p-6 md:p-8">
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <h3 className="text-xl md:text-2xl font-bold gradient-heading-3">
                                {item.title}
                              </h3>
                              <p className="text-muted-foreground text-sm">
                                {item.date}
                              </p>
                              <p className="text-muted-foreground">
                                {item.description}
                              </p>
                            </div>

                            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {item.features.map((feature, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-3"
                                >
                                  <div className="bg-primary/10 p-2 rounded-full">
                                    {feature.icon}
                                  </div>
                                  <div>
                                    <p className="font-medium">
                                      {feature.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {feature.subtitle}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div> */}

                            <div className="flex flex-wrap gap-4 pt-2 justify-center sm:justify-start">
                              <Link
                                href={item.ctaLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative group overflow-hidden rounded-lg bg-gradient-to-r from-primary to-primary/80 px-8 py-3 text-white font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
                              >
                                <span className="relative z-10 flex items-center gap-2 justify-center sm:justify-start">
                                  {item.ctaText}
                                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                                </span>
                                <span className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                <span className="absolute bottom-0 left-0 w-full h-1 bg-white/20"></span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="relative" />
              <CarouselNext className="relative" />
            </div>
          </Carousel>
        </motion.div>
      </section>
      {/* Playbooks Section */}
      {/* removed for now. */}

      <section id="projects" className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl heading-2 white-silver-gradient font-roboto">
            Featured Projects
          </h2>
          <p className="text-xl body-text text-muted-foreground max-w-3xl mx-auto">
            Explore our innovative security tools and research projects that are
            shaping the future of IoT security.
          </p>
        </motion.div>

        <div className="bento-grid-featured">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bento-card bento-span-2"
          >
            <Card glassCardFeatured className="p-0 overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/icebite.png"
                  alt="ICE-Bites hardware security testing toolkit"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 font-roboto gradient-heading-3">
                  ICE-Bites Kit
                </h3>
                <p className="text-muted-foreground mb-4">
                  Hardware security testing toolkit designed for IoT device
                  vulnerability assessment and exploitation.
                </p>
                <div className="font-mono text-xs mb-4 flex flex-wrap gap-2">
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    HARDWARE
                  </span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    SECURITY
                  </span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    EXPLOITATION
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 mt-4">
                  <Button asChild variant="outline" size="sm">
                    <a
                      href="https://github.com/iotsrg/ICEBite"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    className=" hover:bg-yellow-600 text-white font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 border-0"
                  >
                    <a
                      href="https://buymeacoffee.com/v33ru/e/324719"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="px-2 py-0.5  text-green-100 dark:text-green-50 rounded-md">
                        Buy Now - $50
                      </span>{" "}
                      <span className="ml-1 text-xs bg-yellow-300 text-yellow-800 px-1.5 py-0.5 rounded-full font-bold">
                        $30 for members
                      </span>
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="bento-card bento-span-2"
          >
            <Card glassCardFeatured className="p-0 overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/IoT-PT1.png"
                  alt="IoT-PTv1 OS penetration testing operating system"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 font-roboto gradient-heading-3">
                  IoT-PTv1 OS
                </h3>
                <p className="text-muted-foreground mb-4">
                  Specialized penetration testing operating system for IoT
                  environments with built-in tools and frameworks.
                </p>
                <div className="font-mono text-xs mb-4 flex flex-wrap gap-2">
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    SOFTWARE
                  </span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    PENTESTING
                  </span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    LINUX
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="glass" size="sm">
                    <a
                      href="https://github.com/IoT-PTv/IoT-PT"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href="https://iot-ptv.github.io/IoT-PT/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Documentation
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="bento-card bento-span-2"
          >
            <Card glassCardFeatured className="p-0 overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/iot-workbench.png"
                  alt="IoT Lab Setup Guide"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 font-roboto gradient-heading-3">
                  IoT Lab Setup Guide
                </h3>
                <p className="text-muted-foreground mb-4">
                  Comprehensive guide for setting up your own IoT security
                  testing laboratory with recommended hardware, software, and
                  configurations.
                </p>
                <div className="font-mono text-xs mb-4 flex flex-wrap gap-2">
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    GUIDE
                  </span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    LAB SETUP
                  </span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    RESOURCES
                  </span>
                </div>
                <Button asChild variant="glass" size="sm">
                  <a
                    href="https://github.com/iotsrg/IoT-Lab-Setup-Guide"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Guide
                  </a>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <PartnersSection />

      <StatsSection />

      <section className="glass py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl heading-2 white-silver-gradient font-roboto">
              Join the IoT Security Revolution
            </h2>
            <p className="text-xl body-text text-muted-foreground">
              Connect with us on social media and stay updated with our latest
              research, tools, and events. Follow our channels for exclusive
              content, community discussions, and opportunities to collaborate.
            </p>
            <div className="mt-8">
              <SocialLinks />
            </div>
            <div className="pt-6">
              <Button asChild size="lg" variant="glass">
                <Link href={"/contact"}>Get in Touch</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
