"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import Image from "next/image"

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

interface TeamModalProps {
  isOpen: boolean
  onClose: () => void
  member: TeamMember | null
}

export function TeamModal({ isOpen, onClose, member }: TeamModalProps) {
  if (!member) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-background border-border">
        {member && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl heading-2 gradient-heading-2 font-roboto">{member.name}</DialogTitle>
              <DialogDescription className="text-primary accent-text mono-label">{member.role}</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="relative aspect-square w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 mx-auto md:mx-0">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="space-y-4">
                {member.bio && <p className="body-text text-muted-foreground">{member.bio}</p>}
                <div className="flex flex-col gap-2">
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                    >
                      Twitter
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                    >
                      LinkedIn
                    </a>
                  )}
                  {member.social.github && (
                    <a
                      href={member.social.github}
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
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
