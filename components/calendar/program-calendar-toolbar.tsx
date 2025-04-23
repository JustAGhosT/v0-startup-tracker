"use client"

import { Navigate } from "react-big-calendar"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface ProgramCalendarToolbarProps {
  date: Date
  onNavigate: (action: Navigate) => void
  label: string
}

export function ProgramCalendarToolbar({ date, onNavigate, label }: ProgramCalendarToolbarProps) {
  return (
    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
      <div className="text-xl font-semibold">{label}</div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={() => onNavigate(Navigate.PREVIOUS)}>
          <ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Previous</span>
        </Button>
        <Button variant="outline" onClick={() => onNavigate(Navigate.TODAY)}>
          Today
        </Button>
        <Button variant="outline" size="icon" onClick={() => onNavigate(Navigate.NEXT)}>
          <ChevronRight className="h-4 w-4" />
          <span className="sr-only">Next</span>
        </Button>
      </div>
    </div>
  )
}
