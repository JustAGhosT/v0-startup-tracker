import { Badge } from "@/components/ui/badge"
import type { Program } from "@/lib/database.types"

interface ProgramCalendarEventProps {
  event: {
    title: string
    program: Program
  }
}

export function ProgramCalendarEvent({ event }: ProgramCalendarEventProps) {
  // Get color based on program category
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "CLOUD_CREDITS":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "ACCELERATOR":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "INCUBATOR":
        return "bg-pink-100 text-pink-800 border-pink-200"
      case "GRANT":
        return "bg-green-100 text-green-800 border-green-200"
      case "VENTURE":
        return "bg-amber-100 text-amber-800 border-amber-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  // Get color based on program status
  const getStatusColor = (status: string) => {
    switch (status) {
      case "NOT_STARTED":
        return "bg-gray-100 text-gray-800"
      case "IN_PROGRESS":
        return "bg-amber-100 text-amber-800"
      case "SUBMITTED":
        return "bg-blue-100 text-blue-800"
      case "ACCEPTED":
        return "bg-green-100 text-green-800"
      case "REJECTED":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className={`p-1 rounded-md ${getStatusColor(event.program.status)}`}>
      <div className="text-xs font-medium truncate">{event.title}</div>
      <div className="flex items-center gap-1">
        <Badge variant="outline" className={`text-[10px] py-0 px-1 ${getCategoryColor(event.program.category)}`}>
          {event.program.category}
        </Badge>
      </div>
    </div>
  )
}
