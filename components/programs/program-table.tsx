"use client"
import Link from "next/link"
import {
  MoreHorizontal,
  Edit,
  Trash,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  HelpCircle,
  AlertCircle,
} from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Tables } from "@/lib/database.types"

interface ProgramTableProps {
  programs: Tables<"programs">[]
}

export function ProgramTable({ programs }: ProgramTableProps) {
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "CLOUD_CREDITS":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Cloud Credits
          </Badge>
        )
      case "ACCELERATOR":
        return (
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            Accelerator
          </Badge>
        )
      case "INCUBATOR":
        return (
          <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200">
            Incubator
          </Badge>
        )
      case "GRANT":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            Grant
          </Badge>
        )
      case "VENTURE":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            Venture
          </Badge>
        )
      default:
        return <Badge variant="outline">Other</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "NOT_STARTED":
        return <Clock className="h-4 w-4 text-gray-500" />
      case "IN_PROGRESS":
        return <AlertCircle className="h-4 w-4 text-amber-500" />
      case "SUBMITTED":
        return <HelpCircle className="h-4 w-4 text-blue-500" />
      case "ACCEPTED":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "REJECTED":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <HelpCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "NOT_STARTED":
        return "Not Started"
      case "IN_PROGRESS":
        return "In Progress"
      case "SUBMITTED":
        return "Submitted"
      case "ACCEPTED":
        return "Accepted"
      case "REJECTED":
        return "Rejected"
      default:
        return "Unknown"
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[250px]">Program Name</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Deadline</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[80px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {programs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center">
                No programs found.
              </TableCell>
            </TableRow>
          ) : (
            programs.map((program) => (
              <TableRow key={program.id}>
                <TableCell className="font-medium">{program.name}</TableCell>
                <TableCell>{program.provider}</TableCell>
                <TableCell>{getCategoryBadge(program.category)}</TableCell>
                <TableCell>
                  {program.deadline ? (
                    <div className="flex items-center">
                      <Calendar className="mr-2 h-4 w-4 text-gray-500" />
                      {new Date(program.deadline).toLocaleDateString()}
                    </div>
                  ) : (
                    <span className="text-gray-500">No deadline</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(program.status)}
                    <span>{getStatusText(program.status)}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {program.application_url && (
                        <DropdownMenuItem asChild>
                          <a
                            href={program.application_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center cursor-pointer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Open Application
                          </a>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem asChild>
                        <Link href={`/dashboard/programs/${program.id}`} className="flex items-center cursor-pointer">
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link
                          href={`/dashboard/programs/${program.id}/delete`}
                          className="flex items-center cursor-pointer text-red-600"
                        >
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
