import { cn } from "~/lib/utils"
import { Badge } from "./Badge"

export interface TimelineItemProps {
  period: string
  title: string
  company: string
  description: string
  present?: boolean
}

export function TimelineItem({
  period,
  title,
  company,
  description,
  present,
  className,
  ...props
}: TimelineItemProps & React.ComponentProps<'div'>) {
  return (
    <div className={cn("flex flex-col items-start pb-8", className)} {...props}>
      <Badge>{period}</Badge>
      <h2 className="text-headline-md pt-3">{title}</h2>
      <div className="text-body-md">{company}</div>
      <p className="text-base font-normal leading-6 text-on-surface-variant pt-4">{description}</p>
    </div>
  )
}
