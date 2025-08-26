"use client";

import {
  Award,
  ChevronDown,
  Flag,
  Lightbulb,
  Notebook,
  Sticker,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

import Image from "next/image";
import type React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

type BadgeIcon = { name: string; src: string };

type Sticker = { name: string; src_dark: string; src_light: string };

type FAQItem = {
  title: string;
  content: string;
  badgeIcons?: BadgeIcon[];
  stickers?: Sticker[];
  icon: React.ReactNode;
};

const faqItems: FAQItem[] = [
  {
    title: "Villages",
    content:
      "We organize security villages at major conferences like NullCon, c0c0n, and DEFCON. These villages provide hands-on experience with IoT devices, hardware hacking tools, and security techniques. Participants can explore vulnerabilities, learn exploitation methods, and understand defensive strategies in a collaborative environment.",
    icon: <Users className="h-5 w-5 text-primary" />,
  },
  {
    title: "Workshops",
    content:
      "Our workshops offer deep dives into specialized topics like firmware analysis, hardware exploitation, and secure IoT development. Led by industry experts, these sessions combine theoretical knowledge with practical exercises. Participants gain hands-on experience with real-world tools and techniques used in IoT security assessment and hardening.",
    icon: <Lightbulb className="h-5 w-5 text-primary" />,
  },
  {
    title: "Trainings",
    content:
      "Hands-on training sessions focused on IoT, cybersecurity, and embedded systems. Learn to build and secure real-world projects with guidance from industry experts.",
    icon: <Notebook className="h-5 w-5 text-primary" />,
  },
  {
    title: "CTF (Capture The Flag)",
    content:
      "We design and host IoT-focused CTF competitions that challenge participants to solve security puzzles, exploit vulnerabilities, and defend systems. These competitions simulate real-world scenarios and help security enthusiasts sharpen their skills in a competitive yet collaborative environment. Our CTFs range from beginner-friendly to advanced challenges.",
    icon: <Flag className="h-5 w-5 text-primary" />,
  },
  {
    title: "Badges",
    content:
      "We create custom electronic badges for events and community members. These aren't just cool wearables – they're functional hardware platforms designed to teach electronics, firmware development, and hardware security concepts. Each badge includes challenges and features that encourage exploration and learning.",
    icon: <Award className="h-5 w-5 text-primary" />,
    badgeIcons: [
      { name: "IoTSRG Badge", src: "/badges/iotsrg-badge.png" },
    ],
  },
  {
    title: "Stickers",
    content:
      "Our community stickers have become collectibles in the security world. Each design represents different aspects of IoT security and our community values. Members receive exclusive stickers at events, workshops, and for contributions to our open-source projects. They're a fun way to show your connection to the IoT security community.",
    icon: <Sticker className="h-5 w-5 text-primary" />,
    stickers: [
      {
        name: "Sticker 1",
        src_light: "/stickers/sticker-iotsrg-gold.png",
        src_dark: "/stickers/sticker-iotsrg-gold.png",
      },
    ],
  },
];


function FAQItem({
  item,
  isOpen,
  toggleOpen,
}: {
  item: FAQItem;
  isOpen: boolean;
  toggleOpen: () => void;
}) {
  const badgeSize = item.badgeIcons ? Math.max(100, 200 - item.badgeIcons.length * 10) : 200;

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={toggleOpen}
        className="flex w-full items-center justify-between py-4 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {item.icon}
          <span className="text-lg font-medium">{item.title}</span>
        </div>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-primary transition-transform duration-200",
            isOpen ? "rotate-180" : ""
          )}
        />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-screen pb-4" : "max-h-0"
        )}
      >
        <p className="text-muted-foreground">{item.content}</p>

        {/* badges */}
        {item.badgeIcons && (
          <div className="mt-4 p-4 rounded-3xl">
            <div className="flex flex-col font-manrope justify-center text-center mb-6">
              <h1 className="text-3xl font-bold">Exclusive Community Badges</h1>
              <p className="text-lg">With more coming soon!</p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              {item.badgeIcons.map((badge) => (
                <div
                  key={badge.name}
                  className="flex items-center justify-center"
                >
                  <Image
                    src={badge.src}
                    alt={badge.name}
                    width={badgeSize}
                    height={badgeSize}
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* stickers */}
        {item.stickers && (
          <div className="mt-2 flex flex-wrap gap-4 p-1 justify-center">
            {item.stickers.map((sticker) => (
              <div
                key={sticker.name}
                className="relative w-40 h-40 flex items-center justify-center"
              >
                {/* black version in light mode */}
                <Image
                  src={sticker.src_dark}
                  alt={sticker.name}
                  fill
                  className="object-contain block dark:hidden"
                />
                {/*gold version in dark mode */}
                <Image
                  src={sticker.src_light}
                  alt={sticker.name}
                  fill
                  className="object-contain hidden dark:block"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function WhatWeDoSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [badgeIcons, setBadgeIcons] = useState<BadgeIcon[]>([]);
  const [stickers, setStickers] = useState<Sticker[]>([]);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    fetch("/api/assets")
      .then((res) => res.json())
      .then((data) => {
        setBadgeIcons(
          data.badges.map((src: string, i: number) => ({
            name: `Badge ${i + 1}`,
            src,
          }))
        );
        setStickers(
          data.stickers.map((src: string, i: number) => ({
            name: `Sticker ${i + 1}`,
            src_dark: src,
            src_light: src,
          }))
        );
      });
  }, []);

  // inject dynamic content into existing faqItems
  const dynamicFaqItems = faqItems.map((item) => {
    if (item.title === "Badges") {
      return { ...item, badgeIcons };
    } else if (item.title === "Stickers") {
      return { ...item, stickers };
    }
    return item;
  });

  return (
    <section className="relative py-16">
      {/* background */}
      <div className="absolute inset-0 -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="relative z-10 text-center space-y-4 mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl heading-2 gradient-heading-2 font-roboto">
          Our Initiatives
        </h2>
        <p className="text-xl body-text text-muted-foreground max-w-3xl mx-auto">
          Explore our key activities in IoT security research and community building.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto glass-card p-6 md:p-8"
      >
        <div className="space-y-1">
          {dynamicFaqItems.map((item, idx) => (
            <FAQItem
              key={idx}
              item={item}
              isOpen={openIndex === idx}
              toggleOpen={() => toggleFAQ(idx)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

