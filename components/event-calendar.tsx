"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface Event {
  id: string
  date: string
  title: string
  url: string
}

interface CalendarDay {
  date: Date
  isCurrentMonth: boolean
  isToday: boolean
  events: Array<{
    id: string
    title: string
    url: string
  }>
}

interface EventCalendarProps {
  currentMonth: Date
  events: Event[]
}

export function EventCalendar({ currentMonth, events }: EventCalendarProps) {
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([])
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null)

  useEffect(() => {
    const today = new Date()

    // Get first day of the month
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)

    // Get the day of the week for the first day (0 = Sunday, 6 = Saturday)
    const firstDayOfWeek = firstDayOfMonth.getDay()

    // Get the last day of the month
    const lastDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0)

    // Calculate days from previous month to show
    const daysFromPrevMonth = firstDayOfWeek

    // Calculate total days to show (42 = 6 rows of 7 days)
    const totalDays = 42

    const days: CalendarDay[] = []

    // Add days from previous month
    const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    const lastDayOfPrevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 0).getDate()

    for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
      const date = new Date(prevMonth.getFullYear(), prevMonth.getMonth(), lastDayOfPrevMonth - i)

      // Check if this date has events
      const dateString = date.toDateString()
      const eventsForDay = events.filter((event) => new Date(event.date).toDateString() === dateString)

      days.push({
        date,
        isCurrentMonth: false,
        isToday: date.toDateString() === today.toDateString(),
        events: eventsForDay.map((event) => ({
          id: event.id,
          title: event.title,
          url: event.url,
        })),
      })
    }

    // Add days from current month
    for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i)

      // Check if this date has events
      const dateString = date.toDateString()
      const eventsForDay = events.filter((event) => new Date(event.date).toDateString() === dateString)

      days.push({
        date,
        isCurrentMonth: true,
        isToday: date.toDateString() === today.toDateString(),
        events: eventsForDay.map((event) => ({
          id: event.id,
          title: event.title,
          url: event.url,
        })),
      })
    }

    // Add days from next month to fill the calendar
    const remainingDays = totalDays - days.length
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)

    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), i)

      // Check if this date has events
      const dateString = date.toDateString()
      const eventsForDay = events.filter((event) => new Date(event.date).toDateString() === dateString)

      days.push({
        date,
        isCurrentMonth: false,
        isToday: date.toDateString() === today.toDateString(),
        events: eventsForDay.map((event) => ({
          id: event.id,
          title: event.title,
          url: event.url,
        })),
      })
    }

    setCalendarDays(days)
  }, [currentMonth, events])

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  const handleDayClick = (day: CalendarDay) => {
    if (day.events.length > 0) {
      setSelectedDay(selectedDay?.date.toDateString() === day.date.toDateString() ? null : day)
    }
  }

  return (
    <div className="select-none">
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => {
          const hasEvents = day.events.length > 0
          const isSelected = selectedDay?.date.toDateString() === day.date.toDateString()

          const dayClasses = cn(
            "h-9 w-full flex items-center justify-center rounded-md text-sm relative cursor-pointer",
            day.isCurrentMonth ? "text-foreground" : "text-muted-foreground opacity-50",
            day.isToday && "font-bold",
            hasEvents && day.isCurrentMonth && "bg-primary/10 font-medium",
            isSelected && "ring-2 ring-primary",
            hasEvents ? "hover:bg-primary/20" : "hover:bg-muted/50",
            "transition-colors",
          )

          return (
            <div key={index} className="relative">
              <div className={dayClasses} onClick={() => handleDayClick(day)}>
                {day.date.getDate()}
                {hasEvents && (
                  <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-primary"></span>
                )}
              </div>

              {isSelected && hasEvents && (
                <div className="absolute z-10 top-full left-1/2 transform -translate-x-1/2 mt-1 w-48 bg-card shadow-lg rounded-md p-2 border border-border">
                  <div className="text-xs font-medium mb-1">
                    {day.date.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}
                  </div>
                  <div className="space-y-1">
                    {day.events.map((event) => (
                      <Link
                        key={event.id}
                        href={event.url}
                        className="block text-xs p-1 hover:bg-muted rounded truncate"
                      >
                        {event.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
