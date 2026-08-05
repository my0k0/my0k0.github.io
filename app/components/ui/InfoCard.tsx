import type { ReactNode } from "react"
import { cn } from "~/lib/utils"

interface InfoCardProps {
  label: string
  icon: ReactNode
  value: string
}

export function InfoCard({ label, icon: Icon, value, className, ...props }: InfoCardProps & React.ComponentProps<'div'>) {
  return (
    <div className={cn("flex gap-6 items-center", className)} {...props}>
      <div className="w-14 h-14 rounded-full bg-inverse-primary flex items-center justify-center">
        {Icon}
      </div>
      <div className="flex flex-col gap-2">
        <span className="inline-block uppercase sm:text-sm text-xs text-on-surface-variant font-medium tracking-wider">
          {label}
        </span>
        <span className="inline-block sm:text-3xl text-lg text-on-background font-medium tracking-tight">
          {value}
        </span>
      </div>
    </div>
  )
}
