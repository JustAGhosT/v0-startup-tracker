"use client"

import { useState } from "react"
import {
  ArrowUpDown,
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
import { format } from "date-fns"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EditProgramDialog } from "@/components/edit-program-dialog"
import { DeleteProgramDialog } from "@/components/delete-program-dialog"
import type { Program, ApplicationStatus, ProgramCategory } from "@/lib/types"

interface ProgramTableProps {
  programs: Program[]
  onUpdateProgram: (program: Program) => void
  onDeleteProgram: (id: string) => void
  sortConfig: {
    key: keyof Program
    direction: "asc" | "desc"
  } | null
  onSort: (key: keyof Program) => void
}

export function ProgramTable({ programs, onUpdateProgram, onDeleteProgram, sortConfig, onSort }: ProgramTableProps) {
  const [programToEdit, setProgramToEdit] = useState<Program | null>(null)
  const [programToDelete, setProgramToDelete] = useState<Program | null>(null)

  const getCategoryBadge = (category: ProgramCategory) => {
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

  const getStatusIcon = (status: ApplicationStatus) => {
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

  const getStatusText = (status: ApplicationStatus) => {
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

  const getSortIcon = (key: keyof Program) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4" />
    }

    return sortConfig.direction === "asc" ? (
      <ArrowUpDown className="ml-2 h-4 w-4 text-primary" />
    ) : (
      <ArrowUpDown className="ml-2 h-4 w-4 text-primary rotate-180" />
    )
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">
                <Button
                  variant="ghost"
                  onClick={() => onSort("name")}
                  className="flex items-center font-semibold text-left"
                >
                  Program Name
                  {getSortIcon("name")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => onSort("provider")}
                  className="flex items-center font-semibold text-left"
                >
                  Provider
                  {getSortIcon("provider")}
                </Button>
              </TableHead>
              <TableHead>Category</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => onSort("deadline")}
                  className="flex items-center font-semibold text-left"
                >
                  Deadline
                  {getSortIcon("deadline")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => onSort("status")}
                  className="flex items-center font-semibold text-left"
                >
                  Status
                  {getSortIcon("status")}
                </Button>
              </TableHead>
              <TableHead className="w-[80px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {programs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No programs found. Add your first program to get started.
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
                        {format(new Date(program.deadline), "MMM d, yyyy")}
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
                        {program.applicationUrl && (
                          <DropdownMenuItem asChild>
                            <a
                              href={program.applicationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center cursor-pointer"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Open Application
                            </a>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => setProgramToEdit(program)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setProgramToDelete(program)} className="text-red-600">
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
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

      {programToEdit && (
        <EditProgramDialog
          open={!!programToEdit}
          onOpenChange={(open) => {
            if (!open) setProgramToEdit(null)
          }}
          program={programToEdit}
          onUpdateProgram={onUpdateProgram}
        />
      )}

      {programToDelete && (
        <DeleteProgramDialog
          open={!!programToDelete}
          onOpenChange={(open) => {
            if (!open) setProgramToDelete(null)
          }}
          program={programToDelete}
          onDeleteProgram={onDeleteProgram}
        />
      )}
    </>
  )
}
