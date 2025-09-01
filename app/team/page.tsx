"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import Image from "next/image"
import { motion } from "framer-motion"
import { useState } from "react"
import { useTheme } from "next-themes"
import { BsidesVadodaraLogo } from "@/components/bsides-vadodara-logo"
import { BsidesAhmedabadLogo } from "@/components/bsides-ahmedabad-logo"
import { MiniorangeLogo } from "@/components/miniorange-logo"
import { UstLogo } from "@/components/ust-logo"

// Team member type
type TeamMember = {
  name: string
  role: string
  bio?: string
  image: string
  social: {
    twitter?: string
    linkedin?: string
    github?: string
  }
}

// Team data - Updated with more specific categories
const founders: TeamMember[] = [
  {
    name: "Mr-IoT",
    role: "Founder",
    bio: "I am that guy.",
    image: "/MrIOT.webp",
    social: {
      linkedin: "https://www.linkedin.com/in/veeraiot/",
    },
  },
]

const coreTeam: TeamMember[] = [

  {
    name: "Mohammad Saqeeb Shariff",
    role: "Hardware Security Researcher",
    bio: "Mohammed Saqeeb Shariff is a Hardware Hacker and a Core Member of the IoT Security Research Group (IoTSRG). He also serves as the Chapter Lead for Null Bangalore. Saqeeb is a curiosity-driven individual with a keen interest in hardware exploitation and cloud security. His expertise lies in probing deeply into embedded systems, breaking into hardware boards, and uncovering misconfigurations in cloud infrastructures. His hands-on, inquisitive nature fuels his commitment to making systems more secure from the ground up.",
    image: "/Saqeeb.webp",
    social: {
      linkedin: "https://www.linkedin.com/in/falcnix/",
    },
  },
  {
    name: "Karthik",
    role: "Network & Application Pentester And PCB Design Expert",
    bio: "Karthik is a seasoned Network and Application Pentester with a strong background in PCB design. He currently serves as a Lead Testing Engineer at Crestron, where he specializes in DM (DigitalMedia) products. His expertise lies in identifying vulnerabilities in both networks and applications, as well as crafting reliable, high-performance hardware through advanced PCB design practices. Karthik brings a critical eye to testing and a hands-on approach to engineering secure and efficient systems.",
    image: "/Karthik.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/karthik-e-7915304b/",
    },
  },
  
]

const researchers: TeamMember[] = [
  {
    name: "Saurabh",
    role: "Cloud and IoT Security Researcher",
    bio: "Saurabh is a Senior Security Engineer with a deep passion for cybersecurity, specializing in red teaming, application security research, and cloud security. His expertise covers a broad spectrum, including Android and iOS application security, IoT penetration testing, and securing cloud infrastructures.",
    image: "/Saurabh.webp",
    social: {
      linkedin: "https://www.linkedin.com/in/saurabh-kumar-pandey-1303b4126/",
    },
  },
  {
    name: "Jose",
    role: "IoT Security Researcher",
    bio: 'Jose is an organic hacker known for blending cybersecurity with a passion for biohacking and healthy living. He actively shares insights on both security and wellness, believing in a holistic approach to life and tech. A strong supporter of charitable causes, Jose humorously advocates for "helping noobs to exit Vim," championing the idea that everyone deserves the chance to write—and quit—with confidence. His lighthearted approach masks a deep commitment to community, accessibility, and continuous learning in the tech space.',
    image: "/Jose.webp",
    social: {
      twitter: "https://x.com/0xz3z4d45",
      linkedin: "https://www.linkedin.com/in/zezadas/",
    },
  },
  {
    name: "Matt Brown",
    role: "Security Researcher",
    bio: "Matt Brown is an Embedded Security Pentester and Reverse Engineer with a strong affinity for Linux and low-level systems. Over the course of his career, he has built a diverse skill set across security testing, system administration, and software engineering. Matt thrives on tackling complex security challenges, uncovering vulnerabilities, and working closely with organizations to remediate issues and strengthen their products. His practical, hands-on expertise ensures that the solutions he provides are not just secure, but also business-effective.",
    image: "/Matt.webp",
    social: {
      linkedin: "https://www.linkedin.com/in/mattbrwn/",
    },
  },
  {
    name: "Sanjay NS",
    role: "Product Security Engineer at Honeywell",
    bio: "Balancing bits and lenses, Sanjay NS is a Product Security Engineer at Honeywell, where he safeguards OT and IoT ecosystems. He leads the NULL Bangalore chapter, actively contributing to the security community. As a researcher with IoTSRG.org, his interests lie in IoT security, RF devices, and emerging IoT protocols. He is currently exploring HAM radios, RTL-SDR, and other RF technologies. With certifications including eWPT, CCNA, AWS, Azure, and OCI, he brings strong technical expertise. Outside of cybersecurity, his passion for photography reminds him that there’s creativity even in code.",
    image: "/Sanjay.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/sanjay-ns/",
    },
  },
]

const volunteers: TeamMember[] = [
  {
    name: "Sunita Sharma",
    role: "Deputy Security Manager at Titan",
    bio: "Sunita Sharma is an Associate Security Research Analyst and Penetration Tester with a strong passion for uncovering and understanding emerging threats in today's digital world. She specializes in Web, Mobile Application, and API penetration testing, actively working to identify and mitigate vulnerabilities. Sunita is driven by a desire to help organizations build more secure products while continuously expanding her expertise and discovering her full potential in the cybersecurity domain.",
    image: "/SunitaSharma.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/sunita-sharma-681bbba2/",
    },
  },
  {
    name: "Monika Sahu",
    role: "Security Researcher at Quick Heal",
    bio: "Monika Sahu is a Cybersecurity Enthusiast and Security Researcher at Quick Heal. With a focus on reverse engineering and vulnerability research, she also actively contributes to the security community as a volunteer at Seaside International Security Conference. Monika combines her technical prowess with a strong commitment to learning and collaborative growth in the cybersecurity space.",
    image: "/MonikaSahu.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/monika-sahu-4d5a/",
    },
  },
  {
    name: "Abida Shariff",
    role: "Lead Security Engineer at RedSentry",
    bio: "Abida Shariff is a seasoned Security Engineer with over 5 years of experience in penetration testing across web, mobile (Android & iOS), cloud environments, infrastructure, and red teaming. She is highly skilled in conducting source code reviews and simulating real-world attacks to strengthen organizational defenses. Abida holds top industry certifications including OSCP, eJPT, CEH, and CCNA, and has led numerous security assessments to help clients proactively mitigate risks and build resilient digital systems.",
    image: "/Abidashariff.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/abidashariff/",
    },
  },
  
]

// Keeping the collaborations data but not displaying it

// Partner type
type Partner = {
  name: string
  type: "Partner" | "Sponsor" | "Knowledge Partner"
  logo: string
  url: string
}

// Partners data
const partners: Partner[] = [
  {
    name: "Yokai Network",
    type: "Sponsor",
    logo: "/yokai-logo.png",
    url: "https://yokai.network",
  },
  {
    name: "CRAC Learning",
    type: "Knowledge Partner",
    logo: "/craclearning-dark.png",
    url: "https://www.crac-learning.com/craccon25",
  },
  {
    name: "c0c0n Gandhinagar",
    type: "Partner",
    logo: "/cocon-dark.svg",
    url: "https://c0c0n.org/",
  },
  {
    name: "Nullcon Goa",
    type: "Partner",
    logo: "/nullcon-all.png",
    url: "https://nullcon.net",
  },
  {
    name: "Vulncon",
    type: "Partner",
    logo: "/vulncon.png",
    url: "https://vulncon.in/",
  },
  {
    name: "BSides Agra",
    type: "Partner",
    logo: "/bsides-agra.png",
    url: "https://www.bsidesagra.com/",
  },
  {
    name: "BSides Vadodara",
    type: "Partner",
    logo: "/bsides-vadodara-dark.png",
    url: "https://bsidesvadodara.in/",
  },
  {
    name: "MiniOrange",
    type: "Partner",
    logo: "/miniorange-logo-dark.png",
    url: "https://miniorange.com/",
  },
  {
    name: "UST",
    type: "Partner",
    logo: "/UST-dark.png",
    url: "https://www.ust.com/",
  },
  {
    name: "BSides Ahmedabad",
    type: "Partner",
    logo: "/bsides-ahmedabad-dark.png",
    url: "https://bsidesahmedabad.in/",
  },
]

// Team member card component
function TeamMemberCard({
  member,
  index,
  onClick,
}: { member: TeamMember; index: number; onClick: (arg0: TeamMember) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="team-card cursor-pointer"
      onClick={() => onClick(member)}
    >
      <Card glassCard className="overflow-hidden h-full">
        <CardContent className="p-0">
          <div className="relative aspect-square w-full">
            <Image
              src={member.image || "/placeholder.svg"}
              alt={member.name}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
              loading="lazy"
            />
          </div>
          <div className="p-6 space-y-2">
            <div>
              <h3 className="text-xl font-bold font-roboto gradient-heading-3">{member.name}</h3>
              <p className="text-primary font-medium mono-label">{member.role}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Partner card component
function PartnerCard({ partner, index }: { partner: Partner; index: number }) {
  const { resolvedTheme } = useTheme()

  // Determine the logo source based on partner name and theme
  const getLogoSrc = () => {
    if (partner.name === "Yokai Network") {
      return resolvedTheme === "dark" ? "/yokai-dark.png" : "/yokai-light.png"
    }
    if (partner.name === "c0nc0n Gandhinagar") {
      return resolvedTheme === "dark" ? "/concon-dark.png" : "/concon-light.png"
    }
    if (partner.name === "BSides Vadodara") {
      return resolvedTheme === "dark" ? "/bsides-vadodara-light.png" : "/bsides-vadodara-dark.png"
    }
    if (partner.name === "MiniOrange") {
      return resolvedTheme === "dark" ? "/miniorange-logo-white.png" : "/miniorange-logo-dark.png"
    }
    if (partner.name === "UST") {
      return resolvedTheme === "dark" ? "/UST-light.png" : "/UST-dark.png"
    }
    if (partner.name === "BSides Ahmedabad") {
      return resolvedTheme === "dark" ? "/bsides-ahmedabad-light.png" : "/bsides-ahmedabad-dark.png"
    }
    return partner.logo || "/placeholder.svg"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
    >
      <Card className="overflow-hidden h-full">
        <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
          <div className="relative h-24 w-24">
            <Image src={getLogoSrc() || "/placeholder.svg"} alt={partner.name} fill className="object-contain" />
          </div>
          <div>
            <h3 className="text-lg font-bold">{partner.name}</h3>
            <p className="text-primary text-sm">{partner.type}</p>
          </div>
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Visit Website
          </a>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openMemberModal = (member: TeamMember) => {
    setSelectedMember(member)
    setIsModalOpen(true)
  }

  return (
    <div className="container py-16 space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4 max-w-3xl mx-auto"
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl white-silver-gradient">Our Team</h1>
        <p className="text-xl text-muted-foreground">
          Meet the passionate individuals behind IoT Security Research Group who are dedicated to advancing IoT security
          research and education.
        </p>
      </motion.div>

      {isModalOpen && selectedMember && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="sm:max-w-md bg-background border-border">
            <DialogHeader>
              <DialogTitle className="text-2xl heading-2 gradient-heading-2 font-roboto">
                {selectedMember.name}
              </DialogTitle>
              <DialogDescription className="text-primary accent-text mono-label">
                {selectedMember.role}
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="relative aspect-square w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 mx-auto md:mx-0">
                <Image
                  src={selectedMember.image || "/placeholder.svg"}
                  alt={selectedMember.name}
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="space-y-4">
                {selectedMember.bio && <p className="body-text text-muted-foreground">{selectedMember.bio}</p>}
                <div className="flex flex-col gap-2">
                  {selectedMember.social.twitter && (
                    <a
                      href={selectedMember.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                    >
                      Twitter
                    </a>
                  )}
                  {selectedMember.social.linkedin && (
                    <a
                      href={selectedMember.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                    >
                      LinkedIn
                    </a>
                  )}
                  {selectedMember.social.github && (
                    <a
                      href={selectedMember.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      <Tabs defaultValue="founders" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="founders">Founders</TabsTrigger>
          <TabsTrigger value="core-team">Core Team</TabsTrigger>
          <TabsTrigger value="researchers">Researchers</TabsTrigger>
          <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
        </TabsList>

        <TabsContent value="founders">
          <div className="team-grid">
            {founders.map((member, index) => (
              <TeamMemberCard key={member.name} member={member} index={index} onClick={openMemberModal} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="core-team">
          <div className="team-grid">
            {coreTeam.map((member, index) => (
              <TeamMemberCard key={member.name} member={member} index={index} onClick={openMemberModal} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="researchers">
          <div className="team-grid">
            {researchers.map((member, index) => (
              <TeamMemberCard key={member.name} member={member} index={index} onClick={openMemberModal} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="volunteers">
          <div className="team-grid">
            {volunteers.map((member, index) => (
              <TeamMemberCard key={member.name} member={member} index={index} onClick={openMemberModal} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-3xl mx-auto pt-8"
      >
        <h2 className="text-3xl font-bold tracking-tight white-silver-gradient">Partners & Sponsors</h2>
        <p className="text-muted-foreground">
          We're proud to collaborate with these organizations to advance IoT security research.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {partners.map((partner, index) => (
          <PartnerCard key={partner.name} partner={partner} index={index} />
        ))}
      </div>
    </div>
  )
}
