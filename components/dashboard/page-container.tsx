import type { ReactNode } from "react"
import { DashboardBreadcrumb } from "./breadcrumb"

interface PageContainerProps {
  children: ReactNode
  programName?: string
  teamName?: string
  title?: string
  description?: string
}

export function PageContainer({ children, programName, teamName, title, description }: PageContainerProps) {
  return (
    <div className="space-y-6">
      <DashboardBreadcrumb programName={programName} teamName={teamName} />

      {(title || description) && (
        <div className="space-y-2">
          {title && <h1 className="text-3xl font-bold tracking-tight">{title}</h1>}
          {description && <p className="text-muted-foreground">{description}</p>}
        </div>
      )}

      {children}
    </div>
  )
}
