import { cn } from "~/lib/utils";

interface FormTextareaProps {
  formLabel?: string;
  placeholder?: string;
  className?: string;
  [key: string]: unknown;
}

export function FormTextarea({
  formLabel,
  placeholder,
  className,
  ...props
}: FormTextareaProps) {
  return (
    <label className="inline-block w-full">
      {formLabel}
      <textarea
        placeholder={placeholder}
        className={cn(
          "mt-2 w-full min-h-30 bg-surface-container-low border-none focus:outline-offset-0 text-on-background placeholder:text-on-background/45 px-4 py-3.5 rounded-md focus:outline-primary/80",
          className,
        )}
        {...props}
      />
    </label>
  );
}
