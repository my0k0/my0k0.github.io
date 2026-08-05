import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "~/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 text-on-background items-center justify-center gap-2 text-sm font-semibold tracking-wide cursor-pointer rounded-md whitespace-nowrap transition-all outline-none disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-on-primary hover:bg-primary/90",
        secondary: "bg-secondary text-on-secondary hover:bg-secondary/90",
        inverted:
          "bg-inverse-primary text-on-primary hover:bg-inverse-primary/90",
        outline:
          "border bg-background shadow-xs hover:bg-tertiary hover:text-on-tertiary",
        ghost: "hover:bg-tertiary hover:text-on-tertiary",
        link: "hover:text-primary underline-offset-4 hover:underline ",
      },
      size: {
        default: "px-8 py-4 has[>svg]:px-6",
        xs: "gap-1.5 rounded-sm px-4 py-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "gap-2 rounded-sm px-6 py-2.5",
        lg: "gap-2 rounded-lg px-10 py-6",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  className?: string;
  href?: string;
  external?: boolean;
  children?: React.ReactNode;
  [key: string]: unknown;
}

export function Button({
  variant = "default",
  size = "default",
  className,
  href,
  external,
  children,
  ...props
}: ButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        className={cn(buttonVariants({ variant, size, className }))}
        target={external ? "_blank" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </button>
  );
}
