"use client"

import { useState, useEffect } from "react"
import { Check, ChevronDown, Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export type EventFilters = {
  eventTypes: string[]
  locations: string[]
  tags: string[]
  dateRange: "all" | "thisMonth" | "nextMonth" | "thisYear"
  registrationStatus: "all" | "open" | "closed"
}

interface EventFiltersProps {
  availableFilters: {
    eventTypes: string[]
    locations: string[]
    tags: string[]
    registrationStatus: string[]
  }
  filters: EventFilters
  onChange: (filters: EventFilters) => void
  className?: string
}

export function EventFilters({ availableFilters, filters, onChange, className }: EventFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeFiltersCount, setActiveFiltersCount] = useState(0)

  // Calculate the number of active filters
  useEffect(() => {
    let count = 0
    count += filters.eventTypes.length
    count += filters.locations.length
    count += filters.tags.length
    if (filters.dateRange !== "all") count += 1
    if (filters.registrationStatus !== "all") count += 1
    setActiveFiltersCount(count)
  }, [filters])

  // Toggle a filter value
  const toggleFilter = (filterType: "eventTypes" | "locations" | "tags", value: string) => {
    const currentValues = filters[filterType]
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value]

    onChange({
      ...filters,
      [filterType]: newValues,
    })
  }

  // Set date range
  const setDateRange = (value: EventFilters["dateRange"]) => {
    onChange({
      ...filters,
      dateRange: value,
    })
  }

  // Set registration status
  const setRegistrationStatus = (value: EventFilters["registrationStatus"]) => {
    onChange({
      ...filters,
      registrationStatus: value,
    })
  }

  // Clear all filters
  const clearFilters = () => {
    onChange({
      eventTypes: [],
      locations: [],
      tags: [],
      dateRange: "all",
      registrationStatus: "all",
    })
  }

  // Format filter name for display
  const formatFilterName = (name: string) => {
    return name.charAt(0).toUpperCase() + name.slice(1).replace(/([A-Z])/g, " $1")
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between mb-4">
        <Button variant="outline" size="sm" onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
          {activeFiltersCount > 0 && (
            <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
              {activeFiltersCount}
            </span>
          )}
          <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
        </Button>

        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
            <X className="mr-1 h-3 w-3" />
            Clear filters
          </Button>
        )}
      </div>

      {isOpen && (
        <Card className="p-4 mb-6 glass-card">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {/* Event Type Filter */}
            <div>
              <h3 className="font-medium mb-3">Event Type</h3>
              <div className="space-y-2">
                {availableFilters.eventTypes.map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={`type-${type}`}
                      checked={filters.eventTypes.includes(type)}
                      onCheckedChange={() => toggleFilter("eventTypes", type)}
                    />
                    <Label htmlFor={`type-${type}`} className="text-sm cursor-pointer">
                      {formatFilterName(type)}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Filter */}
            <div>
              <h3 className="font-medium mb-3">Location</h3>
              <div className="space-y-2">
                {availableFilters.locations.map((location) => (
                  <div key={location} className="flex items-center space-x-2">
                    <Checkbox
                      id={`location-${location}`}
                      checked={filters.locations.includes(location)}
                      onCheckedChange={() => toggleFilter("locations", location)}
                    />
                    <Label htmlFor={`location-${location}`} className="text-sm cursor-pointer">
                      {location}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags Filter */}
            <div>
              <h3 className="font-medium mb-3">Tags</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                {availableFilters.tags.map((tag) => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox
                      id={`tag-${tag}`}
                      checked={filters.tags.includes(tag)}
                      onCheckedChange={() => toggleFilter("tags", tag)}
                    />
                    <Label htmlFor={`tag-${tag}`} className="text-sm cursor-pointer">
                      {tag}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Date Range Filter */}
            <div>
              <h3 className="font-medium mb-3">Date Range</h3>
              <div className="space-y-2">
                {[
                  { value: "all", label: "All Dates" },
                  { value: "thisMonth", label: "This Month" },
                  { value: "nextMonth", label: "Next Month" },
                  { value: "thisYear", label: "This Year" },
                ].map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <div
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full border",
                        filters.dateRange === option.value
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted",
                      )}
                      onClick={() => setDateRange(option.value as EventFilters["dateRange"])}
                    >
                      {filters.dateRange === option.value && <Check className="h-3 w-3" />}
                    </div>
                    <Label
                      className="text-sm cursor-pointer"
                      onClick={() => setDateRange(option.value as EventFilters["dateRange"])}
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Registration Status Filter */}
            <div>
              <h3 className="font-medium mb-3">Registration</h3>
              <div className="space-y-2">
                {[
                  { value: "all", label: "All Statuses" },
                  { value: "open", label: "Registration Open" },
                  { value: "closed", label: "Registration Closed" },
                ].map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <div
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full border",
                        filters.registrationStatus === option.value
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted",
                      )}
                      onClick={() => setRegistrationStatus(option.value as EventFilters["registrationStatus"])}
                    >
                      {filters.registrationStatus === option.value && <Check className="h-3 w-3" />}
                    </div>
                    <Label
                      className="text-sm cursor-pointer"
                      onClick={() => setRegistrationStatus(option.value as EventFilters["registrationStatus"])}
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
