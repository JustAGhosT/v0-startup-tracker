"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileNavProps {
  userId: string
}

export function MobileNav({ userId }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const routes = [
    {
      href: "/dashboard",
      label: "Dashboard",
    },
    {
      href: "/dashboard/programs",
      label: "Programs",
    },
    {
      href: "/dashboard/discover",
      label: "Discover",
    },
    {
      href: "/dashboard/teams",
      label: "Teams",
    },
    {
      href: "/dashboard/statistics",
      label: "Statistics",
    },
    {
      href: "/dashboard/activity",
      label: "Activity",
    },
    {
      href: "/dashboard/settings",
      label: "Settings",
    },
  ]

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <div className="px-7">
          <Link href="/dashboard" className="flex items-center gap-2 pb-4 pt-2" onClick={() => setOpen(false)}>
            <span className="font-bold">Program Tracker</span>
          </Link>
        </div>
        <nav className="flex flex-col gap-4 px-2">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium",
                pathname === route.href ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              {route.label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
