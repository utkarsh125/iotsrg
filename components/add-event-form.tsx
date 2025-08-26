"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Clock, MapPin, Tag } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function AddEventForm() {
  const [date, setDate] = useState<Date>()
  const [tags, setTags] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      alert("Event submitted successfully! (This is a demo)")
      // Reset form
      e.currentTarget.reset()
      setDate(undefined)
      setTags("")
    }, 1000)
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>Add New Event</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input id="title" placeholder="Enter event title" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Input id="subtitle" placeholder="Enter event subtitle" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Event Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Event Time</Label>
              <div className="flex">
                <Button variant="outline" size="icon" className="rounded-r-none" type="button">
                  <Clock className="h-4 w-4" />
                </Button>
                <Input id="time" placeholder="e.g. 9:30 AM" className="rounded-l-none" required />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <div className="flex">
              <Button variant="outline" size="icon" className="rounded-r-none" type="button">
                <MapPin className="h-4 w-4" />
              </Button>
              <Input id="location" placeholder="Enter event location" className="rounded-l-none" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" placeholder="Enter city" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="eventType">Event Type</Label>
            <Select defaultValue="meetup">
              <SelectTrigger>
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="meetup">Meetup</SelectItem>
                <SelectItem value="workshop">Workshop</SelectItem>
                <SelectItem value="conference">Conference</SelectItem>
                <SelectItem value="webinar">Webinar</SelectItem>
                <SelectItem value="hackathon">Hackathon</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <div className="flex">
              <Button variant="outline" size="icon" className="rounded-r-none" type="button">
                <Tag className="h-4 w-4" />
              </Button>
              <Input
                id="tags"
                placeholder="e.g. cybersecurity, hardware, iot"
                className="rounded-l-none"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>
            {tags && (
              <div className="flex flex-wrap gap-1 mt-2">
                {tags.split(",").map(
                  (tag, i) =>
                    tag.trim() && (
                      <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                        #{tag.trim()}
                      </span>
                    ),
                )}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Enter event description" rows={4} required />
          </div>
        </CardContent>

        <CardFooter className="flex justify-end space-x-2">
          <Button variant="outline" type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Add Event"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
