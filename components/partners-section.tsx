"use client"

import { Button } from "@/components/ui/button"
import { ConconLogo } from "@/components/concon-logo"
import { CracLearningLogo } from "@/components/crac-learning-logo"
import { BsidesAgraLogo } from "@/components/bsides-agra-logo"
import { BsidesVadodaraLogo } from "@/components/bsides-vadodara-logo"
import { BsidesAhmedabadLogo } from "@/components/bsides-ahmedabad-logo"
import { UstLogo } from "@/components/ust-logo"
import { MiniorangeLogo } from "@/components/miniorange-logo"
import Link from "next/link"
import { NullconLogo } from "@/components/nullcon-logo"
import type React from "react"
import { VulnconLogo } from "./vulncon-logo"
import { YokaiLogo } from "@/components/yokai-logo"
import { motion } from "framer-motion"

export const PartnersSection: React.FC = () => {
  return (
    <section id="partners" className="container py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-4 mb-8 sm:mb-10 md:mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl heading-2 white-silver-gradient font-roboto">
          Our Partners
        </h2>
        <p className="text-xl body-text text-muted-foreground max-w-3xl mx-auto">
          We collaborate with leading organizations in the cybersecurity industry to advance IoT security research and
          education.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-6 sm:space-y-8 mb-8 sm:mb-12 md:mb-16"
      >
        <h3 className="text-2xl font-bold tracking-tight heading-3 white-silver-gradient font-roboto">Sponsors</h3>
        <div className="flex justify-center items-center">
          <Link href="https://www.yokai.network/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <YokaiLogo width={160} height={56} className="w-[160px] h-[56px] sm:w-[200px] sm:h-[70px]" />
            </a>
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-6 sm:space-y-8 mb-8 sm:mb-12 md:mb-16"
      >
        <h3 className="text-2xl font-bold tracking-tight heading-3 white-silver-gradient font-roboto">Knowledge Partners</h3>
        <div className="flex justify-center items-center">
          <Link href="https://www.bsidesagra.com/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <BsidesAgraLogo width={200} height={100} />
            </a>
          </Link>
        </div>
      </motion.div>



      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-6 sm:space-y-8 mb-8 sm:mb-12 md:mb-16"
      >
        <h3 className="text-2xl font-bold tracking-tight heading-3 white-silver-gradient font-roboto">
          Community Partners
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          <Link href="https://c0c0n.org/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <ConconLogo width={200} height={80} className="w-[200px] h-[80px] sm:w-[240px] sm:h-[100px]" />
            </a>
          </Link>
          <Link href="https://nullcon.net/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <NullconLogo width={160} height={80} className="w-[160px] h-[80px] sm:w-[200px] sm:h-[100px]" />
            </a>
          </Link>
          <Link href="https://vulncon.in/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <VulnconLogo width={160} height={80} className="w-[160px] h-[80px] sm:w-[200px] sm:h-[100px]" />
            </a>
          </Link>
          <Link href="https://www.crac-learning.com/craccon25" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <CracLearningLogo width={160} height={64} className="w-[160px] h-[64px] sm:w-[200px] sm:h-[80px]" />
            </a>
          </Link>
          <Link href="https://bsidesvadodara.in/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <BsidesVadodaraLogo width={160} height={80} className="w-[160px] h-[80px] sm:w-[200px] sm:h-[100px]" />
            </a>
          </Link>
          <Link href="https://www.ust.com/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <UstLogo width={100} height={50} className="w-[100px] h-[50px] sm:w-[120px] sm:h-[60px]" />
            </a>
          </Link>
          <Link href="https://miniorange.com/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <MiniorangeLogo width={160} height={80} className="w-[160px] h-[80px] sm:w-[200px] sm:h-[100px]" />
            </a>
          </Link>
          <Link href="https://bsidesahmedabad.in/" legacyBehavior>
            <a target="_blank" rel="noopener noreferrer">
              <BsidesAhmedabadLogo width={160} height={80} className="w-[160px] h-[80px] sm:w-[200px] sm:h-[100px]" />
            </a>
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-center space-y-4 sm:space-y-6 max-w-3xl mx-auto bg-primary/10 p-4 sm:p-6 md:p-8 rounded-lg"
      >
        <h3 className="text-2xl font-bold tracking-tight heading-3 white-silver-gradient font-roboto">
          Interested in partnering with us?
        </h3>
        <p className="text-lg body-text text-muted-foreground">
          We're always looking for new collaboration opportunities with organizations that share our mission of
          advancing IoT security.
        </p>
        <Button asChild size="lg" variant="glass">
          <Link href="/contact">Contact Us</Link>
        </Button>
      </motion.div>
    </section>
  )
}
