import * as userData from '~/content/data/user.json'
import { ProgressBar } from "./ProgressBar"
import { cn } from "~/lib/utils"
import type { ReactNode } from "react"

interface TechStackCardProps {
  title: string
  icon?: ReactNode,
  tech: keyof typeof userData["techStack"]
}

export function TechStackCard({
  title,
  icon: Icon,
  tech,
  className,
  ...props
}: TechStackCardProps & React.ComponentProps<"div">) {
  return (
    <div className={cn("w-full max-w-80 p-8 rounded-3xl bg-surface-container space-y-8", className)} {...props}>
      <div className="flex flex-nowrap gap-4 items-center">
        {Icon ? Icon : null}
        <h2 className="text-headline-md text-on-background flex-1 truncate capitalize">
          {title}
        </h2>
      </div>
      <div className="space-y-6">
        {userData.techStack[tech].map(([tech, progress]) => (
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="inline-block flex-1 truncate text-sm tracking-wider font-semibold text-on-background">
                {tech}
              </span>
              <span className="inline-block shrink-0 tracking-wider font-semibold text-sm tabular-nums text-on-background">
                {progress}
              </span>
            </div>
            <ProgressBar percent={+progress} />
          </div>
        ))}
      </div>
    </div>
  )
}
