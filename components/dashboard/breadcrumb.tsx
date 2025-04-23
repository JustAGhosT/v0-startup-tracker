"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ChevronRight } from "lucide-react"

interface BreadcrumbProps {
  programName?: string
  teamName?: string
}

export function DashboardBreadcrumb({ programName, teamName }: BreadcrumbProps) {
  const pathname = usePathname()

  // Generate breadcrumb items based on the current path
  const getBreadcrumbItems = () => {
    const items = []

    // Always start with Dashboard
    items.push({
      label: "Dashboard",
      href: "/dashboard",
      isCurrent: pathname === "/dashboard",
    })

    // Add Programs if in programs section
    if (pathname.includes("/programs")) {
      items.push({
        label: "Programs",
        href: "/dashboard/programs",
        isCurrent: pathname === "/dashboard/programs",
      })

      // Add specific program if viewing program details
      if (pathname.includes("/programs/") && programName) {
        const isProgramPage = !pathname.includes("/edit")
        items.push({
          label: programName,
          href: pathname.split("/edit")[0], // Remove /edit if present
          isCurrent: isProgramPage,
        })

        // Add Edit if editing program
        if (pathname.includes("/edit")) {
          items.push({
            label: "Edit",
            href: pathname,
            isCurrent: true,
          })
        }
      }

      // Add Create if creating program
      if (pathname.includes("/create")) {
        items.push({
          label: "Create",
          href: pathname,
          isCurrent: true,
        })
      }
    }

    // Add Teams if in teams section
    if (pathname.includes("/teams")) {
      items.push({
        label: "Teams",
        href: "/dashboard/teams",
        isCurrent: pathname === "/dashboard/teams",
      })

      // Add specific team if viewing team details
      if (pathname.includes("/teams/") && teamName) {
        const isTeamPage = !pathname.includes("/invite")
        items.push({
          label: teamName,
          href: pathname.split("/invite")[0], // Remove /invite if present
          isCurrent: isTeamPage,
        })

        // Add Invite if inviting team members
        if (pathname.includes("/invite")) {
          items.push({
            label: "Invite",
            href: pathname,
            isCurrent: true,
          })
        }
      }

      // Add Create if creating team
      if (pathname.includes("/create")) {
        items.push({
          label: "Create",
          href: pathname,
          isCurrent: true,
        })
      }
    }

    // Add Statistics if in statistics section
    if (pathname === "/dashboard/statistics") {
      items.push({
        label: "Statistics",
        href: "/dashboard/statistics",
        isCurrent: true,
      })
    }

    // Add Activity if in activity section
    if (pathname === "/dashboard/activity") {
      items.push({
        label: "Activity",
        href: "/dashboard/activity",
        isCurrent: true,
      })
    }

    // Add Settings if in settings section
    if (pathname === "/dashboard/settings") {
      items.push({
        label: "Settings",
        href: "/dashboard/settings",
        isCurrent: true,
      })
    }

    // Add Discover if in discover section
    if (pathname === "/dashboard/discover") {
      items.push({
        label: "Discover",
        href: "/dashboard/discover",
        isCurrent: true,
      })
    }

    return items
  }

  const breadcrumbItems = getBreadcrumbItems()

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        {breadcrumbItems.map((item, index) => (
          <BreadcrumbItem key={item.href}>
            {item.isCurrent ? (
              <BreadcrumbPage>{item.label}</BreadcrumbPage>
            ) : (
              <BreadcrumbLink asChild>
                <Link href={item.href}>{item.label}</Link>
              </BreadcrumbLink>
            )}
            {index < breadcrumbItems.length - 1 && (
              <BreadcrumbSeparator>
                <ChevronRight className="h-4 w-4" />
              </BreadcrumbSeparator>
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
