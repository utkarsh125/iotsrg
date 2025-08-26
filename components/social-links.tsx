"use client"

import { CoffeeIcon, DiscordLogoIcon, GithubLogoIcon, LinkedinLogoIcon, RedditLogoIcon, TelegramLogoIcon, WhatsappLogoIcon, XLogoIcon } from "@phosphor-icons/react"

// Add Discord icon
import { DiscIcon as Discord } from "lucide-react"
import { motion } from "framer-motion"

export function SocialLinks() {
  const socialLinks = [
    {
      name: "Twitter",
      url: "https://x.com/iotsrg1",
      icon: <XLogoIcon size={32} className="h-6 w-6" />,
    },
    {
      name: "GitHub",
      url: "https://github.com/V33RU/IoTSecurity101",
      icon: <GithubLogoIcon size={32} className="h-6 w-6" />,
    },
    {
      name: "Telegram",
      url: "https://t.me/iotsrg",
      icon: <TelegramLogoIcon size={32} className="h-6 w-6" />,
    },
    {
      name: "Reddit",
      url: "https://www.reddit.com/r/IoTSRG/",
      icon: <RedditLogoIcon size={32} className="h-6 w-6" />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/iotsrg/",
      icon: <LinkedinLogoIcon size={32} className="h-6 w-6" />,
    },
    {
      name: "Discord",
      url: "https://discord.com/invite/WRPePTBS2Q",
      icon: <DiscordLogoIcon size={32} className="h-6 w-6" />,
    },
    {
      name: "WhatsApp",
      url: "https://www.whatsapp.com/channel/0029VaiMG6l1iUxX9qnzKb1W",
      icon: <WhatsappLogoIcon size={32} className="h-6 w-6"/>,
    },
    {
      name: "Buy Me a Coffee",
      url: "https://buymeacoffee.com/v33ru",
      icon: <CoffeeIcon size={32} className="h-6 w-6"/>,
    },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto">
      {socialLinks.map((social, index) => (
        <motion.div
          key={social.name}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ y: -3, scale: 1.1 }}
          className="flex justify-center"
        >
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="flex items-center justify-center text-primary p-3 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
          >
            {social.icon}
          </a>
        </motion.div>
      ))}
    </div>
  )
}
