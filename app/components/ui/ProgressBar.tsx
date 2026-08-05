import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "~/lib/utils";

const progressVariants = cva(
  "inline-block relative h-2 w-full max-w-80 overflow-hidden rounded-full bg-outline-variant/30 before:absolute before:left-0 before:top-0 before:h-full before:content-[''] before:rounded-full before:w-[var(--progress-val)]",
  {
    variants: {
      variant: {
        default: "before:bg-primary",
        secondary: "before:bg-secondary",
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
)

export function ProgressBar({
  variant = 'default',
  className,
  percent = 0,
  style,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof progressVariants> & {
    percent?: number;
  }) {
  const clampedPercent = Math.min(Math.max(0, percent), 100)

  return (
    <span className={cn(progressVariants({ variant, className }))} style={{
      ...style,
      ["--progress-val" as string]: `${clampedPercent}%`
    }} {...props}></span>
  )
}
